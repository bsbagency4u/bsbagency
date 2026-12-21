import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');

if (!fs.existsSync(distDir)) {
  console.error('FAIL: dist/ directory not found. Run "npm run build" first.');
  process.exit(1);
}

const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walk(distDir);

const failures = [];
const warnings = [];
const titlesSeen = new Map();
const descriptionsSeen = new Map();

function relPath(file) {
  return path.relative(distDir, file).replace(/\\/g, '/');
}

function getTagMatch(html, regex) {
  const m = html.match(regex);
  return m ? m[1].trim() : null;
}

for (const file of htmlFiles) {
  const rel = relPath(file);
  const html = fs.readFileSync(file, 'utf8');
  const isNoindexExpected = rel === '404.html' || rel.startsWith('admin/');

  // 1. Title
  const title = getTagMatch(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  if (!title) {
    failures.push(`[${rel}] Missing <title>`);
  } else if (!isNoindexExpected) {
    if (titlesSeen.has(title)) {
      failures.push(`[${rel}] Duplicate <title> "${title}" (also on ${titlesSeen.get(title)})`);
    }
    titlesSeen.set(title, rel);
  }

  // 2. Meta description
  const desc = getTagMatch(
    html,
    /<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i
  );
  if (!desc) {
    failures.push(`[${rel}] Missing <meta name="description">`);
  } else if (!isNoindexExpected) {
    if (descriptionsSeen.has(desc)) {
      failures.push(`[${rel}] Duplicate meta description (also on ${descriptionsSeen.get(desc)})`);
    }
    descriptionsSeen.set(desc, rel);
  }

  // 3. No meta keywords
  if (/<meta\s+name=["']keywords["']/i.test(html)) {
    failures.push(`[${rel}] Contains deprecated <meta name="keywords">`);
  }

  // 4. Robots directive
  const robots = getTagMatch(html, /<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i);
  if (!robots) {
    failures.push(`[${rel}] Missing <meta name="robots">`);
  } else if (isNoindexExpected && !robots.includes('noindex')) {
    failures.push(`[${rel}] Expected noindex directive on non-public/error route, got "${robots}"`);
  } else if (!isNoindexExpected && robots.includes('noindex')) {
    failures.push(`[${rel}] Accidental noindex found on indexable page ("${robots}")`);
  }

  // 5. No placeholder canonical URL leaked
  if (html.includes('example.invalid')) {
    failures.push(`[${rel}] Contains placeholder domain "example.invalid"`);
  }

  // 6. Exactly one <h1>
  const h1Matches = html.match(/<h1\b[^>]*>/gi) || [];
  if (h1Matches.length !== 1) {
    failures.push(`[${rel}] Expected exactly 1 <h1>, found ${h1Matches.length}`);
  }

  // 7. JSON-LD syntax validation
  const ldMatches = [...html.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (!isNoindexExpected && ldMatches.length === 0) {
    warnings.push(`[${rel}] No JSON-LD structured data found`);
  }
  for (let i = 0; i < ldMatches.length; i++) {
    try {
      const parsed = JSON.parse(ldMatches[i][1]);
      if (!parsed['@context'] || !parsed['@type']) {
        failures.push(`[${rel}] JSON-LD block #${i + 1} missing @context or @type`);
      }
    } catch (err) {
      failures.push(`[${rel}] Invalid JSON-LD block #${i + 1}: ${err.message}`);
    }
  }

  // 8. Image alt attributes and existence in dist/
  const imgMatches = [...html.matchAll(/<img\b([^>]*)>/gi)];
  for (const m of imgMatches) {
    const attrs = m[1];
    const altMatch = attrs.match(/\balt=["']([^"']*)["']/i);
    if (!altMatch || !altMatch[1].trim()) {
      failures.push(`[${rel}] <img> missing non-empty alt attribute: ${m[0].slice(0, 80)}`);
    }
    const srcMatch = attrs.match(/\bsrc=["']([^"']+)["']/i);
    if (srcMatch && srcMatch[1].startsWith('/')) {
      const assetPath = path.join(distDir, srcMatch[1].split('?')[0]);
      if (!fs.existsSync(assetPath)) {
        failures.push(`[${rel}] Broken local image asset: ${srcMatch[1]}`);
      }
    }
  }

  // 9. Internal root-relative href links exist (supports /#anchor and /route)
  const hrefMatches = [...html.matchAll(/\bhref=["'](\/[^"']*)["']/gi)];
  for (const m of hrefMatches) {
    const rawHref = m[1];
    if (rawHref.startsWith('//')) continue;
    const cleanPath = rawHref.split('#')[0].split('?')[0];
    if (!cleanPath || cleanPath === '/') continue;
    const direct = path.join(distDir, cleanPath);
    const asHtml = path.join(distDir, `${cleanPath}.html`);
    const asIndex = path.join(distDir, cleanPath, 'index.html');
    if (!fs.existsSync(direct) && !fs.existsSync(asHtml) && !fs.existsSync(asIndex)) {
      failures.push(`[${rel}] Broken internal link: ${rawHref}`);
    }
  }
}

// 10. Check robots.txt and sitemap.xml
const robotsPath = path.join(distDir, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  failures.push('[robots.txt] Missing from dist/');
} else {
  const robotsTxt = fs.readFileSync(robotsPath, 'utf8');
  if (!robotsTxt.includes('User-agent:')) {
    failures.push('[robots.txt] Missing User-agent directive');
  }
  if (!robotsTxt.includes('Disallow: /admin/')) {
    warnings.push('[robots.txt] Does not disallow /admin/');
  }
}

const sitemapPath = path.join(distDir, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  failures.push('[sitemap.xml] Missing from dist/');
} else {
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  if (!sitemapXml.includes('<urlset')) {
    failures.push('[sitemap.xml] Missing <urlset> root element');
  }
  if (sitemapXml.includes('example.invalid')) {
    failures.push('[sitemap.xml] Contains placeholder domain "example.invalid"');
  }
  if (sitemapXml.includes('/404') || sitemapXml.includes('/admin/')) {
    failures.push('[sitemap.xml] Must not include /404 or /admin/ URLs');
  }
}

console.log(`SEO Check scanned ${htmlFiles.length} HTML file(s) in dist/`);
if (warnings.length > 0) {
  console.log('\nWarnings:');
  for (const w of warnings) console.log(`  - ${w}`);
}
if (failures.length > 0) {
  console.error('\nFailures:');
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log('PASS: All automated technical SEO checks succeeded.');
