import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import { SERVICE_DETAILS } from '../data/servicesData';
import { MaskedReveal } from './MaskedReveal';
import { Magnet, SpotlightCard } from './motion/ReactBits';

interface ServicesSectionProps {
  onOpenService: (slug: string) => void;
}

const EASE_FLUID = [0.22, 1, 0.36, 1] as const;

export function ServicesSection({ onOpenService }: ServicesSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeService = SERVICE_DETAILS[activeIdx];

  return (
    <section
      id="services"
      className="grid-shell"
      style={{
        position: 'relative',
        backgroundColor: 'var(--surface-light)',
        paddingTop: '88px',
        paddingBottom: '96px',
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

        {/* Header */}
        <div
          className="grid-4"
          style={{ position: 'relative', zIndex: 1, paddingBottom: '48px', gap: '20px 0', alignItems: 'end' }}
        >
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 2', paddingRight: '16px' }}>
            <MaskedReveal>
              <h2 className="t-h2-md" style={{ color: 'var(--ink-dark)' }}>
                Services
              </h2>
            </MaskedReveal>
          </div>
          <div className="col-span-full-sm" style={{ gridColumn: '3 / span 2', paddingLeft: '16px' }}>
            <p className="t-h5">
              <span style={{ color: 'var(--ink-dark)' }}>{BRAND.servicesLeadDark}</span>
              <span style={{ color: 'var(--ink-muted)' }}>{BRAND.servicesLeadMuted}</span>
            </p>
          </div>
        </div>

        {/* Editorial Index (Left 2 cols) + Smooth Crossfade Detail Panel (Right 2 cols) */}
        <div
          className="grid-4"
          style={{ position: 'relative', zIndex: 1, gap: '32px 0', alignItems: 'start' }}
        >
          {/* Left: 6 Numbered Editorial Index Rows with Sliding Spring Highlight */}
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 2', paddingRight: '20px' }}>
            {SERVICE_DETAILS.map((svc, idx) => {
              const active = idx === activeIdx;
              return (
                <div
                  key={svc.slug}
                  style={{
                    position: 'relative',
                    borderTop: '1px solid var(--hairline-light)',
                    borderBottom:
                      idx === SERVICE_DETAILS.length - 1 ? '1px solid var(--hairline-light)' : 'none',
                  }}
                >
                  {active && (
                    <motion.div
                      layoutId="active-service-row"
                      transition={{ type: 'spring', bounce: 0, duration: 0.34 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundColor: 'rgba(11, 16, 27, 0.045)',
                        borderLeft: '2px solid var(--ink-dark)',
                        pointerEvents: 'none',
                      }}
                    />
                  )}

                  <button
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className="tactile-btn"
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      padding: '22px 14px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      textAlign: 'left',
                      gap: '12px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: '16px',
                        transform: active ? 'translateX(6px)' : 'translateX(0px)',
                        transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    >
                      <span
                        className="t-micro"
                        style={{
                          color: active ? 'var(--ink-dark)' : 'var(--ink-muted)',
                          transition: 'color 220ms ease',
                        }}
                      >
                        {svc.index}
                      </span>
                      <span
                        className="t-h5"
                        style={{
                          color: active ? 'var(--ink-dark)' : 'var(--ink-muted)',
                          transition: 'color 220ms ease',
                        }}
                      >
                        {svc.title}
                      </span>
                    </div>
                    <ArrowRight
                      size={18}
                      style={{
                        color: active ? 'var(--ink-dark)' : 'var(--ink-muted)',
                        transform: active ? 'translateX(0px)' : 'translateX(-6px)',
                        opacity: active ? 1 : 0.4,
                        transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease, color 220ms ease',
                      }}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Dark Card (stays mounted; inner content crossfades smoothly) */}
          <div
            className="col-span-full-sm sticky-desktop"
            style={{
              gridColumn: '3 / span 2',
              paddingLeft: '16px',
            }}
          >
            <SpotlightCard
              style={{
                backgroundColor: 'var(--surface-dark)',
                color: 'var(--ink-light)',
                padding: 'clamp(28px, 3.5vw, 44px)',
                border: '1px solid var(--hairline-light)',
                minHeight: '390px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeService.slug}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASE_FLUID }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    flex: 1,
                    gap: '24px',
                  }}
                >
                  <div>
                    <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginBottom: '12px' }}>
                      {activeService.index} · {activeService.subtags.join(' · ')}
                    </div>
                    <h3 className="t-h4" style={{ color: 'var(--ink-light)', marginBottom: '14px' }}>
                      {activeService.headline}
                    </h3>
                    <p className="t-body" style={{ color: 'var(--ink-muted-dark)', marginBottom: '22px' }}>
                      {activeService.problem}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {activeService.stack.map((tech) => (
                        <span
                          key={tech}
                          className="t-micro"
                          style={{
                            padding: '6px 12px',
                            border: '1px solid var(--hairline-dark)',
                            color: 'var(--ink-light)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Magnet>
                      <a
                        href={`${import.meta.env.BASE_URL}services/${activeService.slug}/`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenService(activeService.slug);
                        }}
                        className="tactile-btn t-micro"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '13px 22px',
                          borderRadius: '999px',
                          backgroundColor: '#f6f6f6',
                          color: 'var(--ink-dark)',
                          textDecoration: 'none',
                        }}
                      >
                        Explore {activeService.title} <ArrowUpRight size={15} />
                      </a>
                    </Magnet>
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
