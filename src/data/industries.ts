export interface IndustryPageData {
  slug: string;
  title: string;
  shortLabel: string;
  icon: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  challenges: string[];
  solutions: Array<{ title: string; detail: string }>;
  recommendedServiceSlugs: string[];
}

export const INDUSTRY_PAGES: IndustryPageData[] = [
  {
    slug: 'education',
    title: 'Education',
    shortLabel: 'Education',
    icon: 'school',
    seoTitle: 'Digital Marketing & Software for Education | BSB Agency',
    seoDescription:
      'Enrollment marketing funnels, SEO visibility, responsive websites, and digital portals built for schools, colleges, and training institutes.',
    intro:
      'Students and parents research institutions thoroughly online before enquiring. Clear websites, structured local/national SEO, and focused admission campaigns reduce friction from discovery to application.',
    challenges: [
      'Low organic visibility for course and regional admission queries.',
      'Slow or confusing mobile websites losing prospective student enquiries.',
      'Ad spend spread across broad audiences without course-specific landing pages.',
      'Manual follow-ups slowing down admission counselling teams.',
    ],
    solutions: [
      { title: 'Enrollment SEO & Content', detail: 'Structured course pages answering syllabus, eligibility, and admission FAQs.' },
      { title: 'Course-Specific Landing Pages', detail: 'Fast mobile pages aligned with Google Ads and Meta Ads campaigns.' },
      { title: 'Digital Portals & Workflows', detail: 'Custom web interfaces for enquiry routing and institutional operations.' },
    ],
    recommendedServiceSlugs: ['search-engine-optimization', 'local-seo', 'paid-advertising', 'website-development'],
  },
  {
    slug: 'healthcare',
    title: 'Healthcare',
    shortLabel: 'Healthcare',
    icon: 'health_and_safety',
    seoTitle: 'Healthcare Digital Marketing & Management Software | BSB Agency',
    seoDescription:
      'Trustworthy healthcare SEO, Google Business Profile clarity, patient enquiry websites, and custom hospital and pharmacy workflow software.',
    intro:
      'Healthcare decisions require high trust and accurate, verifiable information. We combine transparent patient acquisition with modular operational software designed around clinical workflows.',
    challenges: [
      'Outdated clinic or hospital listings creating confusion around timings and departments.',
      'Thin medical service pages lacking trustworthy, clear patient guidance.',
      'Disconnected appointment, billing, pharmacy stock, and record workflows.',
    ],
    solutions: [
      { title: 'Local & Trust-First SEO', detail: 'Accurate department pages, verified NAP, and Google Business Profile alignment.' },
      { title: 'Patient Enquiry Web Platforms', detail: 'Accessible, mobile-first pages making contact and appointments effortless.' },
      { title: 'Clinical & Pharmacy Software', detail: 'Custom ERP, batch inventory, and hospital administration modules.' },
    ],
    recommendedServiceSlugs: ['local-seo', 'google-business-profile-management', 'custom-software-development', 'website-development'],
  },
  {
    slug: 'real-estate',
    title: 'Real Estate',
    shortLabel: 'Real Estate',
    icon: 'apartment',
    seoTitle: 'Real Estate Marketing, SEO & CRM Solutions | BSB Agency',
    seoDescription:
      'High-intent lead generation, local search visibility, fast property landing pages, and automated CRM enquiry workflows for real estate teams.',
    intro:
      'Property buyers compare neighborhoods, project credibility, and pricing online before booking a site visit. Clean landing pages, local SEO, and structured paid campaigns bring qualified inquiries.',
    challenges: [
      'High cost per enquiry from poorly filtered paid social and search campaigns.',
      'Slow image-heavy property websites that lose mobile visitors.',
      'Leads falling through the cracks without structured CRM follow-up.',
    ],
    solutions: [
      { title: 'High-Intent Lead Generation', detail: 'Segmented Google Ads and Meta Ads paired with dedicated project pages.' },
      { title: 'Local Search Visibility', detail: 'Neighborhood-focused SEO content grounded in genuine project offerings.' },
      { title: 'Automated CRM Pipelines', detail: 'Structured lead capture and assignment workflows reducing response delays.' },
    ],
    recommendedServiceSlugs: ['paid-advertising', 'local-seo', 'website-development', 'custom-software-development'],
  },
  {
    slug: 'fitness',
    title: 'Fitness & Gyms',
    shortLabel: 'Fitness & Gyms',
    icon: 'rocket_launch',
    seoTitle: 'Fitness & Gym Marketing, Local SEO & Digital Systems | BSB Agency',
    seoDescription:
      'Local visibility, Google Business Profile optimization, social campaigns, and fast websites for gyms, studios, and wellness brands.',
    intro:
      'Fitness businesses win locally through strong Google Maps presence, consistent social storytelling, and effortless trial-booking experiences on mobile devices.',
    challenges: [
      'Low visibility in local Google Maps searches for nearby gyms and studios.',
      'Inconsistent social posting disconnected from membership or trial offers.',
      'Cumbersome mobile forms reducing trial sign-ups.',
    ],
    solutions: [
      { title: 'Local SEO & Maps Presence', detail: 'Optimized Google Business Profile, accurate hours, and genuine review workflows.' },
      { title: 'Social & Paid Campaigns', detail: 'Local awareness and retargeting loops pointing to clean offer pages.' },
      { title: 'Fast Mobile Sites & Apps', detail: 'Clear schedules, pricing transparency, and quick enquiry capture.' },
    ],
    recommendedServiceSlugs: ['local-seo', 'google-business-profile-management', 'social-media-marketing', 'paid-advertising'],
  },
  {
    slug: 'local-businesses',
    title: 'Local Businesses',
    shortLabel: 'Local Businesses',
    icon: 'storefront',
    seoTitle: 'Digital Marketing & Websites for Local Businesses | BSB Agency',
    seoDescription:
      'Practical local SEO, Google Business Profile management, social marketing, and fast business websites tailored for growing regional companies.',
    intro:
      'Growing regional businesses need dependable online visibility, a trustworthy website, and clear enquiry paths—without bloated retainers or confusing jargon.',
    challenges: [
      'Hard to find on Google Search or Maps when local customers search.',
      'Outdated websites that do not reflect the real quality of the business.',
      'Manual billing, stock, or customer tracking slowing daily operations.',
    ],
    solutions: [
      { title: 'Local Search Foundation', detail: 'Consistent NAP, GBP optimization, and clear regional service pages.' },
      { title: 'Conversion-Focused Websites', detail: 'Fast, mobile-ready sites built to turn visits into calls and enquiries.' },
      { title: 'Operational Automation', detail: 'Practical software tools for inventory, billing, and follow-ups.' },
    ],
    recommendedServiceSlugs: ['local-seo', 'google-business-profile-management', 'website-development', 'social-media-marketing'],
  },
];

export function getIndustryBySlug(slug: string): IndustryPageData | undefined {
  return INDUSTRY_PAGES.find((i) => i.slug === slug);
}
