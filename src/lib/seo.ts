import { SITE } from '../data/site';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface HreflangAlternate {
  lang: string;
  url: string;
}

export interface SeoConfig {
  title: string;
  description: string;
  pathname: string;
  noindex?: boolean;
  nofollow?: boolean;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  twitterCard?: 'summary' | 'summary_large_image';
  locale?: string;
  publishedTime?: string;
  modifiedTime?: string;
  authorName?: string;
  alternates?: HreflangAlternate[];
  breadcrumbs?: BreadcrumbItem[];
  jsonLd?: Record<string, unknown>[];
}

/**
 * Returns the configured permanent site origin only when explicitly set.
 * Never returns a fabricated placeholder domain.
 */
export function getSiteOrigin(): string | null {
  const raw = (import.meta.env.PUBLIC_SITE_URL || '').trim();
  if (!raw || raw.includes('example.invalid') || raw.includes('placeholder')) {
    return null;
  }
  try {
    const parsed = new URL(raw);
    return parsed.origin;
  } catch {
    return null;
  }
}

export function buildCanonicalUrl(pathname: string): string | null {
  const origin = getSiteOrigin();
  if (!origin) return null;
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return new URL(normalized, origin).toString();
}

export function buildRobotsContent(noindex = false, nofollow = false): string {
  const directives: string[] = [
    noindex ? 'noindex' : 'index',
    nofollow ? 'nofollow' : 'follow',
  ];
  if (!noindex) {
    directives.push('max-image-preview:large', 'max-snippet:-1', 'max-video-preview:-1');
  }
  return directives.join(', ');
}

/**
 * Organization JSON-LD matching only verified, visible brand details.
 * No fabricated street address, phone number, ratings, or social URLs.
 */
export function buildOrganizationSchema(): Record<string, unknown> {
  const origin = getSiteOrigin();
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.brandName,
    description: SITE.description,
    slogan: SITE.tagline,
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'Place', name: 'Global' },
    ],
  };

  if (origin) {
    schema['@id'] = `${origin}/#organization`;
    schema.url = origin;
    schema.logo = `${origin}/images/bsb-logo.jpg`;
  }

  return schema;
}

export function buildWebSiteSchema(): Record<string, unknown> {
  const origin = getSiteOrigin();
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.brandName,
    description: SITE.description,
    inLanguage: 'en',
  };

  if (origin) {
    schema['@id'] = `${origin}/#website`;
    schema.url = origin;
    schema.publisher = { '@id': `${origin}/#organization` };
  }

  return schema;
}

export function buildWebPageSchema(opts: {
  name: string;
  description: string;
  pathname: string;
  datePublished?: string;
  dateModified?: string;
}): Record<string, unknown> {
  const origin = getSiteOrigin();
  const canonical = buildCanonicalUrl(opts.pathname);
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: opts.name,
    description: opts.description,
    inLanguage: 'en',
  };

  if (canonical) {
    schema['@id'] = `${canonical}#webpage`;
    schema.url = canonical;
  }
  if (origin) {
    schema.isPartOf = { '@id': `${origin}/#website` };
    schema.about = { '@id': `${origin}/#organization` };
  }
  if (opts.datePublished) {
    schema.datePublished = opts.datePublished;
  }
  if (opts.dateModified) {
    schema.dateModified = opts.dateModified;
  }

  return schema;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildServiceCatalogSchema(): Record<string, unknown> {
  const origin = getSiteOrigin();
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Performance Marketing & Custom Software Development',
    provider: origin
      ? { '@id': `${origin}/#organization` }
      : { '@type': 'Organization', name: SITE.brandName },
    areaServed: ['India', 'Worldwide'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'BSB Agency Capabilities',
      itemListElement: [
        {
          '@type': 'OfferCatalog',
          name: 'Performance Marketing',
          itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Google Ads Management' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Meta Ads Management' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Lead Generation' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Conversion Rate Optimization' } },
          ],
        },
        {
          '@type': 'OfferCatalog',
          name: 'Technology & Custom Software',
          itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Business Software' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Website Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'ERP & CRM Solutions' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Android & iOS Applications' } },
          ],
        },
      ],
    },
  };
}

export function buildDefaultHomepageGraph(): Record<string, unknown>[] {
  return [
    buildOrganizationSchema(),
    buildWebSiteSchema(),
    buildWebPageSchema({
      name: `${SITE.brandName} — ${SITE.positioning}`,
      description: SITE.description,
      pathname: '/',
    }),
    buildServiceCatalogSchema(),
  ];
}
