export interface ServiceDetail {
  slug: string;
  index: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  subtags: string[];
  problem: string;
  deliverables: string[];
  stack: string[];
  approach: { step: string; detail: string }[];
  relatedCaseStudySlug: string;
  relatedCaseStudyName: string;
  faq: { q: string; a: string }[];
  contactChip: string;
}

export interface CaseStudyDetail {
  slug: string;
  index: string;
  name: string;
  label: string;
  category: string;
  timeline: string;
  overview: string;
  challenge: string;
  strategy: string;
  execution: string[];
  stack: string[];
  beforeAfter: { metric: string; before: string; after: string }[];
  contactChip: string;
}

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    slug: 'web-development',
    index: '01',
    title: 'Web & App Development',
    seoTitle: 'Web & App Development Agency | MOZRELLA®',
    seoDescription:
      'Custom websites, React & Next.js web applications, mobile apps, and scalable SaaS platforms engineered for speed and conversion.',
    headline: 'Websites and apps engineered for speed, clarity, and scale.',
    subtags: ['Custom Websites', 'React & Next.js Apps', 'SaaS Platforms'],
    problem:
      'Slow templates, bloated page builders, and disconnected backends cost you conversions before a visitor even reads your offer.',
    deliverables: [
      'Custom React, Next.js & TypeScript web platforms',
      'Mobile-responsive web apps & SaaS dashboards',
      'Clean REST / GraphQL APIs & database architecture',
      'Core Web Vitals optimization & technical SEO foundation',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Vercel / AWS'],
    approach: [
      { step: '01 · Architecture', detail: 'Map user journeys, data models, and performance budgets.' },
      { step: '02 · Build', detail: 'Ship modular, accessible components with compositor-locked 60fps UI.' },
      { step: '03 · Launch & QA', detail: 'Verify Lighthouse speed, SEO metadata, and analytics events.' },
    ],
    relatedCaseStudySlug: 'nexis-health',
    relatedCaseStudyName: 'Nexis Health',
    faq: [
      {
        q: 'How long does a custom website or web app take?',
        a: 'High-converting marketing websites ship in 7–14 days. Full-stack web apps and SaaS MVPs typically launch in 3–6 weeks.',
      },
      {
        q: 'Do we get full ownership of the codebase?',
        a: 'Yes. Everything is built in clean TypeScript/React with full GitHub repository ownership handed over to you.',
      },
    ],
    contactChip: 'Web / App Dev',
  },
  {
    slug: 'performance-marketing',
    index: '02',
    title: 'Performance Ads & Media',
    seoTitle: 'Performance Marketing & Paid Ads Agency | MOZRELLA®',
    seoDescription:
      'Data-backed Meta, Google, YouTube, and LinkedIn ad campaigns built to lower CAC and scale profitable ROAS.',
    headline: 'Turn advertising spend into predictable, measurable acquisition.',
    subtags: ['Meta & Instagram Ads', 'Google Search & YouTube', 'Server-Side Tracking'],
    problem:
      'Boosting posts or running unsegmented ad sets burns budget fast without proper creative testing, attribution, or landing page alignment.',
    deliverables: [
      'Full-funnel Meta, Google, YouTube & LinkedIn campaign architecture',
      'High-converting static & video ad creative testing sprints',
      'Conversion API (CAPI) & GA4 server-side event tracking',
      'Weekly ROAS, CAC & creative fatigue reporting',
    ],
    stack: ['Meta Ads Manager', 'Google Ads', 'GTM + GA4', 'Meta CAPI', 'Looker Studio'],
    approach: [
      { step: '01 · Audit & Tracking', detail: 'Fix pixel/CAPI attribution so every rupee or dollar is tracked.' },
      { step: '02 · Creative Sprints', detail: 'Launch 5–10 hook variations to find winning angles fast.' },
      { step: '03 · Scale Winners', detail: 'Cut underperformers ruthlessly and scale profitable ad sets.' },
    ],
    relatedCaseStudySlug: 'pulse-ai-ops',
    relatedCaseStudyName: 'Pulse AI Ops',
    faq: [
      {
        q: 'Do you manage both ad creatives and media buying?',
        a: 'Yes—our team handles ad copy, visual/video creative direction, campaign setup, and daily optimization.',
      },
      {
        q: 'What ad platforms do you specialize in?',
        a: 'Meta (Instagram & Facebook), Google Search/Shopping/YouTube, and LinkedIn for B2B.',
      },
    ],
    contactChip: 'Performance Ads',
  },
  {
    slug: 'ui-ux-branding',
    index: '03',
    title: 'UI/UX & Brand Systems',
    seoTitle: 'UI/UX Design & Brand Identity Agency | MOZRELLA®',
    seoDescription:
      'Conversion-first product interfaces, scalable design systems, and memorable brand identities built to win trust.',
    headline: 'Interfaces and brand systems that earn trust in three seconds.',
    subtags: ['Product UI/UX', 'Design Systems', 'Brand Identity'],
    problem:
      'Generic templates make your startup look interchangeable with every competitor—forcing you to compete on price instead of authority.',
    deliverables: [
      'Complete brand identity, typography & color systems',
      'High-converting SaaS, web & mobile UI/UX in Figma',
      'Reusable component libraries & interactive prototypes',
      'Motion direction & launch visual assets',
    ],
    stack: ['Figma', 'Design Tokens', 'Motion / Framer', 'Storybook'],
    approach: [
      { step: '01 · Positioning', detail: 'Define the visual voice that separates you from category clones.' },
      { step: '02 · Systematize', detail: 'Build consistent grids, typography, and reusable UI components.' },
      { step: '03 · Handoff', detail: 'Ship developer-ready specs or build directly into production.' },
    ],
    relatedCaseStudySlug: 'nexis-health',
    relatedCaseStudyName: 'Nexis Health',
    faq: [
      {
        q: 'Can you redesign an existing product without breaking workflows?',
        a: 'Yes—we audit user drop-offs first and roll out modular UI upgrades that lift conversion without confusing existing users.',
      },
    ],
    contactChip: 'UI/UX & Brand',
  },
  {
    slug: 'seo',
    index: '04',
    title: 'SEO & Content Funnels',
    seoTitle: 'Technical SEO & Organic Growth Agency | MOZRELLA®',
    seoDescription:
      'Technical SEO, structured data, programmatic landing pages, and organic acquisition funnels that compound over time.',
    headline: 'Capture high-intent search demand without paying for every click.',
    subtags: ['Technical SEO', 'Schema & Architecture', 'Programmatic Pages'],
    problem:
      'Relying 100% on paid ads means your leads stop the second you pause spend. Most sites fail to rank because of weak site architecture and thin pages.',
    deliverables: [
      'Full technical SEO audit, Core Web Vitals & crawlability fixes',
      'JSON-LD structured data, sitemaps & canonical architecture',
      'High-intent service & comparison landing pages',
      'Search Console tracking & monthly ranking sprints',
    ],
    stack: ['Google Search Console', 'Schema.org JSON-LD', 'Screaming Frog', 'Ahrefs / Semrush'],
    approach: [
      { step: '01 · Technical Base', detail: 'Eliminate indexation, speed, and metadata bottlenecks.' },
      { step: '02 · Intent Mapping', detail: 'Target commercial keywords buyers actually search.' },
      { step: '03 · Authority', detail: 'Build internal linking and conversion-ready landing pages.' },
    ],
    relatedCaseStudySlug: 'velora-commerce',
    relatedCaseStudyName: 'Velora Commerce',
    faq: [
      {
        q: 'How soon do SEO improvements show results?',
        a: 'Technical fixes and indexing improvements appear in 2–4 weeks; competitive commercial rankings typically compound over 60–120 days.',
      },
    ],
    contactChip: 'SEO',
  },
  {
    slug: 'ai-automation',
    index: '05',
    title: 'AI Agents & Automation',
    seoTitle: 'AI Automation & Custom Agents Agency | MOZRELLA®',
    seoDescription:
      'Custom AI agents, WhatsApp/Instagram/web lead qualification, CRM pipelines, and internal workflow automation.',
    headline: 'Automate repetitive operations with reliable AI workflows.',
    subtags: ['Custom AI Agents', 'Lead Qualification', 'CRM Pipelines'],
    problem:
      'Slow manual follow-ups lose warm leads in minutes, while teams waste hours copy-pasting data between forms, sheets, and CRMs.',
    deliverables: [
      '24/7 AI lead-qualification & customer support agents',
      'Automated CRM syncing, email/WhatsApp follow-ups & routing',
      'Custom internal dashboards & AI-powered operations tools',
      'Human-in-the-loop guardrails & reliable error handling',
    ],
    stack: ['OpenAI / Gemini APIs', 'n8n / Make', 'TypeScript', 'Webhooks & CRMs'],
    approach: [
      { step: '01 · Workflow Audit', detail: 'Identify repetitive manual tasks costing your team hours weekly.' },
      { step: '02 · Build & Guardrails', detail: 'Deploy tested AI agents with clean fallbacks and logging.' },
      { step: '03 · Monitor', detail: 'Track response accuracy, speed, and hours saved.' },
    ],
    relatedCaseStudySlug: 'pulse-ai-ops',
    relatedCaseStudyName: 'Pulse AI Ops',
    faq: [
      {
        q: 'Can AI automation connect to our existing CRM or WhatsApp?',
        a: 'Yes—we integrate directly with HubSpot, Zoho, Notion, Slack, Google Sheets, and messaging APIs.',
      },
    ],
    contactChip: 'AI Automation',
  },
  {
    slug: 'ecommerce',
    index: '06',
    title: 'E-Commerce & CRO',
    seoTitle: 'E-Commerce Development & CRO Agency | MOZRELLA®',
    seoDescription:
      'High-speed Shopify Plus & headless storefronts, checkout optimization, and retention flows built to maximize AOV and conversion.',
    headline: 'Storefronts built to convert traffic and increase order value.',
    subtags: ['Shopify & Headless', 'Checkout CRO', 'Retention Flows'],
    problem:
      'Most e-commerce brands pour money into ads only to lose 70%+ of shoppers on slow product pages and clunky checkouts.',
    deliverables: [
      'Custom Shopify Plus & headless React storefronts',
      'Product page & cart-drawer conversion optimization (CRO)',
      'Sub-2-second mobile load speed & image optimization',
      'Automated abandoned-cart & post-purchase retention flows',
    ],
    stack: ['Shopify Plus', 'Hydrogen / Next.js', 'Klaviyo', 'GA4 E-Commerce'],
    approach: [
      { step: '01 · Funnel Leak Audit', detail: 'Find exactly where shoppers drop off between ad click and checkout.' },
      { step: '02 · Rebuild & Speed', detail: 'Optimize PDP hierarchy, trust signals, and mobile cart UX.' },
      { step: '03 · Test & Scale', detail: 'Run A/B tests on offers, bundles, and checkout flows.' },
    ],
    relatedCaseStudySlug: 'velora-commerce',
    relatedCaseStudyName: 'Velora Commerce',
    faq: [
      {
        q: 'Do you work with existing Shopify stores or build from scratch?',
        a: 'Both—we optimize existing Shopify themes for speed/CRO or build custom headless storefronts from zero.',
      },
    ],
    contactChip: 'E-Commerce',
  },
];

export const CASE_STUDY_DETAILS: CaseStudyDetail[] = [
  {
    slug: 'velora-commerce',
    index: '01',
    name: 'Velora Commerce',
    label: 'Concept Architecture · E-Commerce & CRO',
    category: 'E-Commerce & CRO',
    timeline: '6 Weeks',
    overview:
      'A high-speed D2C storefront architecture designed to eliminate mobile checkout friction and maximize paid social ROAS.',
    challenge:
      'Typical D2C storefronts suffer from heavy third-party scripts, 4.5s+ mobile load times, and sub-1% conversion rates on cold Meta traffic.',
    strategy:
      'Pair a lightweight headless React storefront with an instant slide-out cart drawer, upfront shipping clarity, and creative-matched landing pages.',
    execution: [
      'Rebuilt product detail pages with instant variant switching and clear social proof.',
      'Engineered a sub-1.5s mobile-first asset pipeline.',
      'Aligned Meta ad hooks directly with above-the-fold hero messaging.',
    ],
    stack: ['Next.js', 'Shopify Storefront API', 'Meta CAPI', 'GA4'],
    beforeAfter: [
      { metric: 'Landing Conversion Rate', before: '0.9%', after: '3.4% (+277%)' },
      { metric: 'Mobile Load Time', before: '4.5s', after: '1.4s' },
      { metric: 'Checkout Drop-off', before: '72%', after: '44%' },
    ],
    contactChip: 'E-Commerce',
  },
  {
    slug: 'nexis-health',
    index: '02',
    name: 'Nexis Health',
    label: 'Concept Architecture · Web App & UI/UX',
    category: 'Web App & UI/UX',
    timeline: '8 Weeks',
    overview:
      'A conversion-focused digital healthcare web platform and onboarding flow engineered for clarity, trust, and organic search visibility.',
    challenge:
      'Complex healthcare onboarding forms and dated UI often cause over 65% of prospective patients to abandon before booking.',
    strategy:
      'Simplify intake into a 3-step progressive flow, establish an authoritative editorial design system, and structure pages for technical SEO.',
    execution: [
      'Designed a clean 4-column editorial UI system with accessible contrast and clear hierarchy.',
      'Built a fast React booking flow with inline validation.',
      'Implemented semantic HTML, schema markup, and optimized core web vitals.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Schema.org'],
    beforeAfter: [
      { metric: 'Global Page Load', before: '4.5s', after: '1.4s' },
      { metric: 'Organic Search Traffic', before: 'Baseline', after: '+62%' },
      { metric: 'Signup Completion', before: '34%', after: '68%' },
    ],
    contactChip: 'Web / App Dev',
  },
  {
    slug: 'pulse-ai-ops',
    index: '03',
    name: 'Pulse AI Ops',
    label: 'Concept Architecture · AI Agents & Paid Media',
    category: 'AI Agents & Growth',
    timeline: '4 Weeks',
    overview:
      'An integrated paid acquisition and automated AI lead-qualification system for B2B service teams.',
    challenge:
      'Paid leads from Meta and Google often go cold when sales teams take hours to respond manually.',
    strategy:
      'Connect high-intent paid search & social campaigns directly to an instant AI qualification workflow that routes booked calls into the CRM.',
    execution: [
      'Built multi-angle Google & Meta ad campaigns with server-side conversion tracking.',
      'Deployed an automated AI intake assistant for instant lead qualification.',
      'Synced qualified leads with budget/timeline tags straight to Slack & CRM.',
    ],
    stack: ['Meta & Google Ads', 'OpenAI / Gemini', 'TypeScript', 'Webhook CRM'],
    beforeAfter: [
      { metric: 'Paid Media ROAS', before: '1.6x', after: '3.8x' },
      { metric: 'Lead Response Time', before: '4+ hours', after: '< 30 seconds' },
      { metric: 'Qualified Call Rate', before: '18%', after: '41%' },
    ],
    contactChip: 'AI Automation',
  },
];
