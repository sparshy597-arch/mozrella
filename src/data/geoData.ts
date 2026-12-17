export interface GeoFaq {
  q: string;
  a: string;
}

export interface GeoLandingDetail {
  path: string;
  kind: 'region' | 'city';
  hreflang?: 'en-IN' | 'en-US' | 'en-GB' | 'en-AE';
  eyebrow: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  intro: string;
  marketContext: string;
  currencyNote: string;
  areasCovered: string[];
  deliverables: string[];
  industries: string[];
  faqs: GeoFaq[];
  contactChip: string;
  areaServedNames: string[];
}

export const GEO_PAGES: GeoLandingDetail[] = [
  {
    path: 'in/web-development',
    kind: 'region',
    hreflang: 'en-IN',
    eyebrow: 'INDIA · INR PRICING · EN-IN',
    title: 'Web Development Agency in India',
    seoTitle: 'Web Development Agency in India (INR) | MOZRELLA®',
    seoDescription:
      'Custom websites, React & Next.js apps, technical SEO, and AI automation for Indian startups and businesses with transparent INR pricing.',
    headline: 'High-converting websites & growth systems built for Indian businesses.',
    intro:
      'MOZRELLA® partners with founders, D2C brands, clinics, and B2B teams across India to ship fast, custom-engineered websites, mobile-first storefronts, and acquisition funnels priced transparently in INR.',
    marketContext:
      'Indian buyers browse primarily on mobile over 4G/5G and compare options on WhatsApp and Google Search. We engineer sub-2s mobile load times, direct WhatsApp & CRM lead routing, and technical SEO built to rank across Indian cities.',
    currencyNote: 'Transparent INR pricing with milestone billing, UPI/NEFT, and GST-ready invoicing.',
    areasCovered: ['Lucknow', 'Delhi NCR', 'Mumbai', 'Bengaluru', 'Pan-India Remote'],
    deliverables: [
      'Custom React / Next.js or Shopify storefront tailored to mobile-first Indian traffic',
      'Technical SEO, prerendered HTML routes, JSON-LD schema & Google Search Console setup',
      'Direct WhatsApp Business (+91) & email lead capture with spam protection',
      'Meta & Google Ads conversion tracking (Pixel + CAPI + GA4)',
    ],
    industries: ['D2C & E-Commerce', 'Healthcare & Clinics', 'Real Estate', 'SaaS & B2B', 'Education & Coaching'],
    faqs: [
      {
        q: 'How much does a business website cost in India with MOZRELLA®?',
        a: 'Starter landing pages and growth sites begin at realistic Indian market rates in INR, with milestone-based billing and transparent domain/hosting breakdowns.',
      },
      {
        q: 'Do you support WhatsApp lead automation and UPI/Razorpay integrations?',
        a: 'Yes. Every Indian build can include Razorpay/Cashfree checkout, GST invoicing workflows, and instant WhatsApp lead routing.',
      },
    ],
    contactChip: 'Web & App Dev',
    areaServedNames: ['India', 'Lucknow', 'Delhi', 'Mumbai', 'Bengaluru'],
  },
  {
    path: 'us/web-development',
    kind: 'region',
    hreflang: 'en-US',
    eyebrow: 'UNITED STATES · USD PRICING · EN-US',
    title: 'Web Development Partner for US Businesses',
    seoTitle: 'Web Development Agency for US Startups (USD) | MOZRELLA®',
    seoDescription:
      'Senior React, Next.js, UI/UX, technical SEO, and AI automation for US startups and SMBs—shipped fast with USD pricing and EST/PST overlap.',
    headline: 'Senior web engineering & conversion growth for US teams—without agency bloat.',
    intro:
      'MOZRELLA® helps US startups, SaaS companies, and e-commerce brands launch high-speed marketing sites, web apps, and paid acquisition systems with clear USD pricing and dedicated EST/PST collaboration windows.',
    marketContext:
      'US markets punish slow, template-looking websites. We ship bespoke editorial UI, Core Web Vitals optimization, Stripe/CRM integrations, and structured SEO/GEO architecture built to convert high-CAC traffic.',
    currencyNote: 'Fixed-scope USD milestone pricing with Stripe/ACH/wire support and weekly sprint demos.',
    areasCovered: ['New York (EST)', 'San Francisco (PST)', 'Austin (CST)', 'Remote Nationwide'],
    deliverables: [
      'Custom React / Next.js / TypeScript web apps & high-converting landing systems',
      'Core Web Vitals optimization targeting LCP <= 2.5s and CLS = 0',
      'HubSpot / Salesforce / Stripe & AI lead-qualification pipelines',
      'Full technical SEO, JSON-LD structured data, and AI-search (GEO) readiness',
    ],
    industries: ['B2B SaaS', 'Consumer D2C', 'Fintech & Ops', 'Healthcare Tech', 'Professional Services'],
    faqs: [
      {
        q: 'How do time zones and communication work for US clients?',
        a: 'We maintain dedicated EST/PST overlap windows for sprint standups, async Loom reviews, and direct Slack/WhatsApp/email access.',
      },
      {
        q: 'Do US clients retain 100% of source code and IP?',
        a: 'Yes. Upon milestone completion, all GitHub repositories, design files, and production assets belong 100% to your company.',
      },
    ],
    contactChip: 'Web & App Dev',
    areaServedNames: ['United States'],
  },
  {
    path: 'uk/web-development',
    kind: 'region',
    hreflang: 'en-GB',
    eyebrow: 'UNITED KINGDOM · GBP PRICING · EN-GB',
    title: 'Web Development Studio for UK Businesses',
    seoTitle: 'Web Development Agency for UK Brands (GBP) | MOZRELLA®',
    seoDescription:
      'Bespoke websites, headless e-commerce, UI/UX, and technical SEO for UK companies with transparent GBP pricing and GMT overlap.',
    headline: 'Editorial design & fast web engineering tailored for UK brands.',
    intro:
      'MOZRELLA® works with UK agencies, B2B consultancies, and retail brands to build fast, privacy-conscious websites, Shopify storefronts, and organic growth engines priced in GBP.',
    marketContext:
      'From London B2B firms to UK-wide e-commerce brands, we combine sharp editorial typography, GDPR-aware analytics, and clean TypeScript engineering that lifts conversion without agency retainers.',
    currencyNote: 'Clear GBP milestone billing with UK business-hours overlap.',
    areasCovered: ['London', 'Manchester', 'Birmingham', 'Remote UK-Wide'],
    deliverables: [
      'Custom React / Next.js & Shopify Plus storefronts engineered for speed',
      'UK-focused technical SEO, hreflang setup, and structured schema markup',
      'Privacy-conscious analytics and conversion tracking',
      'Ongoing CRO, performance ads, and AI lead automation',
    ],
    industries: ['B2B Consultancies', 'E-Commerce & Retail', 'SaaS', 'Property & Finance'],
    faqs: [
      {
        q: 'Can you collaborate during UK GMT/BST business hours?',
        a: 'Yes. India-to-UK time difference gives near-full-day GMT overlap for live calls, reviews, and rapid iteration.',
      },
      {
        q: 'Are your builds GDPR-conscious?',
        a: 'Yes. We minimize third-party tracking bloat, avoid invasive scripts, and ship clear privacy and cookie controls.',
      },
    ],
    contactChip: 'Web & App Dev',
    areaServedNames: ['United Kingdom'],
  },
  {
    path: 'ae/web-development',
    kind: 'region',
    hreflang: 'en-AE',
    eyebrow: 'UAE · AED PRICING · EN-AE',
    title: 'Web Development Agency for UAE Businesses',
    seoTitle: 'Web Development Agency for Dubai & UAE (AED) | MOZRELLA®',
    seoDescription:
      'Luxury-grade websites, real estate & hospitality platforms, e-commerce, and paid growth for UAE businesses with AED pricing.',
    headline: 'Premium web platforms & lead engines for Dubai and UAE brands.',
    intro:
      'MOZRELLA® partners with UAE real estate, hospitality, clinic, and luxury commerce brands to deliver fast, high-trust digital experiences and performance lead pipelines priced in AED.',
    marketContext:
      'UAE buyers expect polished mobile experiences, instant WhatsApp engagement, and fast international hosting. We deliver custom UI/UX, Meta/Google lead funnels, and AI qualification built for high-value inquiries.',
    currencyNote: 'Transparent AED pricing with direct GST/Gulf time-zone alignment.',
    areasCovered: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Remote UAE-Wide'],
    deliverables: [
      'High-craft editorial websites & mobile-first lead portals',
      'Instant WhatsApp & CRM lead capture with AI qualification',
      'Meta & Google Ads setup for real estate, clinics, and luxury retail',
      'Technical SEO & Schema markup for UAE commercial search intent',
    ],
    industries: ['Real Estate & Brokerage', 'Aesthetic Clinics', 'Hospitality & Dining', 'Luxury E-Commerce'],
    faqs: [
      {
        q: 'Do you work with UAE business hours?',
        a: 'Yes. Our team operates with full Gulf Standard Time overlap for quick WhatsApp, email, and video reviews.',
      },
      {
        q: 'Can you integrate instant WhatsApp lead routing?',
        a: 'Yes. Every UAE landing page can route qualified inquiries directly to your sales team on WhatsApp and CRM.',
      },
    ],
    contactChip: 'Web & App Dev',
    areaServedNames: ['United Arab Emirates', 'Dubai', 'Abu Dhabi'],
  },
  {
    path: 'in/locations/lucknow',
    kind: 'city',
    eyebrow: 'INDIA · PRIMARY CITY MARKET',
    title: 'Web Development Company in Lucknow',
    seoTitle: 'Web Development Company in Lucknow | MOZRELLA®',
    seoDescription:
      'Custom website development, e-commerce, Google SEO, and Meta/Google Ads for businesses in Lucknow—serving Gomti Nagar, Hazratganj, Indira Nagar & Aliganj.',
    headline: 'Custom websites & Google growth for Lucknow businesses.',
    intro:
      'MOZRELLA® helps ambitious businesses across Lucknow—from Gomti Nagar and Hazratganj to Indira Nagar and Aliganj—replace slow template sites with custom-coded web platforms that generate real calls, WhatsApp leads, and Google rankings.',
    marketContext:
      'Local competition in Lucknow across healthcare, coaching, real estate, restaurants, and D2C retail is moving online fast. We pair clean engineering with local SEO and high-intent paid ads so customers find you first.',
    currencyNote: 'Built for Lucknow startups and local brands with realistic INR packages.',
    areasCovered: ['Gomti Nagar', 'Hazratganj', 'Indira Nagar', 'Aliganj', 'Mahanagar'],
    deliverables: [
      'Custom mobile-first business website or e-commerce store in INR',
      'Local SEO setup (schema, Google Search Console, Google Business Profile alignment)',
      'Direct WhatsApp (+91) enquiry buttons & spam-protected contact forms',
      'Meta & Google Ads targeting Lucknow & Uttar Pradesh buyers',
    ],
    industries: ['Clinics & Hospitals', 'Coaching & Institutes', 'Restaurants & Cafes', 'Real Estate', 'Local D2C'],
    faqs: [
      {
        q: 'Can we meet or collaborate easily if our business is in Lucknow?',
        a: 'Yes. We work directly with Lucknow founders via WhatsApp (+91 9696101009), video calls, and local project coordination.',
      },
      {
        q: 'Do you also help Lucknow businesses appear on Google Maps and "near me" searches?',
        a: 'Yes. Along with your website SEO, we align your Google Business Profile, local schema, and service keywords.',
      },
    ],
    contactChip: 'Web & App Dev',
    areaServedNames: ['Lucknow', 'Uttar Pradesh', 'India'],
  },
  {
    path: 'in/locations/delhi',
    kind: 'city',
    eyebrow: 'INDIA · DELHI NCR MARKET',
    title: 'Web Development Agency for Delhi NCR',
    seoTitle: 'Web Development Agency in Delhi NCR, Gurugram & Noida | MOZRELLA®',
    seoDescription:
      'Custom React/Next.js websites, SaaS platforms, SEO, and performance marketing for startups and enterprises in Delhi, Gurugram, and Noida.',
    headline: 'High-velocity web engineering & growth for Delhi NCR teams.',
    intro:
      'Serving founders and marketing teams across South Delhi, Connaught Place, Gurugram, and Noida, MOZRELLA® builds fast custom websites, B2B SaaS interfaces, and performance marketing engines designed for competitive NCR markets.',
    marketContext:
      'In Delhi NCR, buyers compare multiple agencies and SaaS vendors in seconds. Sub-second page speed, sharp positioning, and strong technical SEO separate market leaders from generic WordPress sites.',
    currencyNote: 'INR milestone pricing with GST invoicing for NCR startups and enterprises.',
    areasCovered: ['New Delhi', 'Gurugram', 'Noida', 'South Delhi', 'Connaught Place'],
    deliverables: [
      'Bespoke React / Next.js websites & B2B SaaS web applications',
      'Technical SEO & high-intent commercial landing pages',
      'Performance marketing on Google Search, LinkedIn, and Meta',
      'AI lead qualification agents integrated with your CRM',
    ],
    industries: ['B2B SaaS', 'D2C Brands', 'Real Estate & PropTech', 'Consulting & Legal', 'Fintech'],
    faqs: [
      {
        q: 'Do you work with startups in Gurugram and Noida?',
        a: 'Yes. We collaborate remotely with NCR teams via fast sprint cycles, shared staging links, and direct founder communication.',
      },
    ],
    contactChip: 'Web & App Dev',
    areaServedNames: ['Delhi', 'New Delhi', 'Gurugram', 'Noida', 'India'],
  },
  {
    path: 'in/locations/mumbai',
    kind: 'city',
    eyebrow: 'INDIA · MUMBAI MARKET',
    title: 'Web Development & Brand Agency for Mumbai',
    seoTitle: 'Web Development & UI/UX Agency in Mumbai | MOZRELLA®',
    seoDescription:
      'Editorial web design, Shopify Plus storefronts, UI/UX, and performance ads for D2C brands and businesses in Mumbai, BKC, and Andheri.',
    headline: 'Editorial digital design & e-commerce CRO for Mumbai brands.',
    intro:
      'MOZRELLA® partners with Mumbai consumer brands, studios, and B2B companies across BKC, Lower Parel, Bandra, and Andheri to craft high-converting storefronts, brand websites, and paid media funnels.',
    marketContext:
      'Mumbai D2C and media brands compete on visual authority and ROAS. We combine studio-grade motion and typography with ruthless checkout speed and conversion tracking.',
    currencyNote: 'Transparent INR project & retainer pricing for Mumbai brands.',
    areasCovered: ['BKC', 'Lower Parel', 'Bandra', 'Andheri', 'Navi Mumbai'],
    deliverables: [
      'Headless Shopify & custom D2C storefronts built for mobile conversion',
      'Editorial UI/UX systems and interactive product storytelling',
      'Meta & Google Ads creative testing and ROAS optimization',
      'Technical SEO for competitive consumer & B2B categories',
    ],
    industries: ['D2C Fashion & Beauty', 'Media & Studios', 'Fintech', 'Hospitality', 'B2B Services'],
    faqs: [
      {
        q: 'Can you redesign an existing Shopify or slow brand website?',
        a: 'Yes. We audit speed, mobile UX, and checkout drop-offs, then rebuild for sub-2s load times and higher conversion.',
      },
    ],
    contactChip: 'E-Commerce & CRO',
    areaServedNames: ['Mumbai', 'Maharashtra', 'India'],
  },
  {
    path: 'in/locations/bengaluru',
    kind: 'city',
    eyebrow: 'INDIA · BENGALURU MARKET',
    title: 'Web & SaaS Engineering Partner for Bengaluru',
    seoTitle: 'Web & SaaS Development Agency in Bengaluru | MOZRELLA®',
    seoDescription:
      'Custom React, Next.js, TypeScript web apps, AI agent workflows, and technical SEO for Bengaluru startups in Koramangala, Indiranagar & HSR.',
    headline: 'Product-grade frontend, SEO & AI automation for Bengaluru startups.',
    intro:
      'Built for fast-moving founders in Koramangala, Indiranagar, HSR Layout, and Whitefield, MOZRELLA® ships clean React/TypeScript marketing sites, SaaS frontends, AI lead agents, and organic growth systems.',
    marketContext:
      'Bengaluru startups need a partner who speaks TypeScript, Core Web Vitals, and conversion funnels—not bloated templates. We ship production code fast and wire it directly to analytics and AI automation.',
    currencyNote: 'Startup-friendly INR milestone pricing and rapid sprint delivery.',
    areasCovered: ['Koramangala', 'Indiranagar', 'HSR Layout', 'Whitefield', 'Electronic City'],
    deliverables: [
      'React, Next.js & TypeScript SaaS marketing sites and web apps',
      'Programmatic & technical SEO architecture for organic SaaS growth',
      'Custom AI agents for lead qualification and onboarding automation',
      'Clean GitHub-first workflow and full IP handoff',
    ],
    industries: ['AI & DevTools', 'B2B SaaS', 'Fintech', 'HealthTech', 'Consumer Tech'],
    faqs: [
      {
        q: 'Can you integrate directly with our existing engineering or GitHub workflow?',
        a: 'Yes. We ship clean TypeScript/React PRs, follow strict linting/build checks, and hand over full repository ownership.',
      },
    ],
    contactChip: 'AI Automation',
    areaServedNames: ['Bengaluru', 'Karnataka', 'India'],
  },
];

export const REGIONAL_HREFLANG_MAP = [
  { hreflang: 'en-IN', path: 'in/web-development' },
  { hreflang: 'en-US', path: 'us/web-development' },
  { hreflang: 'en-GB', path: 'uk/web-development' },
  { hreflang: 'en-AE', path: 'ae/web-development' },
  { hreflang: 'x-default', path: 'services/web-development' },
] as const;
