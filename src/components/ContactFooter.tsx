import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { BRAND } from '../config/brand';
import { BrandMark } from './BrandMark';
import { trackEvent } from '../utils/analytics';
import { MaskedReveal } from './MaskedReveal';
import { LegalDocKind } from './LegalPageView';

const SERVICE_OPTIONS = [
  'Web / App Dev',
  'Performance Ads',
  'UI/UX & Brand',
  'SEO',
  'AI Automation',
  'E-Commerce',
];

const BUDGET_OPTIONS = ['< ₹15K / $300', '₹15K–₹40K / $300–$1k', '₹40K+ / $1k+'];

interface ContactFooterProps {
  preselectedService?: string | null;
  onOpenLegal?: (kind: LegalDocKind) => void;
  onOpenGeo?: (path: string) => void;
}

export function ContactFooter({ preselectedService, onOpenLegal, onOpenGeo }: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>(['Web / App Dev']);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const formStartedRef = useRef(false);

  const markFormStart = () => {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      trackEvent('form_start', { services: selectedServices.join(',') });
    }
  };

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setSelectedServices([preselectedService]);
    }
  }, [preselectedService]);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || sent) return;
    if (honeypot) return; // Spam bot caught
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please fill in your name, a valid email, and project details.');
      return;
    }
    setError('');
    setSubmitting(true);

    try {
      if (BRAND.web3formsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: BRAND.web3formsKey,
            subject: `New MOZRELLA® Lead: ${name.trim()} (${budget})`,
            from_name: name.trim(),
            name: name.trim(),
            email: email.trim(),
            company: company.trim() || 'Not provided',
            services: selectedServices.join(', ') || 'General Inquiry',
            budget,
            message: message.trim(),
          }),
        });

        const data = (await res.json().catch(() => ({}))) as {
          success?: boolean;
          message?: string;
        };

        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Could not deliver inquiry right now. Please try again.');
        }
      } else {
        const subject = encodeURIComponent(
          `New MOZRELLA® Lead: ${name.trim()} (${budget})`
        );
        const body = encodeURIComponent(
          `Name: ${name.trim()}\nEmail: ${email.trim()}\nCompany: ${company.trim() || 'Not provided'}\nServices: ${selectedServices.join(', ') || 'General Inquiry'}\nBudget: ${budget}\n\nProject Details:\n${message.trim()}`
        );
        window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
      }

      setSent(true);
      trackEvent('form_success', {
        services: selectedServices.join(','),
        budget,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Network error—please retry or message on WhatsApp.';
      setError(msg);
      trackEvent('form_error', { reason: msg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Dark Contact Block */}
      <section
        id="contact"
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

          <div
            className="grid-4"
            style={{ position: 'relative', zIndex: 1, paddingBottom: '56px', gap: '24px 0', alignItems: 'end' }}
          >
            <div className="col-span-full-sm" style={{ gridColumn: '1 / span 2' }}>
              <MaskedReveal>
                <h2 className="t-h2-lg" style={{ color: 'var(--ink-light)' }}>
                  Contact
                </h2>
              </MaskedReveal>
            </div>
            <div className="col-span-full-sm" style={{ gridColumn: '3 / span 2', paddingLeft: '16px' }}>
              <p className="t-h4" style={{ color: 'var(--ink-light)' }}>
                Let’s discuss your next move.
              </p>
              <p className="t-body" style={{ color: 'var(--ink-muted-dark)', marginTop: '8px' }}>
                Share your goals and scope—we respond with a tailored roadmap within 24 hours.
              </p>
            </div>
          </div>

          {sent ? (
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                border: '1px solid var(--hairline-dark)',
                padding: '36px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <Check size={20} color="var(--status-lime)" />
              <span className="t-lead" style={{ color: 'var(--ink-light)' }}>
                Brief received for {selectedServices.join(', ') || 'your project'} ({budget}) — we’ll
                reply to {email} within 24 hours.
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate style={{ position: 'relative', zIndex: 1 }}>
              {/* Honeypot field for spam protection */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
                aria-hidden="true"
              />
              {/* Service & Budget Qualification Row */}
              <div
                className="grid-4"
                style={{
                  borderTop: '1px solid var(--hairline-dark)',
                  borderBottom: '1px solid var(--hairline-dark)',
                  padding: '22px 0',
                  gap: '20px 0',
                }}
              >
                <div className="col-span-full-sm" style={{ gridColumn: '1 / span 2', paddingRight: '18px' }}>
                  <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginBottom: '12px' }}>
                    Services Needed
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {SERVICE_OPTIONS.map((svc) => {
                      const active = selectedServices.includes(svc);
                      return (
                        <button
                          key={svc}
                          type="button"
                          onClick={() => toggleService(svc)}
                          className="tactile-btn t-micro"
                          style={{
                            padding: '8px 14px',
                            borderRadius: '999px',
                            border: '1px solid var(--hairline-dark)',
                            backgroundColor: active ? '#f6f6f6' : 'transparent',
                            color: active ? 'var(--ink-dark)' : 'var(--ink-muted-dark)',
                          }}
                        >
                          {svc}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="col-span-full-sm" style={{ gridColumn: '3 / span 2', paddingLeft: '16px' }}>
                  <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginBottom: '12px' }}>
                    Estimated Budget
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {BUDGET_OPTIONS.map((opt) => {
                      const active = budget === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setBudget(opt)}
                          className="tactile-btn t-micro"
                          style={{
                            padding: '8px 14px',
                            borderRadius: '999px',
                            border: '1px solid var(--hairline-dark)',
                            backgroundColor: active ? '#f6f6f6' : 'transparent',
                            color: active ? 'var(--ink-dark)' : 'var(--ink-muted-dark)',
                          }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div
                className="grid-4"
                style={{
                  borderBottom: '1px solid var(--hairline-dark)',
                }}
              >
                <input
                  type="text"
                  placeholder="Name*"
                  value={name}
                  onFocus={markFormStart}
                  onChange={(e) => setName(e.target.value)}
                  className="contact-field contact-cell col-span-full-sm"
                  style={{ gridColumn: '1 / span 1' }}
                />
                <input
                  type="email"
                  placeholder="Business Email*"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="contact-field contact-cell col-span-full-sm"
                  style={{ gridColumn: '2 / span 2' }}
                />
                <input
                  type="text"
                  placeholder="Company / Brand"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="contact-field contact-cell col-span-full-sm"
                  style={{ gridColumn: '4 / span 1', borderRight: 'none' }}
                />
              </div>

              <div style={{ borderBottom: '1px solid var(--hairline-dark)' }}>
                <textarea
                  rows={3}
                  placeholder="Tell us about your website, app, or growth goals*"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="contact-field"
                  style={{ resize: 'vertical' }}
                />
              </div>

              {error && (
                <div
                  role="alert"
                  style={{
                    marginTop: '14px',
                    padding: '14px 16px',
                    border: '1px solid rgba(255, 122, 112, 0.35)',
                    backgroundColor: 'rgba(255, 122, 112, 0.08)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                  }}
                >
                  <span className="t-micro" style={{ color: '#ff9a92' }}>
                    {error}
                  </span>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <a
                      href={`mailto:${BRAND.email}?subject=${encodeURIComponent(`New MOZRELLA® Lead: ${name || 'Project Inquiry'}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nCompany: ${company}\nServices: ${selectedServices.join(', ')}\nBudget: ${budget}\n\n${message}`)}`}
                      className="t-micro"
                      style={{ color: 'var(--ink-light)', textDecoration: 'underline' }}
                    >
                      Send via Email ↗
                    </a>
                    <a
                      href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(`Hi MOZRELLA®, I'm ${name || 'a client'} (${email}). Services: ${selectedServices.join(', ')}. Budget: ${budget}. ${message}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="t-micro"
                      style={{ color: 'var(--status-lime)', textDecoration: 'underline' }}
                    >
                      Send via WhatsApp ↗
                    </a>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
                <button
                  type="submit"
                  disabled={submitting}
                  className="tactile-btn t-micro"
                  style={{
                    flex: '1 1 240px',
                    padding: '18px 24px',
                    borderRadius: '999px',
                    border: 'none',
                    backgroundColor: '#f6f6f6',
                    color: 'var(--ink-dark)',
                    opacity: submitting ? 0.7 : 1,
                  }}
                >
                  {submitting ? 'Sending Brief...' : 'Start Your Project'}
                </button>

                <a
                  href={`${BRAND.whatsappUrl}?text=${encodeURIComponent("Hi MOZRELLA®, I'd like to discuss a project / book a call.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn t-micro"
                  style={{
                    flex: '0 1 auto',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '18px 28px',
                    borderRadius: '999px',
                    border: '1px solid var(--hairline-dark)',
                    backgroundColor: 'transparent',
                    color: 'var(--ink-light)',
                    textDecoration: 'none',
                  }}
                >
                  WhatsApp: {BRAND.phone} ↗
                </a>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Light Editorial Footer */}
      <footer
        className="grid-shell"
        style={{
          position: 'relative',
          backgroundColor: 'var(--surface-light)',
          paddingTop: '64px',
          paddingBottom: '44px',
          borderTop: '1px solid var(--hairline-light)',
        }}
      >
        <div className="grid-inner" style={{ position: 'relative' }}>
          <div className="hairline-bg-light">
            <div />
            <div />
            <div />
            <div />
          </div>

          <div className="grid-4" style={{ position: 'relative', zIndex: 1, gap: '28px 0' }}>
            <div className="col-span-full-sm" style={{ gridColumn: '1 / span 2', paddingRight: '16px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <BrandMark size={24} />
                <span style={{ fontWeight: 900, fontSize: '1.1rem' }}>{BRAND.legalName}</span>
              </div>
              <a
                href={`mailto:${BRAND.email}`}
                className="t-h5"
                style={{ color: 'var(--ink-dark)', textDecoration: 'none', display: 'block' }}
              >
                {BRAND.email}
              </a>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="t-body"
                style={{
                  color: 'var(--ink-muted)',
                  marginTop: '6px',
                  display: 'inline-block',
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px',
                }}
              >
                WhatsApp: {BRAND.phone}
              </a>
            </div>

            <div className="col-span-full-sm" style={{ paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <span className="t-micro" style={{ color: 'var(--ink-muted)' }}>
                (Links)
              </span>
              <a href="#work" className="t-body" style={{ color: 'var(--ink-dark)', textDecoration: 'none' }}>
                Work
              </a>
              <a href="#services" className="t-body" style={{ color: 'var(--ink-dark)', textDecoration: 'none' }}>
                Services
              </a>
              <a href="#process" className="t-body" style={{ color: 'var(--ink-dark)', textDecoration: 'none' }}>
                Process
              </a>
              <a href="#pricing" className="t-body" style={{ color: 'var(--ink-dark)', textDecoration: 'none' }}>
                Pricing
              </a>
              <a href="#contact" className="t-body" style={{ color: 'var(--ink-dark)', textDecoration: 'none' }}>
                Contact
              </a>
            </div>

            <div className="col-span-full-sm" style={{ paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <span className="t-micro" style={{ color: 'var(--ink-muted)' }}>
                (Regions &amp; Cities)
              </span>
              {[
                { label: 'India (INR)', path: 'in/web-development' },
                { label: 'United States (USD)', path: 'us/web-development' },
                { label: 'United Kingdom (GBP)', path: 'uk/web-development' },
                { label: 'UAE (AED)', path: 'ae/web-development' },
                { label: 'Lucknow · Delhi · Mumbai · Bengaluru', path: 'in/locations/lucknow' },
              ].map((item) => (
                <a
                  key={item.path}
                  href={`${import.meta.env.BASE_URL}${item.path}/`}
                  onClick={(e) => {
                    if (onOpenGeo) {
                      e.preventDefault();
                      onOpenGeo(item.path);
                    }
                  }}
                  className="t-body"
                  style={{ color: 'var(--ink-dark)', textDecoration: 'none' }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div
            style={{
              position: 'relative',
              zIndex: 1,
              marginTop: '48px',
              paddingTop: '20px',
              borderTop: '1px solid var(--hairline-light)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              color: 'var(--ink-muted)',
            }}
            className="t-micro"
          >
            <span>© {BRAND.year} {BRAND.legalName} Digital Agency.</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px' }}>
              <a
                href={`${import.meta.env.BASE_URL}privacy-policy/`}
                onClick={(e) => {
                  if (onOpenLegal) {
                    e.preventDefault();
                    onOpenLegal('privacy-policy');
                  }
                }}
                style={{ color: 'var(--ink-dark)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
              >
                Privacy Policy
              </a>
              <a
                href={`${import.meta.env.BASE_URL}terms/`}
                onClick={(e) => {
                  if (onOpenLegal) {
                    e.preventDefault();
                    onOpenLegal('terms');
                  }
                }}
                style={{ color: 'var(--ink-dark)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
              >
                Terms of Service
              </a>
              <a
                href={`${import.meta.env.BASE_URL}refund-policy/`}
                onClick={(e) => {
                  if (onOpenLegal) {
                    e.preventDefault();
                    onOpenLegal('refund-policy');
                  }
                }}
                style={{ color: 'var(--ink-dark)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
              >
                Refund Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
