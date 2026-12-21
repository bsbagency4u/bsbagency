export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  category: string;
  tags: string[];
  authorId: string;
  status: 'published' | 'draft';
  publishedAt: string;
  updatedAt?: string;
  image: string;
  imageAlt: string;
  readingTime: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
  relatedServiceSlugs: string[];
}

/**
 * Editorial Blog Posts.
 * - No fake authors or fake update dates.
 * - Draft posts are automatically excluded from public listing, routes, and sitemap.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'technical-seo-checklist-before-launching-your-website',
    title: 'Technical SEO Checklist Before Launching a Business Website',
    seoTitle: 'Technical SEO Launch Checklist for Business Websites | BSB Agency',
    seoDescription:
      'A practical, engineering-first pre-launch SEO checklist covering canonicals, sitemaps, robots.txt, JSON-LD, Core Web Vitals, and Search Console.',
    excerpt:
      'Most organic visibility problems start before launch day. Walk through the exact technical checks that keep new websites cleanly crawlable and indexable.',
    category: 'SEO Guides',
    tags: ['Technical SEO', 'Website Launch', 'Core Web Vitals'],
    authorId: 'bsb-editorial-team',
    status: 'published',
    publishedAt: '2026-12-21',
    image: '/images/case-study-web.png',
    imageAlt: 'Sleek layered translucent web platform planes representing clean website architecture',
    readingTime: '5 min read',
    sections: [
      {
        heading: '1. Confirm Preferred Hostname, HTTPS & Canonicals',
        paragraphs: [
          'Every indexable page should resolve cleanly over HTTPS on a single preferred hostname with a self-referencing canonical URL. Avoid publishing placeholder domains or leaving staging hostnames indexed.',
        ],
        bullets: [
          'Enforce one canonical version (www or non-www).',
          'Ensure 404 pages return a real 404 status and carry noindex.',
          'Exclude admin or internal dashboard routes from indexing and protect them with real authentication.',
        ],
      },
      {
        heading: '2. Ship Clean Sitemap & Robots Directives',
        paragraphs: [
          'Your XML sitemap should list only canonical, indexable URLs that return HTTP 200. Pair it with a simple robots.txt that allows crawling of public assets and points to your sitemap.',
        ],
        bullets: [
          'Keep /admin/ and private endpoints disallowed in robots.txt.',
          'Verify CSS, JS, and images are never accidentally blocked.',
          'Remember: robots.txt does not replace authentication for private routes.',
        ],
      },
      {
        heading: '3. Validate Structured Data & Metadata',
        paragraphs: [
          'Each public page needs a unique title, a helpful meta description, one clear H1, and descriptive image alt text. Structured data (JSON-LD) should strictly reflect visible, verifiable page content.',
        ],
        bullets: [
          'Avoid deprecated meta keywords tags.',
          'Never add fabricated ratings, reviews, or fake business addresses to schema.',
          'Validate live pages using Google Rich Results Test and Schema.org Validator after deployment.',
        ],
      },
    ],
    relatedServiceSlugs: ['search-engine-optimization', 'website-development'],
  },
  {
    slug: 'structuring-local-national-and-international-seo-without-cannibalization',
    title: 'How to Structure Local, National & International SEO Without Cannibalization',
    seoTitle: 'Local, National & International SEO Architecture Guide | BSB Agency',
    seoDescription:
      'Learn how to assign one primary search intent per URL across Varanasi local SEO, India national services, and global English-first pages.',
    excerpt:
      'When businesses grow from a single city to national and global markets, duplicate landing pages can quietly hurt rankings. Here is a clean way to separate intent.',
    category: 'SEO Guides',
    tags: ['Local SEO', 'International SEO', 'Site Architecture'],
    authorId: 'bsb-editorial-team',
    status: 'published',
    publishedAt: '2026-12-21',
    image: '/images/case-study-marketing.png',
    imageAlt: 'Abstract 3D visualization of structured multi-market search growth waves',
    readingTime: '4 min read',
    sections: [
      {
        heading: 'Assign One Primary Search Intent per URL',
        paragraphs: [
          'Keyword cannibalization happens when multiple pages target the same intent with similar copy. Mapping each service theme to one dedicated landing page gives both users and search engines a clear destination.',
        ],
      },
      {
        heading: 'Avoid Thin City & Country Doorway Pages',
        paragraphs: [
          'Mass-producing dozens of pages where only the city or country name changes creates thin content that offers no genuine value. Build location pages only for areas you legitimately serve with unique, accurate information.',
        ],
        bullets: [
          'Start with an English-first global architecture for international reach.',
          'Add reciprocal hreflang annotations only when true language or regional variants exist.',
          'Wait for verified NAP details and Google Business Profile links before deploying LocalBusiness schema.',
        ],
      },
      {
        heading: 'Measure by Segment in Search Console',
        paragraphs: [
          'Once live, segment Search Console performance by landing page, country, and device. This makes it obvious whether local, national, and global pages are reaching the right audiences without overlap.',
        ],
      },
    ],
    relatedServiceSlugs: ['local-seo', 'international-seo', 'search-engine-optimization'],
  },
];

export const PUBLISHED_BLOG_POSTS = BLOG_POSTS.filter((post) => post.status === 'published');

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return PUBLISHED_BLOG_POSTS.find((p) => p.slug === slug);
}
