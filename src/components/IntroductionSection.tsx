import { motion } from 'motion/react';
import { BRAND } from '../config/brand';
import { MaskedReveal } from './MaskedReveal';

const CHRONICLE_BEATS = [
  {
    code: '01 · TECHNOLOGY',
    text: 'Custom React, Next.js, and SaaS platforms engineered with sub-2-second load budgets and clean architecture.',
  },
  {
    code: '02 · DESIGN',
    text: 'Editorial interfaces and conversion-focused systems that earn immediate authority in competitive markets.',
  },
  {
    code: '03 · GROWTH',
    text: 'Meta & Google performance ads, technical SEO, and AI lead automation tied directly to revenue.',
  },
];

export function IntroductionSection() {
  return (
    <section
      id="intro"
      className="grid-shell"
      style={{
        position: 'relative',
        backgroundColor: 'var(--surface-light)',
        paddingTop: '80px',
        paddingBottom: '80px',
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

        {/* Pinned Split-Screen Chronicle */}
        <div
          className="grid-4"
          style={{ position: 'relative', zIndex: 1, paddingBottom: '72px', gap: '32px 0', alignItems: 'start' }}
        >
          {/* Sticky Left Statement */}
          <div
            className="col-span-full-sm"
            style={{
              gridColumn: '1 / span 2',
              paddingRight: '28px',
              position: 'sticky',
              top: '96px',
            }}
          >
            <span className="t-micro" style={{ color: 'var(--ink-muted)', display: 'block', marginBottom: '14px' }}>
              02 / 04 · THE CHRONICLE
            </span>
            <MaskedReveal>
              <h2 className="t-h3" style={{ color: 'var(--ink-dark)' }}>
                {BRAND.introStatement}
              </h2>
            </MaskedReveal>
          </div>

          {/* Right Scrolling 3-Beat Narrative */}
          <div
            className="col-span-full-sm"
            style={{
              gridColumn: '3 / span 2',
              paddingLeft: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '32px',
            }}
          >
            {CHRONICLE_BEATS.map((beat, idx) => (
              <motion.div
                key={beat.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  borderTop: '1px solid var(--hairline-light)',
                  paddingTop: '20px',
                }}
              >
                <div className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '8px' }}>
                  {beat.code}
                </div>
                <p className="t-lead" style={{ color: 'var(--ink-dark)' }}>
                  {beat.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom 3-column Bordered KPI Grid */}
        <div
          className="grid-4"
          style={{
            position: 'relative',
            zIndex: 1,
            borderTop: '1px solid var(--hairline-light)',
            borderBottom: '1px solid var(--hairline-light)',
          }}
        >
          {BRAND.kpis.map((kpi) => (
            <div
              key={kpi.label}
              style={{
                padding: '22px 18px 28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '180px',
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
                        dot === kpi.activeDot ? 'var(--ink-dark)' : 'rgba(11, 16, 27, 0.22)',
                    }}
                  />
                ))}
              </div>

              <div>
                <div className="t-h4" style={{ color: 'var(--ink-dark)' }}>
                  {kpi.value}
                </div>
                <div className="t-micro" style={{ color: 'var(--ink-muted)', marginTop: '6px' }}>
                  {kpi.label}
                </div>
              </div>
            </div>
          ))}
          <div className="col-hide-sm" />
        </div>
      </div>
    </section>
  );
}
