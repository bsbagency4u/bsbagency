export interface ProductItem {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  tone: 'primary' | 'secondary';
  href: string;
}

export interface CaseStudyItem {
  id: string;
  category: string;
  statusLabel: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tone: 'primary' | 'secondary';
}

export const SITE = {
  brandName: 'BSB Agency',
  positioning: 'Technology. Marketing. Growth.',
  tagline: 'We Build. We Market. We Scale.',
  description:
    'Helping ambitious businesses accelerate growth through performance-driven marketing, intelligent software and scalable digital solutions.',
  emailPlaceholder: 'contact@bsbagency.placeholder',
  locationNote: 'India • Global Delivery',
  copyright: '© 2026 BSB Agency. All rights reserved.',
} as const;

export const PRODUCT_ECOSYSTEM: ProductItem[] = [
  {
    id: 'pharmacy-inventory',
    name: 'Pharmacy & Inventory Management',
    category: 'Retail & Healthcare',
    description:
      'Structured software placeholder for pharmacy stock control, batch tracking, and billing workflows.',
    icon: 'medication',
    tone: 'primary',
    href: '/#contact',
  },
  {
    id: 'hospital-management',
    name: 'Hospital Management',
    category: 'Healthcare Systems',
    description:
      'Modular hospital administration placeholder covering appointments, department coordination, and records.',
    icon: 'medical_services',
    tone: 'primary',
    href: '/#contact',
  },
  {
    id: 'payroll-management',
    name: 'Payroll Management',
    category: 'HR & Workforce',
    description:
      'Workforce compensation placeholder designed for salary cycles, attendance sync, and team records.',
    icon: 'payments',
    tone: 'secondary',
    href: '/#contact',
  },
  {
    id: 'business-management',
    name: 'Business Management',
    category: 'Operations & ERP',
    description:
      'Centralized operations placeholder uniting client pipelines, task assignments, and team reporting.',
    icon: 'hub',
    tone: 'primary',
    href: '/#contact',
  },
  {
    id: 'finance-applications',
    name: 'Finance Applications',
    category: 'Finance & Billing',
    description:
      'Financial workflow placeholder built for invoicing, expense tracking, and structured reconciliations.',
    icon: 'account_balance',
    tone: 'primary',
    href: '/#contact',
  },
  {
    id: 'productivity-applications',
    name: 'Productivity Applications',
    category: 'Team Productivity',
    description:
      'Workspace utility placeholder engineered to streamline daily approvals, documentation, and internal handoffs.',
    icon: 'bolt',
    tone: 'secondary',
    href: '/#contact',
  },
];

export const PERFORMANCE_CAPABILITIES = [
  { icon: 'ads_click', label: 'Google Ads Management', tone: 'primary' as const },
  { icon: 'campaign', label: 'Meta Ads Management', tone: 'secondary' as const },
  { icon: 'strategy', label: 'Paid Campaign Strategy', tone: 'primary' as const },
  { icon: 'person_add', label: 'Lead Generation', tone: 'secondary' as const },
  { icon: 'web', label: 'Landing Page Optimization', tone: 'primary' as const },
  { icon: 'track_changes', label: 'Conversion Tracking', tone: 'secondary' as const },
  { icon: 'autorenew', label: 'Remarketing', tone: 'primary' as const },
  { icon: 'analytics', label: 'Performance Reporting', tone: 'secondary' as const },
];

export const SOFTWARE_CAPABILITIES = [
  { icon: 'terminal', label: 'Custom Business Software' },
  { icon: 'inventory', label: 'ERP & Inventory Management' },
  { icon: 'local_hospital', label: 'Hospital Management Systems' },
  { icon: 'badge', label: 'Payroll & HR Software' },
  { icon: 'apps', label: 'Business Applications' },
  { icon: 'cloud_done', label: 'SaaS Product Development' },
];

export const INDUSTRIES = [
  {
    icon: 'health_and_safety',
    title: 'Healthcare',
    description: 'Patient acquisition systems and custom clinical management platforms.',
  },
  {
    icon: 'school',
    title: 'Education',
    description: 'Enrollment marketing funnels and digital learning portals.',
  },
  {
    icon: 'storefront',
    title: 'Retail & Pharmacy',
    description: 'Omnichannel commerce campaigns and multi-branch inventory systems.',
  },
  {
    icon: 'apartment',
    title: 'Real Estate',
    description: 'High-intent lead generation and automated CRM property workflows.',
  },
  {
    icon: 'work',
    title: 'Professional Services',
    description: 'Conversion-focused web platforms and client onboarding automation.',
  },
  {
    icon: 'rocket_launch',
    title: 'Growing Businesses',
    description: 'Integrated growth marketing and scalable SaaS infrastructure.',
  },
];

export const APPROACH_STEPS = [
  {
    step: 1,
    title: 'Discover',
    description: 'Audit workflows, audience intent, and growth bottlenecks.',
    tone: 'primary' as const,
  },
  {
    step: 2,
    title: 'Strategize',
    description: 'Define channel architecture, software scope, and KPIs.',
    tone: 'primary' as const,
  },
  {
    step: 3,
    title: 'Design',
    description: 'Craft conversion-first interfaces and intuitive product UX.',
    tone: 'primary' as const,
  },
  {
    step: 4,
    title: 'Develop',
    description: 'Engineer resilient web, mobile, and campaign infrastructure.',
    tone: 'primary' as const,
  },
  {
    step: 5,
    title: 'Launch',
    description: 'Deploy with clean telemetry, QA, and conversion tracking.',
    tone: 'primary' as const,
  },
  {
    step: 6,
    title: 'Optimize',
    description: 'Iterate continuously on acquisition, retention, and speed.',
    tone: 'secondary' as const,
  },
];

export const WHY_BSB_ITEMS = [
  {
    icon: 'target',
    title: 'Performance-focused approach',
    description:
      'Every campaign and landing experience is structured around qualified pipeline and measurable conversion.',
  },
  {
    icon: 'build',
    title: 'Custom technology solutions',
    description:
      'Software engineered around your exact operational rules rather than forcing rigid off-the-shelf templates.',
  },
  {
    icon: 'lightbulb',
    title: 'Business-centric thinking',
    description:
      'Decisions anchored in unit economics, operational efficiency, and customer clarity.',
  },
  {
    icon: 'sync_alt',
    title: 'Integrated marketing and development',
    description:
      'One unified team connecting paid acquisition, web engineering, and CRM attribution.',
  },
  {
    icon: 'layers',
    title: 'Scalable digital products',
    description:
      'Modular SaaS architecture built to support growing teams, branches, and transaction volume.',
  },
  {
    icon: 'handshake',
    title: 'Long-term partnership',
    description:
      'Transparent collaboration from initial roadmap through ongoing optimization and scale.',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'performance-marketing',
    category: 'Performance Marketing',
    statusLabel: 'Demo Placeholder',
    title: 'Full-Funnel Acquisition & Conversion System',
    description:
      'Structured paid search, social remarketing, and dedicated landing page testing framework for multi-region lead capture.',
    image: '/images/case-study-marketing.png',
    imageAlt: 'Abstract 3D visualization of performance marketing growth waves',
    tone: 'primary',
  },
  {
    id: 'custom-software',
    category: 'Custom Software',
    statusLabel: 'Demo Placeholder',
    title: 'Unified ERP & Operations Workflow Platform',
    description:
      'Custom-engineered inventory, role-based approvals, and automated reporting connecting distributed operational teams.',
    image: '/images/case-study-software.png',
    imageAlt: 'Modular 3D architectural software workflow blocks',
    tone: 'secondary',
  },
  {
    id: 'website-development',
    category: 'Website Development',
    statusLabel: 'Demo Placeholder',
    title: 'High-Speed Enterprise Web & Product Hub',
    description:
      'Responsive, SEO-ready web architecture designed for clarity, fast page loads, and seamless CRM inquiry routing.',
    image: '/images/case-study-web.png',
    imageAlt: 'Sleek layered translucent web platform planes',
    tone: 'primary',
  },
];
