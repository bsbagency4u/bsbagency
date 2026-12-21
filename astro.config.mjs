import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Uses PUBLIC_SITE_URL from the environment (set in Cloudflare Workers Build Variables).
const siteUrl = process.env.PUBLIC_SITE_URL || 'https://bsbagency.workers.dev';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  build: {
    format: 'directory',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
