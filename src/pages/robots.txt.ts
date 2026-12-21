import type { APIRoute } from 'astro';
import { getSiteOrigin } from '../lib/seo';

export const GET: APIRoute = () => {
  const origin = getSiteOrigin();
  const lines = [
    '# BSB Agency robots.txt',
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin/',
    '',
  ];

  if (origin) {
    lines.push(`Sitemap: ${origin}/sitemap.xml`);
  } else {
    lines.push('# Set PUBLIC_SITE_URL in your environment to auto-emit the Sitemap directive.');
  }

  return new Response(lines.join('\n') + '\n', {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
