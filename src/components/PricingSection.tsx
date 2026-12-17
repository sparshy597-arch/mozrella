import { useState } from 'react';
import { Check, X, Sparkles } from 'lucide-react';
import { MaskedReveal } from './MaskedReveal';

type Currency = 'USD' | 'INR';
type Billing = 'monthly' | 'annual';

interface Tier {
  name: string;
  badge: string;
  usdMonthly: number;
  inrMonthly: number;
  featured?: boolean;
  cta: string;
  features: { label: string; included: boolean }[];
}

const TIERS: Tier[] = [
  {
    name: 'Growth',
    badge: 'Most Popular · Full-Stack + Ads',
    usdMonthly: 4990,
    inrMonthly: 415000,
    featured: true,
    cta: 'Choose Growth',
    features: [
      { label: 'Custom Next.js / React Web Platform', included: true },
      { label: 'Meta & Google Performance Ad Management', included: true },
      { label: 'Conversion Rate Optimization & A/B Testing', included: true },
      { label: 'Technical SEO & Content Funnels', included: true },
      { label: 'AI Chatbot & CRM Lead Automation', included: true },
      { label: 'Dedicated Full-Stack Pod (Weekly Sprints)', included: false },
    ],
  },
  {
    name: 'Starter',
    badge: 'Launch Package · Website + Funnel',
    usdMonthly: 2990,
    inrMonthly: 249000,
    cta: 'Choose Starter',
    features: [
      { label: 'High-Converting Brand Website or Landing System', included: true },
      { label: 'UI/UX Design System & Mobile Optimization', included: true },
      { label: 'Initial Meta / Google Ad Setup & Pixel Tracking', included: true },
      { label: 'Core Technical SEO & Speed Optimization', included: true },
      { label: 'AI Chatbot & CRM Lead Automation', included: false },
      { label: 'Dedicated Full-Stack Pod (Weekly Sprints)', included: false },
    ],
  },
  {
    name: 'Performance',
    badge: 'Scale Package · End-to-End Tech & Growth',
    usdMonthly: 8990,
    inrMonthly: 749000,
    cta: 'Choose Performance',
    features: [
      { label: 'Custom Web App, Mobile App or SaaS Platform', included: true },
      { label: 'Multi-Channel Paid Media (Meta, Google, YouTube, LinkedIn)', included: true },
      { label: 'Full-Funnel CRO, Analytics & Custom Dashboards', included: true },
      { label: 'Programmatic SEO & Authority Content Engine', included: true },
      { label: 'Custom AI Agents & Internal Workflow Automation', included: true },
      { label: 'Dedicated Full-Stack Pod (Weekly Sprints)', included: true },
    ],
  },
];

function formatPrice(amount: number, currency: Currency) {
  if (currency === 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function PricingSection() {
  const [currency, setCurrency] = useState<Currency>('USD');
  const [billing, setBilling] = useState<Billing>('monthly');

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
              Transparent retainers built for your stage.
            </p>
            <p className="t-body" style={{ color: 'var(--ink-muted-dark)', marginTop: '6px' }}>
              Switch between USD ($) and INR (₹) or lock in 20% off with annual billing.
            </p>
          </div>
        </div>

        {/* Controls Bar: Billing Toggle + Currency Switcher */}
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
          {/* Billing Toggle (Cols 1-2) */}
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

          {/* Currency Switcher: USD / INR (Cols 3-4) */}
          <div
            className="col-span-full-sm"
            style={{
              gridColumn: '3 / span 2',
              paddingLeft: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <span className="t-micro" style={{ color: 'var(--ink-muted-dark)' }}>
              Currency
            </span>

            <div
              role="group"
              aria-label="Currency selector"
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
                onClick={() => setCurrency('USD')}
                className="tactile-btn t-micro"
                style={{
                  padding: '8px 16px',
                  borderRadius: '999px',
                  border: 'none',
                  backgroundColor: currency === 'USD' ? '#f6f6f6' : 'transparent',
                  color: currency === 'USD' ? 'var(--ink-dark)' : 'var(--ink-muted-dark)',
                }}
              >
                $ USD
              </button>
              <button
                type="button"
                onClick={() => setCurrency('INR')}
                className="tactile-btn t-micro"
                style={{
                  padding: '8px 16px',
                  borderRadius: '999px',
                  border: 'none',
                  backgroundColor: currency === 'INR' ? '#f6f6f6' : 'transparent',
                  color: currency === 'INR' ? 'var(--ink-dark)' : 'var(--ink-muted-dark)',
                }}
              >
                ₹ INR
              </button>
            </div>
          </div>
        </div>

        {/* 3 Stacked Horizontal Tier Rows */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          {TIERS.map((tier, idx) => {
            const rawAmount = currency === 'USD' ? tier.usdMonthly : tier.inrMonthly;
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
                      {formatPrice(finalAmount, currency)}
                      <span className="t-body" style={{ color: 'var(--ink-muted-dark)', marginLeft: '6px' }}>
                        / mo
                      </span>
                    </div>
                    <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginTop: '4px' }}>
                      {currency === 'USD' ? 'excl. taxes' : 'excl. 18% GST'}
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
                  className="col-span-full-sm"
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
      </div>
    </section>
  );
}
