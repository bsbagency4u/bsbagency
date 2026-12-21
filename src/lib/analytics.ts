/**
 * Analytics, Search Console & LocalBusiness Configuration Guards.
 *
 * Strictly zero fabricated metrics, IDs, addresses, phone numbers, or GBP links.
 * External scripts and LocalBusiness JSON-LD remain DISABLED until verified
 * values are supplied via environment variables / config.
 */

export interface VerifiedLocalBusinessNap {
  name: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
  telephone: string;
  openingHours?: string[];
  gbpUrl?: string;
}

/**
 * Intentionally null until verified Varanasi address, phone, and GBP URL are provided.
 * Do NOT populate with placeholder/invented values.
 */
export const VERIFIED_LOCAL_BUSINESS: VerifiedLocalBusinessNap | null = null;

export function getAnalyticsConfig() {
  const ga4Id = (import.meta.env.PUBLIC_GA4_MEASUREMENT_ID || '').trim();
  const gtmId = (import.meta.env.PUBLIC_GTM_ID || '').trim();
  const gscVerification = (import.meta.env.PUBLIC_GSC_VERIFICATION || '').trim();

  return {
    ga4Id: /^G-[A-Z0-9]+$/i.test(ga4Id) ? ga4Id : '',
    gtmId: /^GTM-[A-Z0-9]+$/i.test(gtmId) ? gtmId : '',
    gscVerification,
    ga4Configured: /^G-[A-Z0-9]+$/i.test(ga4Id),
    gtmConfigured: /^GTM-[A-Z0-9]+$/i.test(gtmId),
    gscMetaConfigured: Boolean(gscVerification),
  };
}

export function buildVerifiedLocalBusinessSchema(origin: string | null): Record<string, unknown> | null {
  if (!VERIFIED_LOCAL_BUSINESS) return null;
  const nap = VERIFIED_LOCAL_BUSINESS;

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: nap.name,
    ...(origin ? { url: origin } : {}),
    telephone: nap.telephone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: nap.streetAddress,
      addressLocality: nap.addressLocality,
      addressRegion: nap.addressRegion,
      postalCode: nap.postalCode,
      addressCountry: nap.addressCountry,
    },
    ...(nap.gbpUrl ? { sameAs: [nap.gbpUrl] } : {}),
  };
}
