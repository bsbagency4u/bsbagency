export type SeoMarketScope = 'international' | 'national_india' | 'local_varanasi';
export type SearchIntent = 'commercial' | 'transactional' | 'informational' | 'navigational';
export type KeywordTier = 'primary' | 'secondary' | 'long_tail';
export type PriorityLevel = 'high' | 'medium' | 'low';
export type CheckStatus = 'Passed' | 'Needs Attention' | 'Failed' | 'Not Configured' | 'Data Unavailable';

export interface KeywordMappingEntry {
  theme: string;
  scope: SeoMarketScope;
  intent: SearchIntent;
  tier: KeywordTier;
  category: 'service' | 'product' | 'industry' | 'brand';
  targetUrl: string;
  pageStatus: 'Live (Homepage Anchor)' | 'Planned Dedicated Page';
  priority: PriorityLevel;
  conversionPotential: PriorityLevel;
  competitionNote: string;
}

export interface AuthorProfile {
  id: string;
  name: string;
  role: string;
  verified: boolean;
  bio: string;
  sameAs: string[];
}

export interface SeoHealthItem {
  id: string;
  section: string;
  status: CheckStatus;
  detail: string;
  actionRequired: string;
  dataSource: 'Static Code Audit' | 'Build Verification' | 'External API (Not Connected)' | 'Pending Input';
}

/**
 * Structured Keyword-to-URL Strategy Map.
 * IMPORTANT: These are research themes ONLY — NOT verified search volume,
 * keyword difficulty scores, or ranking predictions.
 * Rule: One primary search intent per dedicated landing page to avoid cannibalization.
 */
export const KEYWORD_TO_URL_MAP: KeywordMappingEntry[] = [
  // Brand / Navigational (Homepage)
  {
    theme: 'BSB Agency performance marketing & custom software',
    scope: 'international',
    intent: 'navigational',
    tier: 'primary',
    category: 'brand',
    targetUrl: '/',
    pageStatus: 'Live (Homepage Anchor)',
    priority: 'high',
    conversionPotential: 'high',
    competitionNote: 'Brand entity query — supported by Organization & WebSite JSON-LD.',
  },
  // India National — Services
  {
    theme: 'Digital Marketing Agency India',
    scope: 'national_india',
    intent: 'commercial',
    tier: 'primary',
    category: 'service',
    targetUrl: '/services/performance-marketing',
    pageStatus: 'Planned Dedicated Page',
    priority: 'high',
    conversionPotential: 'high',
    competitionNote: 'High competition; requires original case studies and service depth.',
  },
  {
    theme: 'SEO Services India',
    scope: 'national_india',
    intent: 'commercial',
    tier: 'primary',
    category: 'service',
    targetUrl: '/services/seo',
    pageStatus: 'Planned Dedicated Page',
    priority: 'high',
    conversionPotential: 'high',
    competitionNote: 'High competition; pair with technical SEO methodology & transparent reporting.',
  },
  {
    theme: 'Software Development Company India',
    scope: 'national_india',
    intent: 'commercial',
    tier: 'primary',
    category: 'service',
    targetUrl: '/services/custom-software-development',
    pageStatus: 'Planned Dedicated Page',
    priority: 'high',
    conversionPotential: 'high',
    competitionNote: 'High competition; differentiate with ERP/CRM/HMS domain focus.',
  },
  {
    theme: 'Custom Software Development India',
    scope: 'national_india',
    intent: 'transactional',
    tier: 'secondary',
    category: 'service',
    targetUrl: '/services/custom-software-development',
    pageStatus: 'Planned Dedicated Page',
    priority: 'high',
    conversionPotential: 'high',
    competitionNote: 'Consolidated on custom software page to prevent cannibalization.',
  },
  {
    theme: 'Website Development Company India',
    scope: 'national_india',
    intent: 'commercial',
    tier: 'primary',
    category: 'service',
    targetUrl: '/services/website-development',
    pageStatus: 'Planned Dedicated Page',
    priority: 'high',
    conversionPotential: 'high',
    competitionNote: 'Highlight Core Web Vitals, Astro/modern stack, and conversion-focused UX.',
  },
  // India National — Product Candidates
  {
    theme: 'Hospital Management Software India',
    scope: 'national_india',
    intent: 'commercial',
    tier: 'primary',
    category: 'product',
    targetUrl: '/products/hospital-management',
    pageStatus: 'Planned Dedicated Page',
    priority: 'high',
    conversionPotential: 'high',
    competitionNote: 'Publish only after verified product features, screenshots, and launch status.',
  },
  {
    theme: 'Pharmacy Management Software India',
    scope: 'national_india',
    intent: 'commercial',
    tier: 'primary',
    category: 'product',
    targetUrl: '/products/pharmacy-inventory',
    pageStatus: 'Planned Dedicated Page',
    priority: 'high',
    conversionPotential: 'high',
    competitionNote: 'Publish only after verified batch/inventory workflow screenshots are ready.',
  },
  {
    theme: 'Inventory Management Software India',
    scope: 'national_india',
    intent: 'commercial',
    tier: 'secondary',
    category: 'product',
    targetUrl: '/products/pharmacy-inventory',
    pageStatus: 'Planned Dedicated Page',
    priority: 'medium',
    conversionPotential: 'high',
    competitionNote: 'Evaluate separating general inventory vs pharmacy once product scope is confirmed.',
  },
  {
    theme: 'Payroll Software India',
    scope: 'national_india',
    intent: 'commercial',
    tier: 'primary',
    category: 'product',
    targetUrl: '/products/payroll-management',
    pageStatus: 'Planned Dedicated Page',
    priority: 'medium',
    conversionPotential: 'high',
    competitionNote: 'Needs verified compliance/feature documentation before indexing.',
  },
  // International
  {
    theme: 'Google Ads & Meta Ads performance marketing partner',
    scope: 'international',
    intent: 'commercial',
    tier: 'long_tail',
    category: 'service',
    targetUrl: '/services/performance-marketing',
    pageStatus: 'Planned Dedicated Page',
    priority: 'high',
    conversionPotential: 'high',
    competitionNote: 'English-first global positioning; no thin duplicate country pages.',
  },
  {
    theme: 'Custom ERP CRM & workflow automation engineering',
    scope: 'international',
    intent: 'commercial',
    tier: 'long_tail',
    category: 'service',
    targetUrl: '/services/custom-software-development',
    pageStatus: 'Planned Dedicated Page',
    priority: 'medium',
    conversionPotential: 'high',
    competitionNote: 'Targets B2B buyers with specific operational pain points.',
  },
  // Local — Varanasi (Only verified, legitimate service area)
  {
    theme: 'Digital marketing & web development agency in Varanasi',
    scope: 'local_varanasi',
    intent: 'commercial',
    tier: 'primary',
    category: 'service',
    targetUrl: '/locations/varanasi',
    pageStatus: 'Planned Dedicated Page',
    priority: 'medium',
    conversionPotential: 'high',
    competitionNote: 'Requires verified Varanasi NAP (address, phone) & Google Business Profile link.',
  },
];

/**
 * Reusable E-E-A-T Author / Organization Attribution System.
 * Zero fabricated people, credentials, or reviews.
 */
export const AUTHORS: AuthorProfile[] = [
  {
    id: 'bsb-editorial-team',
    name: 'BSB Agency Editorial Team',
    role: 'Technology & Performance Marketing',
    verified: false,
    bio: 'Replace with named, verified BSB Agency practitioners including real experience and links prior to publishing editorial insights.',
    sameAs: [],
  },
];

/**
 * Honest SEO Health Checklist for the internal /admin/seo dashboard.
 * Never marks an unconnected external API as Passed.
 */
export const SEO_HEALTH_ITEMS: SeoHealthItem[] = [
  {
    id: 'technical-seo',
    section: '1. Overall Technical SEO Health',
    status: 'Passed',
    detail: 'Semantic HTML, clean heading hierarchy, mobile-first viewport, root-relative internal navigation, security headers, and automated SEO build checks implemented.',
    actionRequired: 'Re-run npm run test:seo after every new page or release.',
    dataSource: 'Static Code Audit',
  },
  {
    id: 'indexed-vs-submitted',
    section: '2. Indexed vs Submitted Pages',
    status: 'Not Configured',
    detail: 'Google Search Console API is not connected and PUBLIC_SITE_URL is unset.',
    actionRequired: 'Set PUBLIC_SITE_URL, verify ownership in Search Console, and submit /sitemap.xml.',
    dataSource: 'External API (Not Connected)',
  },
  {
    id: 'sitemap-status',
    section: '3. Sitemap Status',
    status: 'Needs Attention',
    detail: 'Dynamic /sitemap.xml endpoint is implemented and excludes /404 and /admin/*, but emits no <loc> URLs until PUBLIC_SITE_URL is set.',
    actionRequired: 'Set PUBLIC_SITE_URL to your permanent HTTPS domain before production deploy.',
    dataSource: 'Build Verification',
  },
  {
    id: 'broken-links',
    section: '4. Broken Links & Redirect Errors',
    status: 'Passed',
    detail: 'Internal anchor links and routes checked cleanly against dist/ output by scripts/seo-check.mjs.',
    actionRequired: 'Monitor external links and 301 rules once dedicated subpages launch.',
    dataSource: 'Build Verification',
  },
  {
    id: 'missing-metadata',
    section: '5. Missing Metadata',
    status: 'Passed',
    detail: 'Unique <title>, meta description, robots directives, Open Graph, and Twitter Card metadata verified on all built pages.',
    actionRequired: 'Assign unique metadata to each new service, product, and policy page.',
    dataSource: 'Static Code Audit',
  },
  {
    id: 'duplicate-metadata',
    section: '6. Duplicate Titles & Descriptions',
    status: 'Passed',
    detail: 'Zero duplicate titles or meta descriptions across built routes.',
    actionRequired: 'Keep automated check active in CI/CD before deployment.',
    dataSource: 'Build Verification',
  },
  {
    id: 'structured-data',
    section: '7. Missing or Invalid Structured Data',
    status: 'Passed',
    detail: 'Valid Organization, WebSite, WebPage, and Service JSON-LD implemented on homepage using only verified visible details (no fake ratings or address).',
    actionRequired: 'Validate live URL in Google Rich Results Test and Schema.org Validator post-deploy.',
    dataSource: 'Static Code Audit',
  },
  {
    id: 'core-web-vitals',
    section: '8. Core Web Vitals',
    status: 'Data Unavailable',
    detail: 'Hero LCP image uses fetchpriority="high", below-the-fold images lazy-load, and minimal JS ships. No live CrUX / field data exists prior to launch.',
    actionRequired: 'Run Lighthouse CI post-deploy and monitor CrUX inside Search Console once traffic accrues.',
    dataSource: 'External API (Not Connected)',
  },
  {
    id: 'gsc-performance',
    section: '9. Search Console Performance',
    status: 'Not Configured',
    detail: 'Organic clicks, impressions, CTR, and average position require verified Search Console OAuth/API credentials.',
    actionRequired: 'Connect Search Console API server-side (never expose credentials client-side).',
    dataSource: 'External API (Not Connected)',
  },
  {
    id: 'keyword-landing-pages',
    section: '10. Keyword & Landing-Page Performance',
    status: 'Needs Attention',
    detail: '13 structured research themes mapped without cannibalization; dedicated service/product pages are planned for Phase 2.',
    actionRequired: 'Build dedicated high-value service, product, About, Contact, Privacy, and Terms pages.',
    dataSource: 'Static Code Audit',
  },
  {
    id: 'international-seo',
    section: '11. International SEO Status',
    status: 'Needs Attention',
    detail: 'English-first global homepage implemented with hreflang support built into SeoHead.astro; no localized sub-regions launched yet.',
    actionRequired: 'Add reciprocal hreflang only when genuine language/region pages exist.',
    dataSource: 'Static Code Audit',
  },
  {
    id: 'local-seo',
    section: '12. Local SEO Checklist (Varanasi)',
    status: 'Needs Attention',
    detail: 'Varanasi target mapped. LocalBusiness JSON-LD is intentionally withheld until verified physical address, phone, and GBP URL are confirmed.',
    actionRequired: 'Provide verified Varanasi NAP details and Google Business Profile link.',
    dataSource: 'Pending Input',
  },
  {
    id: 'content-freshness',
    section: '13. Content Freshness & Review Status',
    status: 'Needs Attention',
    detail: 'No fake dateModified stamps are emitted. Case studies and products are transparently labeled as placeholders.',
    actionRequired: 'Replace placeholders with verified case studies, screenshots, and real publish/update dates.',
    dataSource: 'Static Code Audit',
  },
  {
    id: 'audit-history',
    section: '14. SEO Audit History',
    status: 'Not Configured',
    detail: 'Supabase migration blueprint (supabase/migrations/20261221_seo_cms_foundation.sql) is ready but not yet applied to the live database.',
    actionRequired: 'Inspect live Supabase schema/RLS and apply migration when authorized.',
    dataSource: 'External API (Not Connected)',
  },
];

export const LAST_LOCAL_AUDIT = '2026-12-21 (Static build audit — no external API sync)';
