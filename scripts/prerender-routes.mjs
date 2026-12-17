import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');
const BASE_URL = 'https://sparshh.xyz/mozrella';

const ROUTES = [
  {
    path: 'services/web-development',
    title: 'Web & App Development Agency | MOZRELLA®',
    description:
      'Custom websites, React & Next.js web applications, mobile apps, and scalable SaaS platforms engineered for speed and conversion.',
    schemaType: 'Service',
    serviceName: 'Web & App Development',
  },
  {
    path: 'services/performance-marketing',
    title: 'Performance Marketing & Paid Ads Agency | MOZRELLA®',
    description:
      'Data-backed Meta, Google, YouTube, and LinkedIn ad campaigns built to lower CAC and scale profitable ROAS.',
    schemaType: 'Service',
    serviceName: 'Performance Ads & Media',
  },
  {
    path: 'services/ui-ux-branding',
    title: 'UI/UX Design & Brand Identity Agency | MOZRELLA®',
    description:
      'Conversion-first product interfaces, scalable design systems, and memorable brand identities built to win trust.',
    schemaType: 'Service',
    serviceName: 'UI/UX & Brand Systems',
  },
  {
    path: 'services/seo',
    title: 'Technical SEO & Organic Growth Agency | MOZRELLA®',
    description:
      'Technical SEO, structured data, programmatic landing pages, and organic acquisition funnels that compound over time.',
    schemaType: 'Service',
    serviceName: 'SEO & Content Funnels',
  },
  {
    path: 'services/ai-automation',
    title: 'AI Automation & Custom Agents Agency | MOZRELLA®',
    description:
      'Custom AI agents, WhatsApp/Instagram/web lead qualification, CRM pipelines, and internal workflow automation.',
    schemaType: 'Service',
    serviceName: 'AI Agents & Automation',
  },
  {
    path: 'services/ecommerce',
    title: 'E-Commerce Development & CRO Agency | MOZRELLA®',
    description:
      'High-speed Shopify Plus & headless storefronts, checkout optimization, and retention flows built to maximize AOV and conversion.',
    schemaType: 'Service',
    serviceName: 'E-Commerce & CRO',
  },
  {
    path: 'work/velora-commerce',
    title: 'Velora Commerce Case Study | MOZRELLA®',
    description:
      'Concept Architecture: How a headless React & Shopify storefront architecture lifts conversion rate and cuts mobile load time to 1.4s.',
    schemaType: 'WebPage',
  },
  {
    path: 'work/nexis-health',
    title: 'Nexis Health Case Study | MOZRELLA®',
    description:
      'Concept Architecture: Digital healthcare onboarding and technical SEO architecture engineered for 1.4s global load and +62% organic traffic.',
    schemaType: 'WebPage',
  },
  {
    path: 'work/pulse-ai-ops',
    title: 'Pulse AI Ops Case Study | MOZRELLA®',
    description:
      'Concept Architecture: Integrated paid media and AI lead qualification workflow delivering 3.8x ROAS and sub-30s response time.',
    schemaType: 'WebPage',
  },
  {
    path: 'privacy-policy',
    title: 'Privacy Policy | MOZRELLA®',
    description: 'How MOZRELLA® collects, uses, and protects inquiry data under DPDP Act & global privacy standards.',
    schemaType: 'WebPage',
  },
  {
    path: 'terms',
    title: 'Terms of Service | MOZRELLA®',
    description: 'Terms governing web development, marketing retainers, IP ownership, and third-party ad spend at MOZRELLA®.',
    schemaType: 'WebPage',
  },
  {
    path: 'refund-policy',
    title: 'Refund & Cancellation Policy | MOZRELLA®',
    description: 'Clear milestone billing, monthly retainer cancellation, and refund terms for MOZRELLA® clients.',
    schemaType: 'WebPage',
  },
];

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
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

  if (route.schemaType === 'Service') {
    const serviceLd = `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: route.serviceName,
      description: route.description,
      url: fullUrl,
      provider: { '@id': `${BASE_URL}/#organization` },
      areaServed: ['IN', 'US', 'Global'],
    })}</script>`;
    html = html.replace('</head>', `  ${serviceLd}\n  </head>`);
  }

  const outDir = path.join(DIST_DIR, route.path);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

console.log(`Prerendered ${ROUTES.length} static SEO routes into dist/.`);
