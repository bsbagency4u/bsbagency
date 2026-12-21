export type ServiceCategory = 'Performance Marketing' | 'Development';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  category: ServiceCategory;
  shortLabel: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  problems: string[];
  approach: string;
  deliverables: Array<{ title: string; detail: string }>;
  process: Array<{ step: string; title: string; detail: string }>;
  industries: string[];
  tools: string[];
  outcomes: string[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
  defaultFormService: string;
}

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: 'search-engine-optimization',
    category: 'Performance Marketing',
    shortLabel: 'SEO Services',
    seoTitle: 'SEO Services — Technical & Content Optimization | BSB Agency',
    seoDescription:
      'Structured technical SEO, search-intent architecture, and people-first content optimization designed to build sustainable organic visibility.',
    eyebrow: 'Performance Marketing • SEO',
    h1: 'Search Engine Optimization Built on Clean Architecture & Real Intent',
    intro:
      'Sustainable organic growth comes from crawlable technical foundations, clear topical depth, and pages that genuinely solve customer questions—never shortcuts or inflated promises.',
    problems: [
      'Websites with duplicate titles, broken canonicals, or unindexed service pages.',
      'Thin landing pages that compete against each other for the same search intent.',
      'Organic traffic that brings visits without qualified enquiries or product demos.',
      'Unverified reporting that hides crawl errors or relies on vanity keyword counts.',
    ],
    approach:
      'We combine engineering-level technical SEO with structured keyword-to-URL mapping and editorial quality reviews aligned with Google Search Essentials and current Search Quality Rater Guidelines.',
    deliverables: [
      { title: 'Technical SEO Audits', detail: 'Crawlability, indexation, status codes, canonicals, sitemap.xml, robots.txt, and Core Web Vitals checks.' },
      { title: 'Keyword & Intent Mapping', detail: 'Clustered research separating commercial, informational, national, and local intent to avoid cannibalization.' },
      { title: 'On-Page Optimization', detail: 'Clear H1–H3 structure, semantic copy, descriptive image alt text, and internal linking.' },
      { title: 'Structured Data (JSON-LD)', detail: 'Valid Organization, WebPage, Service, BreadcrumbList, and Article markup matching visible content.' },
    ],
    process: [
      { step: '01', title: 'Audit & Baseline', detail: 'Inspect site architecture, Search Console coverage, and technical blockers.' },
      { step: '02', title: 'Intent Mapping', detail: 'Assign one primary search intent to each core landing page.' },
      { step: '03', title: 'Implementation', detail: 'Ship technical fixes, metadata, internal links, and structured data.' },
      { step: '04', title: 'Measure & Iterate', detail: 'Review Search Console clicks, impressions, queries, and lead quality.' },
    ],
    industries: ['Healthcare', 'Education', 'Real Estate', 'Retail & Pharmacy', 'Professional Services', 'SaaS'],
    tools: ['Google Search Console', 'GA4', 'Lighthouse', 'Rich Results Test', 'Schema.org Validator'],
    outcomes: [
      'Cleaner indexation and stronger crawl efficiency across priority service pages.',
      'Reduced keyword cannibalization with focused, intent-matched URLs.',
      'Clearer reporting separating technical health from organic performance.',
    ],
    faqs: [
      {
        question: 'Can you guarantee #1 Google rankings?',
        answer: 'No. Google rankings depend on competition, search intent, site history, and ongoing quality signals. Any guarantee of first position is misleading; we focus on verifiable technical and content execution.',
      },
      {
        question: 'How long does organic SEO typically take to show progress?',
        answer: 'Technical fixes can improve crawling and indexation relatively quickly, while competitive commercial rankings typically require sustained content quality and authority building over several months.',
      },
      {
        question: 'Do you use meta keywords or mass-generated AI pages?',
        answer: 'No. Google does not use meta keywords, and scaled low-value AI content violates Google spam policies. Every page must serve a clear customer need and undergo factual review.',
      },
    ],
    relatedSlugs: ['local-seo', 'international-seo', 'content-marketing'],
    defaultFormService: 'SEO Services',
  },
  {
    slug: 'local-seo',
    category: 'Performance Marketing',
    shortLabel: 'Local SEO',
    seoTitle: 'Local SEO Services — Varanasi & Regional Visibility | BSB Agency',
    seoDescription:
      'Truthful local SEO architecture including NAP consistency, Google Business Profile alignment, local landing pages, and location-focused content.',
    eyebrow: 'Performance Marketing • Local Search',
    h1: 'Local SEO That Connects Nearby Customers to Real Businesses',
    intro:
      'We help businesses with verified physical locations or genuine service areas show up clearly when nearby customers search for services—starting in Varanasi and extending only to locations you actually serve.',
    problems: [
      'Inconsistent business name, address, or phone details across web listings.',
      'Incomplete or poorly maintained Google Business Profile categories and services.',
      'Missing location-relevant service content for genuine service areas.',
      'Unanswered customer reviews or lack of a repeatable review request workflow.',
    ],
    approach:
      'We align your website, Google Business Profile, structured data, and local citations strictly around verified business details—never fake addresses or thin city doorway pages.',
    deliverables: [
      { title: 'NAP Consistency Audit', detail: 'Verify name, address, phone, and operating hours match across site and directories.' },
      { title: 'Local Landing Page Structure', detail: 'Unique, genuinely useful location pages for legitimately served markets.' },
      { title: 'LocalBusiness JSON-LD', detail: 'Valid markup implemented only once physical business details are verified.' },
      { title: 'Local Internal Linking', detail: 'Connect regional pages clearly to core services and enquiry forms.' },
    ],
    process: [
      { step: '01', title: 'Verify Details', detail: 'Confirm official address, phone, hours, and real service coverage.' },
      { step: '02', title: 'Profile Alignment', detail: 'Optimize categories, service lists, and landing page links.' },
      { step: '03', title: 'On-Site Local Signals', detail: 'Publish structured local copy, FAQs, and verified schema.' },
      { step: '04', title: 'Reputation & Tracking', detail: 'Build ethical review collection and track local enquiries.' },
    ],
    industries: ['Healthcare', 'Education', 'Retail & Pharmacy', 'Real Estate', 'Fitness & Gyms', 'Local Businesses'],
    tools: ['Google Business Profile', 'Google Search Console', 'GA4'],
    outcomes: [
      'Consistent, trustworthy business information across Google Search and Maps.',
      'Better alignment between local queries and relevant service landing pages.',
      'Higher clarity for customers ready to call, visit, or request a quote.',
    ],
    faqs: [
      {
        question: 'Should we create pages for cities where we do not have an office?',
        answer: 'We only recommend location pages for areas you genuinely serve with unique, helpful information—never mass-duplicated city doorway pages.',
      },
      {
        question: 'When should LocalBusiness schema be added?',
        answer: 'Only after your real address, phone number, and operating hours are verified and visibly displayed on the website.',
      },
    ],
    relatedSlugs: ['google-business-profile-management', 'search-engine-optimization', 'website-development'],
    defaultFormService: 'Local SEO',
  },
  {
    slug: 'international-seo',
    category: 'Performance Marketing',
    shortLabel: 'International SEO',
    seoTitle: 'International SEO Services — Multi-Market Search Architecture | BSB Agency',
    seoDescription:
      'English-first global SEO architecture with clean URL structures, reciprocal hreflang readiness, and market-specific search intent research.',
    eyebrow: 'Performance Marketing • Global Search',
    h1: 'International SEO Structured for Multi-Market Clarity',
    intro:
      'Expanding beyond a single market requires clean URL hierarchy, genuine market localization, and accurate hreflang signals—without IP-based redirects that block search crawlers.',
    problems: [
      'Regional pages competing against each other in the same language results.',
      'Missing or non-reciprocal hreflang tags causing wrong country URLs to appear.',
      'Thin country-swap pages that offer zero localized value to international buyers.',
      'Automatic geo-IP redirects preventing search engines from crawling regional content.',
    ],
    approach:
      'We start with an English-first global architecture and introduce country or language variants only when search demand, service readiness, and distinct market copy justify them.',
    deliverables: [
      { title: 'Market & URL Strategy', detail: 'Evaluate subdirectory vs subdomain architecture aligned with Cloudflare hosting.' },
      { title: 'Hreflang Implementation', detail: 'Reciprocal hreflang annotations plus x-default when true variants exist.' },
      { title: 'Self-Referencing Canonicals', detail: 'Prevent cross-region duplication signals across global landing pages.' },
      { title: 'Global Content Governance', detail: 'Localized currency, examples, and contact flows without thin duplication.' },
    ],
    process: [
      { step: '01', title: 'Market Discovery', detail: 'Review Search Console country data and actual service delivery capability.' },
      { step: '02', title: 'URL Architecture', detail: 'Design scalable clean paths that avoid unnecessary fragmentation.' },
      { step: '03', title: 'Technical Signals', detail: 'Deploy hreflang, canonicals, and localized metadata templates.' },
      { step: '04', title: 'Regional Monitoring', detail: 'Segment organic impressions, clicks, and enquiries by country.' },
    ],
    industries: ['SaaS', 'Technology Services', 'Education', 'Professional Services'],
    tools: ['Google Search Console', 'GA4', 'Astro International Routing'],
    outcomes: [
      'Clearer country targeting without fragmented domain authority.',
      'Clean crawler access across global pages without redirect loops.',
      'A scalable foundation for adding verified language variants later.',
    ],
    faqs: [
      {
        question: 'Do we need separate country pages on day one?',
        answer: 'Not necessarily. A well-structured English global site performs better than dozens of thin, duplicated country pages with no unique value.',
      },
      {
        question: 'Can we automatically redirect users based on IP address?',
        answer: 'We avoid forced IP redirects because they can prevent both users and search crawlers from accessing alternate versions. A visible switcher or banner is safer.',
      },
    ],
    relatedSlugs: ['search-engine-optimization', 'paid-advertising', 'website-development'],
    defaultFormService: 'International SEO',
  },
  {
    slug: 'social-media-marketing',
    category: 'Performance Marketing',
    shortLabel: 'Social Media Marketing',
    seoTitle: 'Social Media Marketing Services — Brand & Growth Campaigns | BSB Agency',
    seoDescription:
      'Strategic social media marketing connecting audience positioning, structured creative calendars, and conversion-aware messaging.',
    eyebrow: 'Performance Marketing • Social',
    h1: 'Social Media Marketing Aligned With Business Objectives',
    intro:
      'Organic social works best when it reinforces brand credibility, educates buyers, and connects smoothly with paid remarketing and dedicated landing pages.',
    problems: [
      'Posting inconsistently without a clear positioning or audience theme.',
      'Creative assets disconnected from actual service offers and sales conversations.',
      'Difficulty turning social engagement into qualified website visits and enquiries.',
      'Lack of alignment between organic content and paid social testing.',
    ],
    approach:
      'We build structured content pillars tied directly to your services, customer questions, and product capabilities—paired with clear visual consistency and landing-page handoffs.',
    deliverables: [
      { title: 'Channel Positioning', detail: 'Clear audience definitions, tone guidelines, and platform focus.' },
      { title: 'Content Pillar Planning', detail: 'Balanced themes covering education, capability proof, FAQs, and offers.' },
      { title: 'Creative Briefs & Messaging', detail: 'Structured post concepts built to feed paid creative testing.' },
      { title: 'Performance Review', detail: 'Track engagement trends, referral clicks, and enquiry attribution.' },
    ],
    process: [
      { step: '01', title: 'Audience Audit', detail: 'Review existing profiles, customer questions, and brand voice.' },
      { step: '02', title: 'Content System', detail: 'Define repeatable pillars and publishing cadence.' },
      { step: '03', title: 'Execution & Testing', detail: 'Publish structured creative aligned with web destinations.' },
      { step: '04', title: 'Refine & Amplify', detail: 'Identify strong topics to repurpose into guides and paid ads.' },
    ],
    industries: ['Healthcare', 'Education', 'Real Estate', 'Fitness & Gyms', 'Retail & Pharmacy', 'Local Businesses'],
    tools: ['Meta Business Suite', 'GA4', 'Canva / Design Systems'],
    outcomes: [
      'Consistent, recognizable brand messaging across active social channels.',
      'Stronger alignment between organic content and paid acquisition campaigns.',
      'Clearer pathways from social discovery to enquiry forms.',
    ],
    faqs: [
      {
        question: 'Which social platforms do you recommend focusing on?',
        answer: 'Platform selection depends on where your actual buyers spend time—for B2B and SaaS that often leans toward LinkedIn and YouTube, while local and consumer services frequently prioritize Instagram and Facebook.',
      },
    ],
    relatedSlugs: ['paid-advertising', 'content-marketing', 'local-seo'],
    defaultFormService: 'Social Media Marketing',
  },
  {
    slug: 'paid-advertising',
    category: 'Performance Marketing',
    shortLabel: 'Paid Advertising',
    seoTitle: 'Paid Advertising Services — Google Ads & Meta Ads | BSB Agency',
    seoDescription:
      'Structured Google Ads and Meta Ads campaign management built around intent segmentation, landing page alignment, and clean conversion tracking.',
    eyebrow: 'Performance Marketing • Paid Media',
    h1: 'Turn Advertising Investment Into Structured Business Growth',
    intro:
      'Effective paid advertising pairs high-intent targeting with disciplined budget governance, dedicated landing pages, and clean conversion tracking—never blind spend.',
    problems: [
      'Wasted search budget on broad, irrelevant queries without negative keyword control.',
      'Ad clicks sent to generic homepages instead of message-matched landing pages.',
      'Broken or incomplete conversion tracking hiding which campaigns drive real leads.',
      'Creative fatigue across Meta Ads due to missing testing structure.',
    ],
    approach:
      'We architect Google Ads and Meta Ads systems as one connected acquisition funnel: intent segmentation, structured creative testing, fast landing pages, and transparent reporting.',
    deliverables: [
      { title: 'Google Ads Management', detail: 'High-intent Search, structured ad groups, and negative-match governance.' },
      { title: 'Meta Ads Management', detail: 'Audience cohorts, creative testing loops, and full-funnel remarketing.' },
      { title: 'Landing Page Alignment', detail: 'Fast, focused destination pages matched to ad copy and offer.' },
      { title: 'Conversion Tracking', detail: 'Clean event tracking and transparent reporting on lead quality.' },
    ],
    process: [
      { step: '01', title: 'Account & Funnel Audit', detail: 'Inspect tracking, queries, creative, and landing-page friction.' },
      { step: '02', title: 'Campaign Architecture', detail: 'Build segmented campaigns matched to clear conversion events.' },
      { step: '03', title: 'Launch & QA', detail: 'Verify tags, exclusions, UTMs, and mobile landing performance.' },
      { step: '04', title: 'Ongoing Optimization', detail: 'Iterate on search terms, ad creative, and conversion flow.' },
    ],
    industries: ['Healthcare', 'Education', 'Real Estate', 'Fitness & Gyms', 'Retail & Pharmacy', 'SaaS'],
    tools: ['Google Ads', 'Meta Ads Manager', 'GA4', 'Google Tag Manager'],
    outcomes: [
      'Cleaner campaign structure with reduced wasted spend on low-intent clicks.',
      'Reliable conversion visibility across search and social channels.',
      'Coordinated landing pages designed for clarity and lead capture.',
    ],
    faqs: [
      {
        question: 'Do you promise a fixed ROAS before launching?',
        answer: 'No. Actual return on ad spend depends on offer fit, pricing, competition, sales follow-up, and landing page conversion rate. We focus on transparent testing and measurable optimization.',
      },
      {
        question: 'Can you manage both Google Ads and Meta Ads together?',
        answer: 'Yes. Running them together allows high-intent search capture to pair with social awareness and remarketing.',
      },
    ],
    relatedSlugs: ['search-engine-optimization', 'social-media-marketing', 'website-development'],
    defaultFormService: 'Paid Advertising (Google & Meta Ads)',
  },
  {
    slug: 'google-business-profile-management',
    category: 'Performance Marketing',
    shortLabel: 'Google Business Profile Management',
    seoTitle: 'Google Business Profile Management — Local Presence | BSB Agency',
    seoDescription:
      'Accurate Google Business Profile setup, category optimization, service updates, and ethical review workflows for legitimate businesses.',
    eyebrow: 'Performance Marketing • GBP',
    h1: 'Google Business Profile Management Built for Trust & Clarity',
    intro:
      'Your Google Business Profile is often the first impression nearby customers see. Keeping it accurate, active, and aligned with your website helps customers choose you with confidence.',
    problems: [
      'Outdated hours, wrong categories, or broken website links on the listing.',
      'Missing service descriptions, photos, or product highlights.',
      'Unanswered customer questions and inconsistent review responses.',
      'Duplicate or unverified profiles causing confusion in Google Maps.',
    ],
    approach:
      'We manage verified business profiles using accurate information, structured updates, authentic media, and policy-compliant review response practices.',
    deliverables: [
      { title: 'Profile Verification Guidance', detail: 'Audit accuracy of legal name, categories, address/service area, and hours.' },
      { title: 'Service & Attribute Setup', detail: 'Complete service menus with clear descriptions and destination links.' },
      { title: 'Regular Updates & Posts', detail: 'Publish helpful announcements, seasonal hours, and educational updates.' },
      { title: 'Review Workflow Guidance', detail: 'Ethical processes to request genuine feedback and respond professionally.' },
    ],
    process: [
      { step: '01', title: 'Audit Listing', detail: 'Review categories, duplicates, accuracy, and compliance.' },
      { step: '02', title: 'Optimize Details', detail: 'Align profile copy, services, and UTM-tagged website links.' },
      { step: '03', title: 'Ongoing Updates', detail: 'Keep photos, FAQs, and announcements current.' },
      { step: '04', title: 'Measure Actions', detail: 'Monitor profile calls, direction requests, and website clicks.' },
    ],
    industries: ['Healthcare', 'Education', 'Real Estate', 'Fitness & Gyms', 'Retail & Pharmacy', 'Local Businesses'],
    tools: ['Google Business Profile', 'GA4 (UTM Tracking)'],
    outcomes: [
      'Accurate, complete local presence across Google Search and Maps.',
      'Clearer visibility into customer calls and website clicks from Maps.',
      'Stronger customer confidence through transparent, responsive updates.',
    ],
    faqs: [
      {
        question: 'Can you create profiles for locations where we have no real presence?',
        answer: 'No. Creating fake offices or virtual-only listings violates Google Business Profile guidelines and risks suspension.',
      },
    ],
    relatedSlugs: ['local-seo', 'search-engine-optimization', 'social-media-marketing'],
    defaultFormService: 'Google Business Profile Management',
  },
  {
    slug: 'content-marketing',
    category: 'Performance Marketing',
    shortLabel: 'Content Marketing',
    seoTitle: 'Content Marketing Services — Helpful, Search-Focused Content | BSB Agency',
    seoDescription:
      'Original, people-first content marketing spanning service pages, practical guides, topic clusters, and editorial SEO workflows.',
    eyebrow: 'Performance Marketing • Content',
    h1: 'Content Marketing That Answers Real Customer Questions',
    intro:
      'Helpful, factual content earns trust across both traditional Google Search and AI-assisted search experiences. We build editorial systems anchored in real business expertise.',
    problems: [
      'Generic blog posts that repeat surface-level advice without practical insight.',
      'Disjointed topics that fail to support core service or product pages.',
      'Outdated articles carrying manipulated publish dates.',
      'Missing editorial ownership, fact-checking, or internal linking.',
    ],
    approach:
      'Every piece begins with a clear search intent and genuine buyer question. We draft, review, attribute honestly, and link cleanly back to relevant service pages.',
    deliverables: [
      { title: 'Topic Cluster Planning', detail: 'Map pillar guides and supporting articles to avoid overlapping intent.' },
      { title: 'Service & Landing Copy', detail: 'Clear, persuasive business English with zero exaggerated claims.' },
      { title: 'Editorial SEO Briefs', detail: 'Outline headings, FAQs, internal links, and factual verification notes.' },
      { title: 'Freshness Governance', detail: 'Update timestamps only when substantive content revisions are made.' },
    ],
    process: [
      { step: '01', title: 'Question Research', detail: 'Collect real buyer objections, sales questions, and search intents.' },
      { step: '02', title: 'Structure & Brief', detail: 'Define clear H2/H3 outlines and internal linking targets.' },
      { step: '03', title: 'Draft & Fact-Check', detail: 'Write original content and verify every factual statement.' },
      { step: '04', title: 'Publish & Refresh', detail: 'Monitor Search Console performance and keep high-value guides accurate.' },
    ],
    industries: ['Healthcare', 'Education', 'Real Estate', 'Professional Services', 'SaaS'],
    tools: ['Google Search Console', 'Astro Content Architecture', 'GA4'],
    outcomes: [
      'Stronger topical depth supporting commercial service pages.',
      'Higher buyer trust through clear, honest explanations.',
      'Sustainable content assets built for long-term discovery.',
    ],
    faqs: [
      {
        question: 'Do you publish AI-generated articles automatically?',
        answer: 'No. AI may assist with outlining or editing, but every published page must undergo human factual review and add genuine value.',
      },
    ],
    relatedSlugs: ['search-engine-optimization', 'social-media-marketing', 'local-seo'],
    defaultFormService: 'Content Marketing',
  },
  {
    slug: 'website-development',
    category: 'Development',
    shortLabel: 'Website Development',
    seoTitle: 'Website Development Services — Fast, SEO-Ready Sites | BSB Agency',
    seoDescription:
      'Modern, responsive, Core Web Vitals–focused website development built with Astro, TypeScript, Tailwind CSS, and clean technical SEO.',
    eyebrow: 'Development • Web Engineering',
    h1: 'High-Speed Business Websites Engineered for Clarity & Scale',
    intro:
      'Your website is the core of both marketing performance and brand trust. We build fast, mobile-first, accessible websites engineered for clean crawling and strong conversions.',
    problems: [
      'Slow, plugin-heavy templates that hurt Core Web Vitals and mobile UX.',
      'Disconnected landing pages that are hard to update or scale cleanly.',
      'Broken responsive layouts, poor contrast, or inaccessible navigation.',
      'Websites launched without proper metadata, sitemap, or tracking readiness.',
    ],
    approach:
      'We develop clean, maintainable component systems using modern static and edge-ready architectures like Astro, TypeScript, Tailwind CSS, and Cloudflare Workers.',
    deliverables: [
      { title: 'Responsive UI Architecture', detail: 'Mobile-first layouts tested across 375px–1920px viewports.' },
      { title: 'Technical SEO Built-In', detail: 'Semantic HTML, dynamic sitemap, robots.txt, canonicals, and JSON-LD.' },
      { title: 'Performance Optimization', detail: 'Minimal JavaScript, optimized image loading, and clean font strategy.' },
      { title: 'Cloudflare Deployment Ready', detail: 'Security headers, caching rules, and clean environment separation.' },
    ],
    process: [
      { step: '01', title: 'Discovery & Sitemap', detail: 'Define core pages, conversion paths, and content needs.' },
      { step: '02', title: 'Design System', detail: 'Align typography, colors, spacing, and reusable components.' },
      { step: '03', title: 'Build & Integrate', detail: 'Engineer clean code, forms, SEO metadata, and analytics hooks.' },
      { step: '04', title: 'QA & Launch', detail: 'Test responsiveness, accessibility, status codes, and build checks.' },
    ],
    industries: ['Healthcare', 'Education', 'Real Estate', 'Fitness & Gyms', 'Retail & Pharmacy', 'Professional Services', 'SaaS'],
    tools: ['Astro', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers', 'Supabase'],
    outcomes: [
      'Fast page loads and stable layouts across mobile and desktop.',
      'Reusable component architecture that makes future pages easy to add.',
      'Clean technical SEO readiness from day one of launch.',
    ],
    faqs: [
      {
        question: 'Can we add new landing pages or blog posts later?',
        answer: 'Yes. Reusable templates and typed data modules make extending the website straightforward without rebuilding from scratch.',
      },
    ],
    relatedSlugs: ['search-engine-optimization', 'custom-software-development', 'mobile-app-development'],
    defaultFormService: 'Website Development',
  },
  {
    slug: 'mobile-app-development',
    category: 'Development',
    shortLabel: 'Mobile App Development',
    seoTitle: 'Mobile App Development — Android & iOS Applications | BSB Agency',
    seoDescription:
      'Business-focused Android and iOS mobile application development integrated with cloud backends, APIs, and scalable workflows.',
    eyebrow: 'Development • Mobile Apps',
    h1: 'Android & iOS Applications Built Around Real Workflows',
    intro:
      'From customer-facing experiences to field operations and internal team tools, we architect reliable mobile applications connected cleanly to your web and cloud systems.',
    problems: [
      'Manual paper or spreadsheet workflows slowing down field and store teams.',
      'Mobile interfaces that feel cramped, slow, or inconsistent across devices.',
      'Disconnected mobile apps lacking real-time sync with web dashboards.',
      'Unclear scope leading to bloated builds and missed release milestones.',
    ],
    approach:
      'We scope core user journeys first, design clear mobile UX, and connect apps to well-structured APIs and role-based backend permissions.',
    deliverables: [
      { title: 'Product & UX Scoping', detail: 'Screen flows, user roles, and prioritized MVP feature roadmap.' },
      { title: 'Android & iOS Development', detail: 'Responsive, reliable mobile applications tailored to your use case.' },
      { title: 'API & Cloud Integration', detail: 'Secure backend synchronization with authentication and data rules.' },
      { title: 'QA & Release Prep', detail: 'Device testing, error handling, and deployment readiness guidance.' },
    ],
    process: [
      { step: '01', title: 'Workflow Mapping', detail: 'Define core tasks users perform on mobile every day.' },
      { step: '02', title: 'Prototype & UX', detail: 'Validate navigation, readability, and key interactions.' },
      { step: '03', title: 'Build & Connect', detail: 'Develop app modules alongside secure backend APIs.' },
      { step: '04', title: 'Test & Deploy', detail: 'Verify stability, offline edge cases, and store readiness.' },
    ],
    industries: ['Healthcare', 'Education', 'Retail & Pharmacy', 'Fitness & Gyms', 'Logistics & Operations'],
    tools: ['REST / JSON APIs', 'Supabase', 'Role-Based Auth'],
    outcomes: [
      'Faster, cleaner mobile workflows for customers and internal teams.',
      'Unified data flow between mobile apps and web management portals.',
      'Maintainable architecture ready for iterative feature releases.',
    ],
    faqs: [
      {
        question: 'Can a mobile app connect with our existing website or ERP?',
        answer: 'Yes. We integrate mobile clients with existing databases, CRMs, or custom REST APIs where access and documentation are available.',
      },
    ],
    relatedSlugs: ['website-development', 'custom-software-development'],
    defaultFormService: 'Mobile App Development',
  },
  {
    slug: 'custom-software-development',
    category: 'Development',
    shortLabel: 'Custom Software Development',
    seoTitle: 'Custom Software Development — ERP, CRM & Business Systems | BSB Agency',
    seoDescription:
      'Custom business software, ERP & inventory platforms, hospital management systems, payroll workflows, and scalable SaaS engineering.',
    eyebrow: 'Development • Custom Software',
    h1: 'Your Business. Your Workflow. Your Software.',
    intro:
      'When off-the-shelf software forces awkward workarounds, custom engineering lets your tools match how your team actually operates—with clean permissions, automation, and reporting.',
    problems: [
      'Disconnected spreadsheets causing inventory, billing, or attendance errors.',
      'Rigid SaaS tools requiring expensive workarounds for industry-specific rules.',
      'Lack of role-based visibility for branch managers, staff, and leadership.',
      'Manual handoffs between CRM enquiries, operations, and reporting.',
    ],
    approach:
      'We design modular, role-based business platforms covering inventory, healthcare workflows, HR/payroll, and client pipelines—built cleanly for long-term maintainability.',
    deliverables: [
      { title: 'ERP & Inventory Systems', detail: 'Batch tracking, purchase orders, stock ledgers, and multi-branch control.' },
      { title: 'Hospital & Clinical Systems', detail: 'Appointments, billing desks, department coordination, and records.' },
      { title: 'Payroll & HR Workflows', detail: 'Attendance sync, salary cycles, approval chains, and documentation.' },
      { title: 'API & Workflow Automation', detail: 'Connect CRM, marketing attribution, and internal tools reliably.' },
    ],
    process: [
      { step: '01', title: 'Operational Discovery', detail: 'Map current bottlenecks, approvals, and data ownership rules.' },
      { step: '02', title: 'System Architecture', detail: 'Design database schema, security policies, and modular APIs.' },
      { step: '03', title: 'Iterative Engineering', detail: 'Ship testable modules with stakeholder reviews at each milestone.' },
      { step: '04', title: 'Rollout & Support', detail: 'Deploy cleanly with documentation, backups, and training.' },
    ],
    industries: ['Healthcare', 'Retail & Pharmacy', 'Education', 'Real Estate', 'Growing Businesses'],
    tools: ['TypeScript', 'Astro', 'Supabase / PostgreSQL', 'Cloudflare Workers'],
    outcomes: [
      'Centralized operational visibility replacing fragmented spreadsheets.',
      'Fewer manual data-entry mistakes through automated handoffs.',
      'Role-based access controls protecting sensitive business records.',
    ],
    faqs: [
      {
        question: 'Can we start with one module and expand later?',
        answer: 'Yes. Modular architecture lets you launch the highest-priority workflow first (for example, inventory or lead tracking) and add modules safely over time.',
      },
    ],
    relatedSlugs: ['website-development', 'mobile-app-development', 'search-engine-optimization'],
    defaultFormService: 'Custom Software Development',
  },
];

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  return SERVICE_PAGES.find((s) => s.slug === slug);
}

export const PERFORMANCE_SERVICES = SERVICE_PAGES.filter((s) => s.category === 'Performance Marketing');
export const DEVELOPMENT_SERVICES = SERVICE_PAGES.filter((s) => s.category === 'Development');
