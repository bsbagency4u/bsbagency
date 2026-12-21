import assert from 'node:assert/strict';
import worker from '../worker/index.ts';

const baseUrl = 'https://bsb-test.local';
const dummyAssets = {
  async fetch(req) {
    const u = new URL(req.url);
    if (u.pathname === '/missing') {
      return new Response('Not Found', { status: 404 });
    }
    return new Response('<html>ok</html>', {
      status: 200,
      headers: { 'Content-Type': 'text/html' },
    });
  },
};

const unconfiguredEnv = { ASSETS: dummyAssets };
const configuredEnv = {
  ASSETS: dummyAssets,
  SUPABASE_URL: 'https://dynxhcyvvukfssjuprqx.supabase.co',
  SUPABASE_SERVICE_ROLE_KEY: 'test-only-placeholder-not-real',
};

async function postLead(env, body, ip = '203.0.113.10', origin = baseUrl) {
  return worker.fetch(
    new Request(`${baseUrl}/api/leads`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'CF-Connecting-IP': ip,
        Origin: origin,
      },
      body: JSON.stringify(body),
    }),
    env
  );
}

const validPayload = {
  name: 'Aarav Sharma',
  email: 'aarav@example.com',
  service: 'SEO Services',
  contact_method: 'Email',
  website_url: 'https://example.com',
  requirements: 'Looking to improve technical SEO and organic enquiries.',
};

// 1. Cross-origin rejection
const corsRes = await postLead(unconfiguredEnv, validPayload, '203.0.113.1', 'https://evil.example');
assert.equal(corsRes.status, 403, 'Expected 403 for cross-origin POST /api/leads');

// 2. Method not allowed
const getLeadRes = await worker.fetch(new Request(`${baseUrl}/api/leads`, { method: 'GET' }), unconfiguredEnv);
assert.equal(getLeadRes.status, 405, 'Expected 405 for GET /api/leads');

// 3. Invalid email
const badEmailRes = await postLead(unconfiguredEnv, { ...validPayload, email: 'not-an-email' }, '203.0.113.2');
assert.equal(badEmailRes.status, 400, 'Expected 400 for invalid email');

// 4. Invalid URL scheme (javascript:)
const badUrlRes = await postLead(unconfiguredEnv, { ...validPayload, website_url: 'javascript:alert(1)' }, '203.0.113.3');
assert.equal(badUrlRes.status, 400, 'Expected 400 for non-http(s) website URL');

// 5. Invalid service
const badServiceRes = await postLead(unconfiguredEnv, { ...validPayload, service: 'Fake Service' }, '203.0.113.4');
assert.equal(badServiceRes.status, 400, 'Expected 400 for unknown service');

// 6. Honeypot trap succeeds silently (no backend call)
const hpRes = await postLead(unconfiguredEnv, { ...validPayload, company_website_hp: 'http://spam.example' }, '203.0.113.5');
assert.equal(hpRes.status, 200, 'Expected 200 silent trap for honeypot');

// 7. Honest 503 when Supabase secrets are missing
const unconfLeadRes = await postLead(unconfiguredEnv, validPayload, '203.0.113.6');
assert.equal(unconfLeadRes.status, 503, 'Expected 503 when Supabase secrets are unconfigured');

// 8. Rate limit kicks in after 5 requests from same IP
let lastStatus = 0;
for (let i = 0; i < 6; i++) {
  const r = await postLead(unconfiguredEnv, { ...validPayload, requirements: `Rate limit test message #${i} valid` }, '203.0.113.99');
  lastStatus = r.status;
}
assert.equal(lastStatus, 429, 'Expected 429 after exceeding IP rate limit');

// 9. Admin endpoints require secrets (503) or Bearer token (401)
for (const adminPath of ['/api/admin/me', '/api/admin/leads', '/api/admin/seo', '/api/admin/gsc']) {
  const unconf = await worker.fetch(new Request(`${baseUrl}${adminPath}`), unconfiguredEnv);
  assert.equal(unconf.status, 503, `Expected 503 for unconfigured ${adminPath}`);

  const noAuth = await worker.fetch(new Request(`${baseUrl}${adminPath}`), configuredEnv);
  assert.equal(noAuth.status, 401, `Expected 401 without Bearer token on ${adminPath}`);
}

// 10. Static asset security & X-Robots-Tag headers
const adminHtmlRes = await worker.fetch(new Request(`${baseUrl}/admin/seo/`), unconfiguredEnv);
assert.equal(adminHtmlRes.headers.get('X-Robots-Tag'), 'noindex, nofollow');
assert.equal(adminHtmlRes.headers.get('X-Content-Type-Options'), 'nosniff');

const missingRes = await worker.fetch(new Request(`${baseUrl}/missing`), unconfiguredEnv);
assert.equal(missingRes.status, 404);
assert.equal(missingRes.headers.get('X-Robots-Tag'), 'noindex, nofollow');

console.log('PASS: All 10 Worker API security, rate-limit, auth, and header checks succeeded.');
