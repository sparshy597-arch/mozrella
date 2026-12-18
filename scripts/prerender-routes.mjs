import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');
const BASE_URL = 'https://mozrella.com';

const HREFLANG_LINKS = [
  { hreflang: 'en-IN', path: 'in/web-development' },
  { hreflang: 'en-US', path: 'us/web-development' },
  { hreflang: 'en-GB', path: 'uk/web-development' },
  { hreflang: 'en-AE', path: 'ae/web-development' },
  { hreflang: 'x-default', path: 'services/web-development' },
];

const ROUTES = [
  {
    path: 'services/web-development',
    title: 'Web & App Development Agency | MOZRELLA®',
    description:
      'Custom websites, React & Next.js web applications, mobile apps, and scalable SaaS platforms engineered for speed and conversion.',
    schemaType: 'Service',
    serviceName: 'Web & App Development',
    h1: 'Custom Web & App Development Engineered for Speed and Conversion',
    includeHreflang: true,
    areaServed: ['India', 'United States', 'United Kingdom', 'United Arab Emirates'],
  },
  {
    path: 'services/performance-marketing',
    title: 'Performance Marketing & Paid Ads Agency | MOZRELLA®',
    description:
      'Data-backed Meta, Google, YouTube, and LinkedIn ad campaigns built to lower CAC and scale profitable ROAS.',
    schemaType: 'Service',
    serviceName: 'Performance Ads & Media',
    h1: 'Performance Marketing & Paid Acquisition Built for Profitable ROAS',
    areaServed: ['India', 'United States', 'United Kingdom', 'United Arab Emirates'],
  },
  {
    path: 'services/ui-ux-branding',
    title: 'UI/UX Design & Brand Identity Agency | MOZRELLA®',
    description:
      'Conversion-first product interfaces, scalable design systems, and memorable brand identities built to win trust.',
    schemaType: 'Service',
    serviceName: 'UI/UX & Brand Systems',
    h1: 'Editorial UI/UX Design & Scalable Brand Systems',
    areaServed: ['India', 'United States', 'United Kingdom', 'United Arab Emirates'],
  },
  {
    path: 'services/seo',
    title: 'Technical SEO & Organic Growth Agency | MOZRELLA®',
    description:
      'Technical SEO, structured data, programmatic landing pages, and organic acquisition funnels that compound over time.',
    schemaType: 'Service',
    serviceName: 'SEO & Content Funnels',
    h1: 'Technical SEO, Structured Data & AI Search Visibility (GEO)',
    areaServed: ['India', 'United States', 'United Kingdom', 'United Arab Emirates'],
  },
  {
    path: 'services/ai-automation',
    title: 'AI Automation & Custom Agents Agency | MOZRELLA®',
    description:
      'Custom AI agents, WhatsApp/Instagram/web lead qualification, CRM pipelines, and internal workflow automation.',
    schemaType: 'Service',
    serviceName: 'AI Agents & Automation',
    h1: 'Custom AI Agents & Lead Qualification Automation',
    areaServed: ['India', 'United States', 'United Kingdom', 'United Arab Emirates'],
  },
  {
    path: 'services/ecommerce',
    title: 'E-Commerce Development & CRO Agency | MOZRELLA®',
    description:
      'High-speed Shopify Plus & headless storefronts, checkout optimization, and retention flows built to maximize AOV and conversion.',
    schemaType: 'Service',
    serviceName: 'E-Commerce & CRO',
    h1: 'High-Speed E-Commerce Storefronts & Checkout CRO',
    areaServed: ['India', 'United States', 'United Kingdom', 'United Arab Emirates'],
  },
  {
    path: 'in/web-development',
    title: 'Web Development Agency in India (INR) | MOZRELLA®',
    description:
      'Custom websites, React & Next.js apps, technical SEO, and AI automation for Indian startups and businesses with transparent INR pricing.',
    schemaType: 'Service',
    serviceName: 'Web Development Agency in India',
    h1: 'High-Converting Websites & Growth Systems Built for Indian Businesses',
    includeHreflang: true,
    areaServed: ['India', 'Lucknow', 'Delhi', 'Mumbai', 'Bengaluru'],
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
  },
  {
    path: 'us/web-development',
    title: 'Web Development Agency for US Startups (USD) | MOZRELLA®',
    description:
      'Senior React, Next.js, UI/UX, technical SEO, and AI automation for US startups and SMBs—shipped fast with USD pricing and EST/PST overlap.',
    schemaType: 'Service',
    serviceName: 'Web Development Partner for US Businesses',
    h1: 'Senior Web Engineering & Conversion Growth for US Teams',
    includeHreflang: true,
    areaServed: ['United States'],
    faqs: [
      {
        q: 'How do time zones and communication work for US clients?',
        a: 'We maintain dedicated EST/PST overlap windows for sprint standups, async Loom reviews, and direct Slack/WhatsApp/email access.',
      },
    ],
  },
  {
    path: 'uk/web-development',
    title: 'Web Development Agency for UK Brands (GBP) | MOZRELLA®',
    description:
      'Bespoke websites, headless e-commerce, UI/UX, and technical SEO for UK companies with transparent GBP pricing and GMT overlap.',
    schemaType: 'Service',
    serviceName: 'Web Development Studio for UK Businesses',
    h1: 'Editorial Design & Fast Web Engineering Tailored for UK Brands',
    includeHreflang: true,
    areaServed: ['United Kingdom'],
  },
  {
    path: 'ae/web-development',
    title: 'Web Development Agency for Dubai & UAE (AED) | MOZRELLA®',
    description:
      'Luxury-grade websites, real estate & hospitality platforms, e-commerce, and paid growth for UAE businesses with AED pricing.',
    schemaType: 'Service',
    serviceName: 'Web Development Agency for UAE Businesses',
    h1: 'Premium Web Platforms & Lead Engines for Dubai and UAE Brands',
    includeHreflang: true,
    areaServed: ['United Arab Emirates', 'Dubai', 'Abu Dhabi'],
  },
  {
    path: 'in/locations/lucknow',
    title: 'Web Development Company in Lucknow | MOZRELLA®',
    description:
      'Custom website development, e-commerce, Google SEO, and Meta/Google Ads for businesses in Lucknow—serving Gomti Nagar, Hazratganj, Indira Nagar & Aliganj.',
    schemaType: 'Service',
    serviceName: 'Web Development Company in Lucknow',
    h1: 'Custom Websites & Google Growth for Lucknow Businesses',
    areaServed: ['Lucknow', 'Uttar Pradesh', 'India'],
    faqs: [
      {
        q: 'Do you also help Lucknow businesses appear on Google Maps and "near me" searches?',
        a: 'Yes. Along with your website SEO, we align your Google Business Profile, local schema, and service keywords.',
      },
    ],
  },
  {
    path: 'in/locations/delhi',
    title: 'Web Development Agency in Delhi NCR, Gurugram & Noida | MOZRELLA®',
    description:
      'Custom React/Next.js websites, SaaS platforms, SEO, and performance marketing for startups and enterprises in Delhi, Gurugram, and Noida.',
    schemaType: 'Service',
    serviceName: 'Web Development Agency for Delhi NCR',
    h1: 'High-Velocity Web Engineering & Growth for Delhi NCR Teams',
    areaServed: ['Delhi', 'New Delhi', 'Gurugram', 'Noida', 'India'],
  },
  {
    path: 'in/locations/mumbai',
    title: 'Web Development & UI/UX Agency in Mumbai | MOZRELLA®',
    description:
      'Editorial web design, Shopify Plus storefronts, UI/UX, and performance ads for D2C brands and businesses in Mumbai, BKC, and Andheri.',
    schemaType: 'Service',
    serviceName: 'Web Development & Brand Agency for Mumbai',
    h1: 'Editorial Digital Design & E-Commerce CRO for Mumbai Brands',
    areaServed: ['Mumbai', 'Maharashtra', 'India'],
  },
  {
    path: 'in/locations/bengaluru',
    title: 'Web & SaaS Development Agency in Bengaluru | MOZRELLA®',
    description:
      'Custom React, Next.js, TypeScript web apps, AI agent workflows, and technical SEO for Bengaluru startups in Koramangala, Indiranagar & HSR.',
    schemaType: 'Service',
    serviceName: 'Web & SaaS Engineering Partner for Bengaluru',
    h1: 'Product-Grade Frontend, SEO & AI Automation for Bengaluru Startups',
    areaServed: ['Bengaluru', 'Karnataka', 'India'],
  },
  {
    path: 'work/velora-commerce',
    title: 'Velora Commerce Case Study | MOZRELLA®',
    description:
      'Concept Architecture: How a headless React & Shopify storefront architecture lifts conversion rate and cuts mobile load time to 1.4s.',
    schemaType: 'WebPage',
    h1: 'Velora Commerce — Headless D2C Storefront Architecture',
  },
  {
    path: 'work/nexis-health',
    title: 'Nexis Health Case Study | MOZRELLA®',
    description:
      'Concept Architecture: Digital healthcare onboarding and technical SEO architecture engineered for 1.4s global load and +62% organic traffic.',
    schemaType: 'WebPage',
    h1: 'Nexis Health — Digital Healthcare Onboarding & Technical SEO',
  },
  {
    path: 'work/pulse-ai-ops',
    title: 'Pulse AI Ops Case Study | MOZRELLA®',
    description:
      'Concept Architecture: Integrated paid media and AI lead qualification workflow delivering 3.8x ROAS and sub-30s response time.',
    schemaType: 'WebPage',
    h1: 'Pulse AI Ops — Paid Media & AI Lead Qualification Pipeline',
  },
  {
    path: 'privacy-policy',
    title: 'Privacy Policy | MOZRELLA®',
    description: 'How MOZRELLA® collects, uses, and protects inquiry data under DPDP Act & global privacy standards.',
    schemaType: 'WebPage',
    h1: 'Privacy Policy — MOZRELLA®',
  },
  {
    path: 'terms',
    title: 'Terms of Service | MOZRELLA®',
    description: 'Terms governing web development, marketing retainers, IP ownership, and third-party ad spend at MOZRELLA®.',
    schemaType: 'WebPage',
    h1: 'Terms of Service — MOZRELLA®',
  },
  {
    path: 'refund-policy',
    title: 'Refund & Cancellation Policy | MOZRELLA®',
    description: 'Clear milestone billing, monthly retainer cancellation, and refund terms for MOZRELLA® clients.',
    schemaType: 'WebPage',
    h1: 'Refund & Cancellation Policy — MOZRELLA®',
  },
];

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');

for (const route of ROUTES) {
  const fullUrl = `${BASE_URL}/${route.path}/`;
  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(route.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="description" content="${escapeAttr(route.description)}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href=".*?"\s*\/>/,
      `<link rel="canonical" href="${fullUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content=".*?"\s*\/>/,
      `<meta property="og:title" content="${escapeAttr(route.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:description" content="${escapeAttr(route.description)}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content=".*?"\s*\/>/,
      `<meta property="og:url" content="${fullUrl}" />`
    );

  const headInjections = [];

  if (route.includeHreflang) {
    for (const alt of HREFLANG_LINKS) {
      headInjections.push(
        `<link rel="alternate" hreflang="${alt.hreflang}" href="${BASE_URL}/${alt.path}/" />`
      );
    }
  }

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
      { '@type': 'ListItem', position: 2, name: route.serviceName || route.title, item: fullUrl },
    ],
  };
  headInjections.push(`<script type="application/ld+json">${JSON.stringify(breadcrumbLd)}</script>`);

  if (route.schemaType === 'Service') {
    const serviceLd = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${fullUrl}#service`,
      name: route.serviceName,
      serviceType: route.serviceName,
      description: route.description,
      url: fullUrl,
      provider: { '@id': `${BASE_URL}/#organization` },
      areaServed: route.areaServed || ['India', 'United States', 'United Kingdom', 'United Arab Emirates'],
    };
    headInjections.push(`<script type="application/ld+json">${JSON.stringify(serviceLd)}</script>`);
  }

  if (route.faqs && route.faqs.length > 0) {
    const faqLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: route.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    };
    headInjections.push(`<script type="application/ld+json">${JSON.stringify(faqLd)}</script>`);
  }

  html = html.replace('</head>', `  ${headInjections.join('\n  ')}\n  </head>`);

  // Semantic static HTML inside <noscript> so non-JS crawlers & AI agents read full copy with zero flash on load.
  const staticBody = `<noscript><main style="max-width:960px;margin:64px auto;padding:24px;font-family:Inter,system-ui,sans-serif"><h1>${escapeHtml(route.h1)}</h1><p>${escapeHtml(route.description)}</p><p><a href="/">MOZRELLA® Home</a> · <a href="/services/web-development/">Web Development</a> · <a href="/in/web-development/">India (INR)</a> · <a href="/us/web-development/">US (USD)</a> · <a href="/uk/web-development/">UK (GBP)</a> · <a href="/ae/web-development/">UAE (AED)</a> · <a href="/in/locations/lucknow/">Lucknow</a></p></main></noscript>`;
  html = html.replace('</body>', `  ${staticBody}\n  </body>`);

  const outDir = path.join(DIST_DIR, route.path);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

// Enrich homepage (dist/index.html) with FAQPage JSON-LD, hreflang, and semantic static HTML for crawlers & AI agents
const homeFaqs = [
  {
    q: 'What services does MOZRELLA® offer?',
    a: 'MOZRELLA® delivers custom React and Next.js web development, mobile apps, Meta and Google performance advertising, UI/UX design systems, technical SEO, AI lead automation, and e-commerce CRO.',
  },
  {
    q: 'Which regions and cities does MOZRELLA® serve?',
    a: 'MOZRELLA® serves clients in India (Lucknow, Delhi NCR, Mumbai, Bengaluru), the United States, the United Kingdom, and the UAE with automatic local currency pricing in INR, USD, GBP, and AED.',
  },
  {
    q: 'How can I start a project with MOZRELLA®?',
    a: 'You can submit a brief on mozrella.com, email ns@mozrella.com, or message +91 9696101009 on WhatsApp.',
  },
];

const homeFaqLd = `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: homeFaqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})}</script>`;

const homeStaticHtml = `<noscript><main style="max-width:960px;margin:64px auto;padding:24px;font-family:Inter,system-ui,sans-serif"><h1>MOZRELLA® — Full-Stack Web Development &amp; Digital Growth Agency</h1><p>Custom websites, React &amp; Next.js apps, Meta &amp; Google performance ads, technical SEO, UI/UX systems, e-commerce CRO, and AI automation for businesses in India, the US, the UK, and the UAE.</p><h2>Core Services</h2><ul><li><a href="/services/web-development/">Web &amp; App Development</a></li><li><a href="/services/performance-marketing/">Performance Ads &amp; Media</a></li><li><a href="/services/ui-ux-branding/">UI/UX &amp; Brand Systems</a></li><li><a href="/services/seo/">SEO &amp; Content Funnels</a></li><li><a href="/services/ai-automation/">AI Agents &amp; Automation</a></li><li><a href="/services/ecommerce/">E-Commerce &amp; CRO</a></li></ul><h2>Regions &amp; Cities</h2><ul><li><a href="/in/web-development/">India (INR)</a></li><li><a href="/us/web-development/">United States (USD)</a></li><li><a href="/uk/web-development/">United Kingdom (GBP)</a></li><li><a href="/ae/web-development/">UAE (AED)</a></li><li><a href="/in/locations/lucknow/">Lucknow</a> · <a href="/in/locations/delhi/">Delhi NCR</a> · <a href="/in/locations/mumbai/">Mumbai</a> · <a href="/in/locations/bengaluru/">Bengaluru</a></li></ul></main></noscript>`;

const enrichedHomeHtml = baseHtml
  .replace('</head>', `  ${homeFaqLd}\n  </head>`)
  .replace('</body>', `  ${homeStaticHtml}\n  </body>`);

const notFoundHtml = baseHtml
  .replace(/<title>[\s\S]*?<\/title>/, '<title>404 — Page Not Found | MOZRELLA®</title>')
  .replace(/<meta name="robots" content=".*?" \/>/, '<meta name="robots" content="noindex, nofollow" />');

fs.writeFileSync(BASE_HTML_PATH, enrichedHomeHtml, 'utf8');
fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');

console.log(`Prerendered ${ROUTES.length} static SEO routes, enriched homepage, and 404.html into dist/.`);
