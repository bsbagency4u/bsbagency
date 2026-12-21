import type { APIRoute } from 'astro';
import { getSiteOrigin } from '../lib/seo';
import { SERVICE_PAGES } from '../data/services';
import { INDUSTRY_PAGES } from '../data/industries';
import { PUBLISHED_BLOG_POSTS } from '../data/blog';

/**
 * Dynamic XML Sitemap containing ONLY canonical, indexable public URLs.
 * Excludes /404 and /admin/* routes.
 */
const CORE_ROUTES: Array<{ path: string; changefreq: string; priority: string }> = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/about/', changefreq: 'monthly', priority: '0.8' },
  { path: '/industries/', changefreq: 'monthly', priority: '0.8' },
  { path: '/portfolio/', changefreq: 'monthly', priority: '0.7' },
  { path: '/case-studies/', changefreq: 'monthly', priority: '0.7' },
  { path: '/blog/', changefreq: 'weekly', priority: '0.8' },
  { path: '/contact/', changefreq: 'monthly', priority: '0.9' },
  { path: '/privacy-policy/', changefreq: 'yearly', priority: '0.3' },
  { path: '/terms-and-conditions/', changefreq: 'yearly', priority: '0.3' },
];

const ALL_INDEXABLE_ROUTES = [
  ...CORE_ROUTES,
  ...SERVICE_PAGES.map((s) => ({
    path: `/services/${s.slug}/`,
    changefreq: 'monthly',
    priority: '0.9',
  })),
  ...INDUSTRY_PAGES.map((i) => ({
    path: `/industries/${i.slug}/`,
    changefreq: 'monthly',
    priority: '0.7',
  })),
  ...PUBLISHED_BLOG_POSTS.map((p) => ({
    path: `/blog/${p.slug}/`,
    changefreq: 'monthly',
    priority: '0.7',
  })),
];

export const GET: APIRoute = () => {
  const origin = getSiteOrigin();

  if (!origin) {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Set PUBLIC_SITE_URL in your environment before production deployment to populate ${ALL_INDEXABLE_ROUTES.length} canonical <loc> entries. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
</urlset>`;
    return new Response(xml, {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
      },
    });
  }

  const urls = ALL_INDEXABLE_ROUTES.map(
    (route) => `  <url>
    <loc>${new URL(route.path, origin).toString()}</loc>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
