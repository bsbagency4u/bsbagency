/**
 * BSB Agency — Cloudflare Worker Entrypoint (Static Assets + Secure API)
 *
 * Security notes:
 * - Service-role keys stay strictly inside Worker secrets (env.SUPABASE_SERVICE_ROLE_KEY).
 * - Public anonymous Supabase lead inserts are disabled in migration 20261221_security_hardening_and_admin.sql;
 *   all lead submissions go through POST /api/leads with server-side validation, honeypot,
 *   IP rate limiting, and duplicate suppression.
 * - All /api/admin/* endpoints verify a real Supabase Auth JWT AND confirm membership in
 *   public.admin_users before returning or modifying any private data.
 */

export interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  SUPABASE_URL?: string;
  SUPABASE_ANON_KEY?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
  GSC_OAUTH_CLIENT_ID?: string;
  GSC_OAUTH_CLIENT_SECRET?: string;
  GSC_OAUTH_REFRESH_TOKEN?: string;
  GSC_SITE_PROPERTY?: string;
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const DEDUPE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

// Per-isolate sliding window fallback (pair with Cloudflare WAF Rate Limiting rules in production)
const ipBuckets = new Map<string, number[]>();
const recentHashes = new Map<string, number>();

const ALLOWED_SERVICES = new Set([
  'SEO Services',
  'Local SEO',
  'International SEO',
  'Social Media Marketing',
  'Paid Advertising (Google & Meta Ads)',
  'Google Business Profile Management',
  'Content Marketing',
  'Website Development',
  'Mobile App Development',
  'Custom Software Development',
  'Digital Products / SaaS',
]);

const ALLOWED_CONTACT_METHODS = new Set(['Email', 'Phone Call', 'Video Meeting']);

function jsonResponse(payload: unknown, status = 200, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      ...extraHeaders,
    },
  });
}

function getClientIp(request: Request): string {
  return (
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown'
  );
}

async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function checkRateLimit(ip: string, now: number): boolean {
  const recent = (ipBuckets.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipBuckets.set(ip, recent);
    return false;
  }
  recent.push(now);
  ipBuckets.set(ip, recent);
  return true;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

async function handleLeadSubmission(request: Request, env: Env): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405, { Allow: 'POST' });
  }

  // Reject cross-origin form hijacks when Origin header is present
  const origin = request.headers.get('Origin');
  if (origin) {
    const reqUrl = new URL(request.url);
    if (origin !== reqUrl.origin) {
      return jsonResponse({ error: 'Cross-origin request rejected' }, 403);
    }
  }

  const now = Date.now();
  const clientIp = getClientIp(request);
  if (!checkRateLimit(clientIp, now)) {
    return jsonResponse(
      { error: 'Too many enquiries submitted recently. Please wait a few minutes and try again.' },
      429
    );
  }

  let body: Record<string, unknown>;
  try {
    const ct = request.headers.get('Content-Type') || '';
    if (ct.includes('application/json')) {
      body = (await request.json()) as Record<string, unknown>;
    } else if (ct.includes('application/x-www-form-urlencoded') || ct.includes('multipart/form-data')) {
      const fd = await request.formData();
      body = Object.fromEntries(fd.entries());
    } else {
      return jsonResponse({ error: 'Unsupported Content-Type' }, 415);
    }
  } catch {
    return jsonResponse({ error: 'Invalid request body' }, 400);
  }

  // Honeypot spam trap — silently succeed without storing
  if (sanitizeText(body.company_website_hp, 200).length > 0) {
    return jsonResponse({ ok: true, message: 'Enquiry received.' }, 200);
  }

  const fullName = sanitizeText(body.name ?? body.full_name, 120);
  const businessName = sanitizeText(body.business_name, 160) || null;
  const email = sanitizeText(body.email, 254).toLowerCase();
  const phone = sanitizeText(body.phone, 40) || null;
  const requiredService = sanitizeText(body.service ?? body.required_service, 100);
  const websiteRaw = sanitizeText(body.website_url, 300);
  const requirements = sanitizeText(body.requirements ?? body.project_requirements, 3000);
  const contactMethod = sanitizeText(body.contact_method ?? body.preferred_contact_method, 40) || 'Email';
  const sourcePathname = sanitizeText(body.source_pathname, 200) || null;

  if (!fullName || fullName.length < 2) {
    return jsonResponse({ error: 'Please enter your full name.' }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ error: 'Please enter a valid email address.' }, 400);
  }
  if (!ALLOWED_SERVICES.has(requiredService)) {
    return jsonResponse({ error: 'Please select a valid service.' }, 400);
  }
  if (!ALLOWED_CONTACT_METHODS.has(contactMethod)) {
    return jsonResponse({ error: 'Please select a valid preferred contact method.' }, 400);
  }
  if (!requirements || requirements.length < 10) {
    return jsonResponse({ error: 'Please provide a brief project summary (at least 10 characters).' }, 400);
  }

  let websiteUrl: string | null = null;
  if (websiteRaw) {
    try {
      const parsed = new URL(websiteRaw);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return jsonResponse({ error: 'Website URL must start with http:// or https://.' }, 400);
      }
      websiteUrl = parsed.toString();
    } catch {
      return jsonResponse({ error: 'Please enter a valid website URL.' }, 400);
    }
  }

  const submissionHash = await sha256Hex(`${email}|${requiredService}|${requirements.toLowerCase()}`);
  const lastSeen = recentHashes.get(submissionHash);
  if (lastSeen && now - lastSeen < DEDUPE_WINDOW_MS) {
    return jsonResponse(
      { error: 'Duplicate enquiry detected. We already received this submission recently.' },
      409
    );
  }

  const supaUrl = env.SUPABASE_URL?.trim().replace(/\/$/, '');
  const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!supaUrl || !serviceKey) {
    return jsonResponse(
      {
        error: 'Lead backend is not configured yet.',
        code: 'SUPABASE_NOT_CONFIGURED',
      },
      503
    );
  }

  const clientIpHash = await sha256Hex(clientIp);
  const insertRes = await fetch(`${supaUrl}/rest/v1/leads`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      full_name: fullName,
      business_name: businessName,
      email,
      phone,
      required_service: requiredService,
      website_url: websiteUrl,
      project_requirements: requirements,
      preferred_contact_method: contactMethod,
      source_pathname: sourcePathname,
      submission_hash: submissionHash,
      client_ip_hash: clientIpHash,
    }),
  });

  if (!insertRes.ok) {
    return jsonResponse({ error: 'Unable to save enquiry right now. Please try again later.' }, 502);
  }

  recentHashes.set(submissionHash, now);
  return jsonResponse({ ok: true, message: 'Thank you. Your enquiry has been submitted.' }, 201);
}

interface VerifiedAdmin {
  userId: string;
  email: string;
  role: string;
}

async function verifyAdminRequest(
  request: Request,
  env: Env
): Promise<{ admin?: VerifiedAdmin; error?: Response }> {
  const baseUrl = env.SUPABASE_URL?.trim().replace(/\/$/, '') || '';
  const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY?.trim() || '';
  const anonKey = env.SUPABASE_ANON_KEY?.trim() || '';
  if (!baseUrl || !serviceKey) {
    return {
      error: jsonResponse(
        { error: 'Admin authentication backend is not configured.', code: 'SUPABASE_NOT_CONFIGURED' },
        503
      ),
    };
  }

  const authHeader = request.headers.get('Authorization') || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    return { error: jsonResponse({ error: 'Authentication required.' }, 401) };
  }

  const userRes = await fetch(`${baseUrl}/auth/v1/user`, {
    headers: {
      apikey: anonKey || serviceKey,
      Authorization: `Bearer ${token}`,
    },
  });

  if (!userRes.ok) {
    return { error: jsonResponse({ error: 'Invalid or expired session.' }, 401) };
  }

  const userData = (await userRes.json()) as { id?: string; email?: string };
  if (!userData.id) {
    return { error: jsonResponse({ error: 'Invalid session payload.' }, 401) };
  }

  const adminRes = await fetch(
    `${baseUrl}/rest/v1/admin_users?user_id=eq.${encodeURIComponent(userData.id)}&select=user_id,email,role&limit=1`,
    {
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
      },
    }
  );

  if (!adminRes.ok) {
    return { error: jsonResponse({ error: 'Unable to verify admin authorization.' }, 502) };
  }

  const rows = (await adminRes.json()) as Array<{ user_id: string; email: string; role: string }>;
  if (!rows.length) {
    return { error: jsonResponse({ error: 'Forbidden: admin access required.' }, 403) };
  }

  return {
    admin: { userId: rows[0].user_id, email: rows[0].email, role: rows[0].role },
  };
}

async function handleAdminRoutes(request: Request, env: Env, pathname: string): Promise<Response> {
  const { admin, error } = await verifyAdminRequest(request, env);
  if (error || !admin) return error!;

  const baseUrl = env.SUPABASE_URL!.trim().replace(/\/$/, '');
  const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY!.trim();
  const srHeaders = {
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
    'Content-Type': 'application/json',
  };

  if (pathname === '/api/admin/me' && request.method === 'GET') {
    return jsonResponse({ ok: true, admin });
  }

  if (pathname === '/api/admin/leads' && request.method === 'GET') {
    const res = await fetch(
      `${baseUrl}/rest/v1/leads?select=id,full_name,business_name,email,phone,required_service,status,created_at&order=created_at.desc&limit=100`,
      { headers: srHeaders }
    );
    if (!res.ok) return jsonResponse({ error: 'Failed to load leads.' }, 502);
    return jsonResponse({ ok: true, leads: await res.json() });
  }

  if (pathname === '/api/admin/seo' && request.method === 'GET') {
    const res = await fetch(
      `${baseUrl}/rest/v1/seo_pages?select=*&order=pathname.asc`,
      { headers: srHeaders }
    );
    if (!res.ok) return jsonResponse({ error: 'Failed to load SEO pages.' }, 502);
    return jsonResponse({ ok: true, pages: await res.json() });
  }

  if (pathname === '/api/admin/seo' && request.method === 'PUT') {
    let body: Record<string, unknown>;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      return jsonResponse({ error: 'Invalid JSON body.' }, 400);
    }

    const pagePath = sanitizeText(body.pathname, 200);
    const seoTitle = sanitizeText(body.seo_title, 120);
    const metaDesc = sanitizeText(body.meta_description, 320);
    const canonical = sanitizeText(body.canonical_url, 300) || null;

    if (!pagePath.startsWith('/')) {
      return jsonResponse({ error: 'Pathname must start with /.' }, 400);
    }
    if (!seoTitle || !metaDesc) {
      return jsonResponse({ error: 'seo_title and meta_description are required.' }, 400);
    }
    if (canonical) {
      try {
        const parsed = new URL(canonical);
        if (parsed.protocol !== 'https:') {
          return jsonResponse({ error: 'Canonical URL must use https://.' }, 400);
        }
      } catch {
        return jsonResponse({ error: 'Canonical URL is invalid.' }, 400);
      }
    }

    const res = await fetch(`${baseUrl}/rest/v1/seo_pages?on_conflict=pathname`, {
      method: 'POST',
      headers: { ...srHeaders, Prefer: 'resolution=merge-duplicates,return=representation' },
      body: JSON.stringify({
        pathname: pagePath,
        seo_title: seoTitle,
        meta_description: metaDesc,
        canonical_url: canonical,
        robots_index: Boolean(body.robots_index ?? true),
        robots_follow: Boolean(body.robots_follow ?? true),
        focus_keyword: sanitizeText(body.focus_keyword, 120) || null,
      }),
    });

    if (!res.ok) {
      return jsonResponse({ error: 'Could not save SEO record (check for duplicate canonical URL).' }, 409);
    }
    return jsonResponse({ ok: true, page: await res.json() });
  }

  if (pathname === '/api/admin/gsc' && request.method === 'GET') {
    const configured = Boolean(
      env.GSC_OAUTH_CLIENT_ID &&
        env.GSC_OAUTH_CLIENT_SECRET &&
        env.GSC_OAUTH_REFRESH_TOKEN &&
        env.GSC_SITE_PROPERTY
    );
    if (!configured) {
      return jsonResponse(
        {
          status: 'Not Configured',
          message: 'Google Search Console OAuth credentials are not set in Cloudflare Worker secrets.',
          requiredSecrets: [
            'GSC_OAUTH_CLIENT_ID',
            'GSC_OAUTH_CLIENT_SECRET',
            'GSC_OAUTH_REFRESH_TOKEN',
            'GSC_SITE_PROPERTY',
          ],
        },
        501
      );
    }
    return jsonResponse(
      {
        status: 'Data Unavailable',
        message: 'Credentials detected. Wire live OAuth token refresh + searchanalytics.query call once site property is verified.',
      },
      501
    );
  }

  return jsonResponse({ error: 'Admin endpoint not found.' }, 404);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/leads') {
      return handleLeadSubmission(request, env);
    }

    if (url.pathname.startsWith('/api/admin/')) {
      return handleAdminRoutes(request, env, url.pathname);
    }

    const assetRes = await env.ASSETS.fetch(request);
    const headers = new Headers(assetRes.headers);
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    headers.set('X-Frame-Options', 'SAMEORIGIN');

    if (url.pathname.startsWith('/admin/') || assetRes.status === 404) {
      headers.set('X-Robots-Tag', 'noindex, nofollow');
    }

    return new Response(assetRes.body, {
      status: assetRes.status,
      statusText: assetRes.statusText,
      headers,
    });
  },
};
