import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const BASE_URL = 'https://mozrella.com';

const EXPECTED_URLS = [
  `${BASE_URL}/`,
  `${BASE_URL}/services/web-development/`,
  `${BASE_URL}/services/performance-marketing/`,
  `${BASE_URL}/services/ui-ux-branding/`,
  `${BASE_URL}/services/seo/`,
  `${BASE_URL}/services/ai-automation/`,
  `${BASE_URL}/services/ecommerce/`,
  `${BASE_URL}/in/web-development/`,
  `${BASE_URL}/us/web-development/`,
  `${BASE_URL}/uk/web-development/`,
  `${BASE_URL}/ae/web-development/`,
  `${BASE_URL}/in/locations/lucknow/`,
  `${BASE_URL}/in/locations/delhi/`,
  `${BASE_URL}/in/locations/mumbai/`,
  `${BASE_URL}/in/locations/bengaluru/`,
  `${BASE_URL}/work/velora-commerce/`,
  `${BASE_URL}/work/nexis-health/`,
  `${BASE_URL}/work/pulse-ai-ops/`,
  `${BASE_URL}/privacy-policy/`,
  `${BASE_URL}/terms/`,
  `${BASE_URL}/refund-policy/`,
];

const seenTitles = new Set();
const seenDescriptions = new Set();
const errors = [];

for (const url of EXPECTED_URLS) {
  const rel = url.replace(BASE_URL, '').replace(/^\/+|\/+$/g, '');
  const htmlPath = rel ? path.join(DIST_DIR, rel, 'index.html') : path.join(DIST_DIR, 'index.html');

  if (!fs.existsSync(htmlPath)) {
    errors.push(`Missing HTML file for ${url} at ${htmlPath}`);
    continue;
  }

  const html = fs.readFileSync(htmlPath, 'utf8');
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([\s\S]*?)"\s*\/>/);
  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="(.*?)"\s*\/>/);
  const ogImageMatch = html.match(/<meta\s+property="og:image"\s+content="(.*?)"\s*\/>/);

  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`Empty <title> on ${url}`);
  } else if (seenTitles.has(titleMatch[1].trim())) {
    errors.push(`Duplicate <title> on ${url}: ${titleMatch[1].trim()}`);
  } else {
    seenTitles.add(titleMatch[1].trim());
  }

  if (!descMatch || !descMatch[1].trim()) {
    errors.push(`Empty <meta name="description"> on ${url}`);
  } else if (seenDescriptions.has(descMatch[1].trim())) {
    errors.push(`Duplicate description on ${url}`);
  } else {
    seenDescriptions.add(descMatch[1].trim());
  }

  if (!canonicalMatch || canonicalMatch[1] !== url) {
    errors.push(`Canonical mismatch on ${url}: got ${canonicalMatch?.[1]}`);
  }

  if (!ogImageMatch || !ogImageMatch[1].includes('og-image.png')) {
    errors.push(`Missing og:image on ${url}`);
  }

  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (ldMatches.length === 0) {
    errors.push(`No JSON-LD found on ${url}`);
  }
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch (err) {
      errors.push(`Invalid JSON-LD on ${url}: ${err.message}`);
    }
  }
}

const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  errors.push('Missing dist/sitemap.xml');
} else {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  for (const url of EXPECTED_URLS) {
    if (!sitemap.includes(`<loc>${url}</loc>`)) {
      errors.push(`Sitemap missing ${url}`);
    }
  }
}

if (!fs.existsSync(path.join(DIST_DIR, 'robots.txt'))) {
  errors.push('Missing dist/robots.txt');
}

if (!fs.existsSync(path.join(DIST_DIR, 'og-image.png'))) {
  errors.push('Missing dist/og-image.png');
}

if (!fs.existsSync(path.join(DIST_DIR, 'llms.txt'))) {
  errors.push('Missing dist/llms.txt');
}

if (!fs.existsSync(path.join(DIST_DIR, 'llms-full.txt'))) {
  errors.push('Missing dist/llms-full.txt');
}

if (errors.length > 0) {
  console.error('SEO Audit FAILED:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`SEO Audit PASSED: All ${EXPECTED_URLS.length} URLs, JSON-LD, OG tags, sitemap.xml, and robots.txt verified.`);
