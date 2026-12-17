import { useEffect, useState } from 'react';
import { Check, X, Sparkles, Globe } from 'lucide-react';
import { MaskedReveal } from './MaskedReveal';

type Region = 'IN' | 'US' | 'GLOBAL';
type Billing = 'monthly' | 'annual';

interface Tier {
  name: string;
  badge: string;
  prices: Record<Region, number>;
  featured?: boolean;
  cta: string;
  features: { label: string; included: boolean }[];
}

const US_TIMEZONES = new Set([
  'America/New_York',
  'America/Detroit',
  'America/Kentucky/Louisville',
  'America/Indiana/Indianapolis',
  'America/Chicago',
  'America/Menominee',
  'America/Denver',
  'America/Boise',
  'America/Phoenix',
  'America/Los_Angeles',
  'America/Anchorage',
  'America/Juneau',
  'Pacific/Honolulu',
]);

function detectInitialRegion(): Region {
  if (typeof window === 'undefined') return 'GLOBAL';
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const lang = navigator.language || '';
    if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta' || lang.endsWith('-IN')) {
      return 'IN';
    }
    if (US_TIMEZONES.has(tz) || lang === 'en-US') {
      return 'US';
    }
  } catch {
    // Fallback to GLOBAL
  }
  return 'GLOBAL';
}

const REGION_LABEL: Record<Region, string> = {
  IN: 'India (INR ₹)',
  US: 'United States (USD $)',
  GLOBAL: 'International (USD $)',
};

const TIERS: Tier[] = [
  {
    name: 'Growth',
    badge: 'Most Popular · Growing Startups & SMEs',
    prices: { IN: 9999, US: 599, GLOBAL: 399 },
    featured: true,
    cta: 'Choose Growth',
    features: [
      { label: '12–18 hrs/mo Website Optimization & UI/UX CRO', included: true },
      { label: 'Google Ads + Meta Ads Management & Creative Testing', included: true },
      { label: 'Technical & Off-Page SEO (25 keywords + 2 pieces/mo)', included: true },
      { label: 'Up to 2 AI Automation Workflows', included: true },
      { label: 'Biweekly Optimization & Monthly Strategy Call', included: true },
      { label: 'Dedicated Full-Stack Pod (25–35 hrs/mo)', included: false },
    ],
  },
  {
    name: 'Starter',
    badge: 'Entry · Solo Founders & Early Teams',
    prices: { IN: 4999, US: 299, GLOBAL: 199 },
    cta: 'Choose Starter',
    features: [
      { label: '5–8 hrs/mo Website Maintenance & UI Updates', included: true },
      { label: '1 Ad Platform Management (Google or Meta)', included: true },
      { label: 'On-Page SEO (10 keywords) + GA4 & Search Console', included: true },
      { label: '1 Basic AI Lead / Inquiry Workflow', included: true },
      { label: 'Biweekly Optimization & Monthly Strategy Call', included: false },
      { label: 'Dedicated Full-Stack Pod (25–35 hrs/mo)', included: false },
    ],
  },
  {
    name: 'Performance',
    badge: 'Scale · Funded Startups & E-Commerce',
    prices: { IN: 19999, US: 1199, GLOBAL: 799 },
    cta: 'Choose Performance',
    features: [
      { label: '25–35 hrs/mo Full-Stack Dev, CRO & UI/UX', included: true },
      { label: 'Up to 3 Ad Channels (Google, Meta, LinkedIn/YouTube)', included: true },
      { label: 'Full Technical & Content SEO (50 keywords + 4 pieces/mo)', included: true },
      { label: 'Up to 4 AI Agents + Custom CRM Integrations', included: true },
      { label: 'Weekly Performance Sprints & Priority Support', included: true },
      { label: 'Dedicated Full-Stack Pod (25–35 hrs/mo)', included: true },
    ],
  },
];

const ONE_TIME_PROJECTS: {
  name: string;
  range: Record<Region, string>;
}[] = [
  { name: 'Business Website', range: { IN: '₹8K – ₹18K', US: '$600 – $1,500', GLOBAL: '$350 – $900' } },
  { name: 'E-Commerce Storefront', range: { IN: '₹15K – ₹35K', US: '$1,200 – $3,000', GLOBAL: '$750 – $1,800' } },
  { name: 'Custom Web App / SaaS', range: { IN: '₹30K – ₹85K', US: '$2,500 – $6,500', GLOBAL: '$1,500 – $4,000' } },
  { name: 'AI Automation Setup', range: { IN: '₹5K – ₹15K', US: '$350 – $1,200', GLOBAL: '$200 – $700' } },
];

const INFRA_CHARGES: {
  name: string;
  note: string;
  range: Record<Region, string>;
}[] = [
  {
    name: 'Domain (.com / .in)',
    note: 'Registered in your own account',
    range: { IN: '₹999 – ₹1,499 / yr', US: '$12 – $18 / yr', GLOBAL: '$12 – $18 / yr' },
  },
  {
    name: 'Cloud Hosting & SSL',
    note: 'Vercel / Cloudflare / AWS + CDN',
    range: { IN: '₹499 – ₹1,999 / mo', US: '$15 – $49 / mo', GLOBAL: '$9 – $29 / mo' },
  },
  {
    name: 'Business Email',
    note: 'Google Workspace / Zoho + SPF/DKIM',
    range: { IN: '₹150 – ₹450 / user / mo', US: '$6 – $12 / user / mo', GLOBAL: '$5 – $10 / user / mo' },
  },
  {
    name: 'Ad Spend & AI APIs',
    note: 'Paid directly to Meta, Google & OpenAI',
    range: { IN: 'At Actuals', US: 'At Actuals', GLOBAL: 'At Actuals' },
  },
];

function formatPrice(amount: number, region: Region) {
  if (region === 'IN') {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function PricingSection() {
  const [region, setRegion] = useState<Region>(detectInitialRegion);
  const [billing, setBilling] = useState<Billing>('monthly');

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 2500);

    fetch('https://ipapi.co/country_code/', { signal: controller.signal })
      .then((res) => (res.ok ? res.text() : ''))
      .then((code) => {
        const clean = code.trim().toUpperCase();
        if (clean === 'IN') setRegion('IN');
        else if (clean === 'US') setRegion('US');
        else if (clean.length === 2) setRegion('GLOBAL');
      })
      .catch(() => {
        // Keep timezone/locale fallback silently
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const multiplier = billing === 'annual' ? 0.8 : 1;

  return (
    <section
      id="pricing"
      className="grid-shell"
      style={{
        position: 'relative',
        backgroundColor: 'var(--surface-dark)',
        color: 'var(--ink-light)',
        paddingTop: '96px',
        paddingBottom: '96px',
      }}
    >
      <div className="grid-inner" style={{ position: 'relative' }}>
        <div className="hairline-bg-dark">
          <div />
          <div />
          <div />
          <div />
        </div>

        {/* Header */}
        <div
          className="grid-4"
          style={{ position: 'relative', zIndex: 1, paddingBottom: '44px', gap: '20px 0', alignItems: 'end' }}
        >
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 2' }}>
            <MaskedReveal>
              <h2 className="t-h2-md" style={{ color: 'var(--ink-light)' }}>
                Pricing
              </h2>
            </MaskedReveal>
          </div>
          <div className="col-span-full-sm" style={{ gridColumn: '3 / span 2', paddingLeft: '16px' }}>
            <p className="t-lead" style={{ color: 'var(--ink-light)' }}>
              Fair, transparent agency retainers &amp; project builds.
            </p>
            <p className="t-body" style={{ color: 'var(--ink-muted-dark)', marginTop: '6px' }}>
              Automatically calibrated to your region. Ad spend, hosting &amp; taxes billed separately.
            </p>
          </div>
        </div>

        {/* Controls Bar: Billing Toggle + Auto-Detected Region Indicator */}
        <div
          className="grid-4"
          style={{
            position: 'relative',
            zIndex: 1,
            borderTop: '1px solid var(--hairline-dark)',
            borderBottom: '1px solid var(--hairline-dark)',
            padding: '18px 0',
            gap: '16px 0',
            alignItems: 'center',
          }}
        >
          <div
            className="col-span-full-sm"
            style={{
              gridColumn: '1 / span 2',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              flexWrap: 'wrap',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                padding: '4px',
                borderRadius: '999px',
                border: '1px solid var(--hairline-dark)',
                background: 'rgba(255, 255, 255, 0.04)',
              }}
            >
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className="tactile-btn t-micro"
                style={{
                  padding: '8px 16px',
                  borderRadius: '999px',
                  border: 'none',
                  backgroundColor: billing === 'monthly' ? '#f6f6f6' : 'transparent',
                  color: billing === 'monthly' ? 'var(--ink-dark)' : 'var(--ink-muted-dark)',
                }}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling('annual')}
                className="tactile-btn t-micro"
                style={{
                  padding: '8px 16px',
                  borderRadius: '999px',
                  border: 'none',
                  backgroundColor: billing === 'annual' ? '#f6f6f6' : 'transparent',
                  color: billing === 'annual' ? 'var(--ink-dark)' : 'var(--ink-muted-dark)',
                }}
              >
                Annual
              </button>
            </div>

            <span
              className="t-micro"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: billing === 'annual' ? 'var(--status-lime)' : 'var(--ink-muted-dark)',
              }}
            >
              <Sparkles size={14} /> 20% discount on annual
            </span>
          </div>

          <div
            className="col-span-full-sm mobile-align-left"
            style={{
              gridColumn: '3 / span 2',
              paddingLeft: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: '8px',
            }}
          >
            <Globe size={14} style={{ color: 'var(--ink-muted-dark)' }} />
            <span className="t-micro" style={{ color: 'var(--ink-muted-dark)' }}>
              Regional Pricing:
            </span>
            <span className="t-micro" style={{ color: 'var(--ink-light)' }}>
              {REGION_LABEL[region]}
            </span>
          </div>
        </div>

        {/* 3 Stacked Monthly Retainer Rows */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          {TIERS.map((tier, idx) => {
            const rawAmount = tier.prices[region];
            const finalAmount = Math.round(rawAmount * multiplier);

            return (
              <div
                key={tier.name}
                className="grid-4"
                style={{
                  padding: '40px 0',
                  borderBottom: '1px solid var(--hairline-dark)',
                  gap: '24px 0',
                  alignItems: 'center',
                }}
              >
                {/* Col 1-2: Tier Name + Price */}
                <div
                  className="col-span-full-sm"
                  style={{
                    gridColumn: '1 / span 2',
                    paddingRight: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <div>
                    <div className="t-h4" style={{ color: 'var(--ink-light)' }}>
                      {tier.name}
                    </div>
                    <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginTop: '4px' }}>
                      {tier.badge}
                    </div>
                  </div>

                  <div>
                    <div className="t-h3" style={{ color: 'var(--ink-light)' }}>
                      {formatPrice(finalAmount, region)}
                      <span className="t-body" style={{ color: 'var(--ink-muted-dark)', marginLeft: '6px' }}>
                        / mo
                      </span>
                    </div>
                    <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginTop: '4px' }}>
                      {region === 'IN' ? 'excl. 18% GST · 3-mo initial commitment' : 'excl. taxes · 3-mo initial commitment'}
                    </div>
                  </div>
                </div>

                {/* Col 3: Feature Checklist */}
                <div
                  className="col-span-full-sm"
                  style={{
                    gridColumn: '3 / span 1',
                    paddingLeft: '16px',
                    paddingRight: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  {tier.features.map((feat) => (
                    <div
                      key={feat.label}
                      className="t-body"
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        color: feat.included ? 'var(--ink-light)' : 'rgba(255, 255, 255, 0.34)',
                      }}
                    >
                      {feat.included ? (
                        <Check size={15} style={{ marginTop: '3px', flexShrink: 0, color: 'var(--status-lime)' }} />
                      ) : (
                        <X size={15} style={{ marginTop: '3px', flexShrink: 0 }} />
                      )}
                      <span>{feat.label}</span>
                    </div>
                  ))}
                </div>

                {/* Col 4: 3-dot indicator + CTA Pill */}
                <div
                  className="col-span-full-sm mobile-align-left"
                  style={{
                    gridColumn: '4 / span 1',
                    paddingLeft: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    gap: '24px',
                  }}
                >
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {[0, 1, 2].map((dot) => (
                      <span
                        key={dot}
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          backgroundColor:
                            dot === idx ? 'var(--ink-light)' : 'rgba(255, 255, 255, 0.25)',
                        }}
                      />
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="tactile-btn t-micro"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '15px 24px',
                      borderRadius: '999px',
                      textDecoration: 'none',
                      backgroundColor: tier.featured ? '#f6f6f6' : 'transparent',
                      color: tier.featured ? 'var(--ink-dark)' : 'var(--ink-light)',
                      border: tier.featured ? 'none' : '1px solid var(--hairline-dark)',
                    }}
                  >
                    {tier.cta}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* One-Time Project Starting Ranges */}
        <div style={{ position: 'relative', zIndex: 1, paddingTop: '56px' }}>
          <div style={{ marginBottom: '24px' }}>
            <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginBottom: '6px' }}>
              ONE-TIME PROJECT BUILDS
            </div>
            <p className="t-lead" style={{ color: 'var(--ink-light)' }}>
              Need a full website, web app, or AI pipeline built from scratch?
            </p>
          </div>

          <div
            className="grid-4 mobile-1col"
            style={{
              borderTop: '1px solid var(--hairline-dark)',
              borderBottom: '1px solid var(--hairline-dark)',
            }}
          >
            {ONE_TIME_PROJECTS.map((proj) => (
              <div
                key={proj.name}
                style={{
                  padding: '22px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <span className="t-micro" style={{ color: 'var(--ink-muted-dark)' }}>
                  {proj.name}
                </span>
                <span className="t-h5" style={{ color: 'var(--ink-light)' }}>
                  {proj.range[region]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Domain, Hosting & Infrastructure Charges */}
        <div style={{ position: 'relative', zIndex: 1, paddingTop: '56px' }}>
          <div style={{ marginBottom: '24px' }}>
            <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginBottom: '6px' }}>
              DOMAIN, HOSTING &amp; INFRASTRUCTURE
            </div>
            <p className="t-lead" style={{ color: 'var(--ink-light)' }}>
              Transparent third-party costs—zero hidden markups, 100% owned by you.
            </p>
          </div>

          <div
            className="grid-4 mobile-1col"
            style={{
              borderTop: '1px solid var(--hairline-dark)',
              borderBottom: '1px solid var(--hairline-dark)',
            }}
          >
            {INFRA_CHARGES.map((item) => (
              <div
                key={item.name}
                style={{
                  padding: '22px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <span className="t-micro" style={{ color: 'var(--ink-muted-dark)' }}>
                  {item.name}
                </span>
                <span className="t-h5" style={{ color: 'var(--ink-light)' }}>
                  {item.range[region]}
                </span>
                <span className="t-body" style={{ color: 'var(--ink-muted-dark)', fontSize: '0.82rem' }}>
                  {item.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
