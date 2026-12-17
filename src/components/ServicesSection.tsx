import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import { SERVICE_DETAILS } from '../data/servicesData';
import { MaskedReveal } from './MaskedReveal';

interface ServicesSectionProps {
  onOpenService: (slug: string) => void;
}

export function ServicesSection({ onOpenService }: ServicesSectionProps) {
  const [openIndex, setOpenIndex] = useState<string | null>('01');

  return (
    <section
      id="services"
      className="grid-shell"
      style={{
        position: 'relative',
        backgroundColor: 'var(--surface-light)',
        paddingTop: '80px',
        paddingBottom: '88px',
      }}
    >
      <div className="grid-inner" style={{ position: 'relative' }}>
        <div className="hairline-bg-light">
          <div />
          <div />
          <div />
          <div />
        </div>

        {/* Asymmetric Split Header */}
        <div
          className="grid-4"
          style={{ position: 'relative', zIndex: 1, paddingBottom: '44px', gap: '24px 0', alignItems: 'start' }}
        >
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 2', paddingRight: '16px' }}>
            <MaskedReveal>
              <h2 className="t-h2-md" style={{ color: 'var(--ink-dark)' }}>
                Services
              </h2>
            </MaskedReveal>
          </div>

          <div className="col-span-full-sm" style={{ gridColumn: '3 / span 2', paddingLeft: '16px', paddingRight: '16px' }}>
            <p className="t-h5">
              <span style={{ color: 'var(--ink-dark)' }}>{BRAND.servicesLeadDark}</span>
              <span style={{ color: 'var(--ink-muted)' }}>{BRAND.servicesLeadMuted}</span>
            </p>
          </div>
        </div>

        {/* Sub-table bar */}
        <div
          className="grid-4"
          style={{
            position: 'relative',
            zIndex: 1,
            borderTop: '1px solid var(--hairline-light)',
            borderBottom: '1px solid var(--hairline-light)',
            marginBottom: '28px',
          }}
        >
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 2' }}>
            {BRAND.servicesSummary.map((line, i) => (
              <div
                key={line}
                className="t-micro"
                style={{
                  padding: '12px 16px 12px 0',
                  borderTop: i > 0 ? '1px solid var(--hairline-light)' : 'none',
                  color: 'var(--ink-dark)',
                }}
              >
                {line}
              </div>
            ))}
          </div>

          <div
            className="col-span-full-sm"
            style={{
              gridColumn: '3 / span 2',
              padding: '12px 16px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-start',
            }}
          >
            <span className="t-micro" style={{ color: 'var(--ink-muted)' }}>
              Last Updated
            </span>
            <span className="t-lead" style={{ color: 'var(--ink-dark)', marginTop: '4px' }}>
              {BRAND.year}
            </span>
          </div>
        </div>

        {/* 6 Full-width Bordered Accordion Rows */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          {BRAND.services.map((service) => {
            const isOpen = openIndex === service.index;
            return (
              <div
                key={service.index}
                style={{
                  borderTop: '1px solid var(--hairline-light)',
                  borderBottom: '1px solid var(--hairline-light)',
                  marginTop: '-1px',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : service.index)}
                  aria-expanded={isOpen}
                  className="grid-4 tactile-btn"
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    padding: '26px 0',
                    textAlign: 'left',
                    alignItems: 'center',
                  }}
                >
                  <span
                    className="t-micro"
                    style={{ gridColumn: '1 / span 1', color: 'var(--ink-muted)', paddingRight: '12px' }}
                  >
                    {service.index}
                  </span>

                  <span
                    className="t-h4"
                    style={{ gridColumn: '2 / span 2', color: 'var(--ink-dark)', paddingLeft: '12px' }}
                  >
                    {service.title}
                  </span>

                  <span
                    style={{
                      gridColumn: '4 / span 1',
                      display: 'flex',
                      justifyContent: 'flex-end',
                      paddingRight: '12px',
                      color: 'var(--ink-dark)',
                    }}
                  >
                    {isOpen ? <Minus size={22} /> : <Plus size={22} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="grid-4" style={{ paddingBottom: '26px' }}>
                        <div className="col-hide-sm" style={{ gridColumn: '1 / span 1' }} />
                        <div
                          className="col-span-full-sm"
                          style={{
                            gridColumn: '2 / span 2',
                            paddingLeft: '12px',
                            maxWidth: '580px',
                          }}
                        >
                          <p className="t-body" style={{ color: 'var(--ink-muted)' }}>
                            {service.details}
                          </p>
                          {(() => {
                            const matched = SERVICE_DETAILS.find((s) => s.index === service.index);
                            if (!matched) return null;
                            return (
                              <a
                                href={`${import.meta.env.BASE_URL}services/${matched.slug}/`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  onOpenService(matched.slug);
                                }}
                                className="tactile-btn t-micro"
                                style={{
                                  marginTop: '14px',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '6px',
                                  color: 'var(--ink-dark)',
                                  textDecoration: 'underline',
                                  textUnderlineOffset: '3px',
                                }}
                              >
                                Explore {service.title} deliverables <ArrowUpRight size={14} />
                              </a>
                            );
                          })()}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
