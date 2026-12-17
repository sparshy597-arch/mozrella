import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Calendar, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import { MaskedReveal } from './MaskedReveal';

const BAR_HEIGHTS = [
  14, 15, 16, 17, 19, 21, 23, 26, 29, 33, 38, 44, 51, 59, 68, 78, 88, 96, 100,
];

const TOTAL_DOTS = 64; // 4 rows x 16 cols
const ACTIVE_DOTS = 40; // ~62% illuminated

export function CaseStudySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const titleX = useTransform(scrollYProgress, [0, 0.5], ['-3%', '0%']);

  return (
    <section
      ref={sectionRef}
      id="case-study"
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

        {/* Giant Dark Title with subtle horizontal scroll glide */}
        <motion.div
          style={{
            position: 'relative',
            zIndex: 1,
            paddingBottom: '64px',
            x: prefersReducedMotion ? 0 : titleX,
          }}
        >
          <MaskedReveal>
            <h2 className="t-h2-lg" style={{ color: 'var(--ink-light)' }}>
              Case Study
            </h2>
          </MaskedReveal>
        </motion.div>

        {/* Challenge Row */}
        <div
          className="grid-4"
          style={{
            position: 'relative',
            zIndex: 1,
            paddingBottom: '56px',
            borderBottom: '1px solid var(--hairline-dark)',
            gap: '20px 0',
          }}
        >
          <div className="col-hide-sm" style={{ gridColumn: '1 / span 2' }} />
          <div
            className="col-span-full-sm"
            style={{ gridColumn: '3 / span 2', paddingLeft: '16px', paddingRight: '16px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              {[0, 1, 2, 3].map((dot) => (
                <span
                  key={dot}
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: dot === 0 ? 'var(--ink-light)' : 'rgba(255,255,255,0.25)',
                  }}
                />
              ))}
              <span className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginLeft: '6px' }}>
                The Challenge
              </span>
            </div>
            <p className="t-lead" style={{ color: 'var(--ink-light)' }}>
              {BRAND.caseStudy.challenge}
            </p>
          </div>
        </div>

        {/* Solution Row */}
        <div
          className="grid-4"
          style={{
            position: 'relative',
            zIndex: 1,
            paddingTop: '56px',
            paddingBottom: '64px',
            borderBottom: '1px solid var(--hairline-dark)',
            gap: '20px 0',
          }}
        >
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 3', paddingRight: '20px' }}>
            <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginBottom: '16px' }}>
              The Solution
            </div>
            <h3 className="t-h4">
              <span style={{ color: 'var(--ink-light)' }}>{BRAND.caseStudy.solutionLight}</span>
              <span style={{ color: 'var(--ink-muted-dark)' }}>{BRAND.caseStudy.solutionMuted}</span>
            </h3>
          </div>
        </div>

        {/* Results Row with 3 Animated Visualizations */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            paddingTop: '56px',
            paddingBottom: '64px',
            borderBottom: '1px solid var(--hairline-dark)',
          }}
        >
          <div className="grid-4" style={{ marginBottom: '28px' }}>
            <div className="col-hide-sm" style={{ gridColumn: '1 / span 2' }} />
            <div
              className="col-span-full-sm"
              style={{
                gridColumn: '3 / span 2',
                paddingLeft: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              {[0, 1, 2, 3].map((dot) => (
                <span
                  key={dot}
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: dot === 2 ? 'var(--ink-light)' : 'rgba(255,255,255,0.25)',
                  }}
                />
              ))}
              <span className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginLeft: '6px' }}>
                The Results
              </span>
            </div>
          </div>

          {/* 1. Ascending Vertical Bar Chart (+277%) */}
          <div
            className="grid-4"
            style={{ alignItems: 'center', paddingBottom: '48px', gap: '20px 0' }}
          >
            <div className="col-hide-sm" style={{ gridColumn: '1 / span 2' }} />
            <div
              className="col-span-full-sm"
              style={{
                gridColumn: '3 / span 1',
                paddingLeft: '16px',
                paddingRight: '16px',
                height: '110px',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '4px',
              }}
            >
              {BAR_HEIGHTS.map((heightPct, i) => (
                <motion.div
                  key={i}
                  initial={{ scaleY: 0.08, opacity: 0.25 }}
                  whileInView={{ scaleY: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    type: 'spring',
                    bounce: 0,
                    duration: 0.55,
                    delay: i * 0.028,
                  }}
                  style={{
                    width: '3px',
                    height: `${heightPct}%`,
                    transformOrigin: 'bottom',
                    borderRadius: '2px',
                    background:
                      i > 12
                        ? 'linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.55) 100%)'
                        : 'rgba(255, 255, 255, 0.48)',
                  }}
                />
              ))}
            </div>
            <div className="col-span-full-sm" style={{ gridColumn: '4 / span 1', paddingLeft: '16px' }}>
              <span className="t-body" style={{ color: 'var(--ink-light)', fontWeight: 600 }}>
                +277%{' '}
              </span>
              <span className="t-body" style={{ color: 'var(--ink-muted-dark)' }}>
                increase in conversion rate.
              </span>
            </div>
          </div>

          {/* 2. Dot Matrix (+62%) */}
          <div
            className="grid-4"
            style={{ alignItems: 'center', paddingBottom: '48px', gap: '20px 0' }}
          >
            <div className="col-hide-sm" style={{ gridColumn: '1 / span 2' }} />
            <div
              className="col-span-full-sm"
              style={{
                gridColumn: '3 / span 1',
                paddingLeft: '16px',
                paddingRight: '16px',
                display: 'grid',
                gridTemplateColumns: 'repeat(16, minmax(0, 1fr))',
                gap: '7px',
              }}
            >
              {Array.from({ length: TOTAL_DOTS }).map((_, idx) => {
                const isLit = idx < ACTIVE_DOTS;
                return (
                  <motion.span
                    key={idx}
                    initial={{ scale: 0.5, opacity: 0.15 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.25,
                      delay: isLit ? idx * 0.012 : 0.2,
                    }}
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      backgroundColor: isLit ? '#f3f3f5' : 'rgba(255, 255, 255, 0.22)',
                    }}
                  />
                );
              })}
            </div>
            <div className="col-span-full-sm" style={{ gridColumn: '4 / span 1', paddingLeft: '16px' }}>
              <span className="t-body" style={{ color: 'var(--ink-light)', fontWeight: 600 }}>
                +62%{' '}
              </span>
              <span className="t-body" style={{ color: 'var(--ink-muted-dark)' }}>
                organic &amp; paid traffic growth.
              </span>
            </div>
          </div>

          {/* 3. Load Speed Blocks (1.4s) */}
          <div className="grid-4" style={{ alignItems: 'center', gap: '20px 0' }}>
            <div className="col-hide-sm" style={{ gridColumn: '1 / span 2' }} />
            <div
              className="col-span-full-sm"
              style={{
                gridColumn: '3 / span 1',
                paddingLeft: '16px',
                paddingRight: '16px',
                display: 'flex',
                gap: '5px',
                alignItems: 'center',
              }}
            >
              {[0, 1, 2].map((block) => (
                <motion.div
                  key={block}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    type: 'spring',
                    bounce: 0,
                    duration: 0.4,
                    delay: block * 0.1,
                  }}
                  style={{
                    width: '22px',
                    height: '26px',
                    borderRadius: '2px',
                    background: `rgba(255, 255, 255, ${0.42 + block * 0.16})`,
                  }}
                />
              ))}
            </div>
            <div className="col-span-full-sm" style={{ gridColumn: '4 / span 1', paddingLeft: '16px' }}>
              <div className="t-body" style={{ color: 'var(--ink-muted-dark)' }}>
                Load speed increase by{' '}
                <strong style={{ color: 'var(--ink-light)', fontWeight: 600 }}>3.1 seconds.</strong>
              </div>
              <div className="t-body" style={{ color: 'var(--ink-muted-dark)', marginTop: '2px' }}>
                Loading Time{' '}
                <strong style={{ color: 'var(--ink-light)', fontWeight: 600 }}>1.4 seconds.</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Client Feedback & Dual Pill CTAs */}
        <div
          className="grid-4"
          style={{ position: 'relative', zIndex: 1, paddingTop: '56px', gap: '24px 0', alignItems: 'start' }}
        >
          <div className="col-hide-sm" style={{ gridColumn: '1 / span 1' }} />
          <div
            className="col-span-full-sm"
            style={{ gridColumn: '2 / span 1', paddingLeft: '16px', paddingRight: '16px' }}
          >
            <div className="t-lead" style={{ color: 'var(--ink-light)' }}>
              Aarav Mehta
            </div>
            <div className="t-body" style={{ color: 'var(--ink-muted-dark)', marginTop: '4px' }}>
              Founder — Velora Commerce
            </div>
          </div>

          <div
            className="col-span-full-sm"
            style={{ gridColumn: '3 / span 2', paddingLeft: '16px', paddingRight: '16px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              {[0, 1, 2, 3].map((dot) => (
                <span
                  key={dot}
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: dot === 3 ? 'var(--ink-light)' : 'rgba(255,255,255,0.25)',
                  }}
                />
              ))}
              <span className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginLeft: '6px' }}>
                Client Feedback
              </span>
            </div>

            <p className="t-lead" style={{ color: 'var(--ink-light)', marginBottom: '28px' }}>
              "Mozrella didn't just rebuild our website—they rebuilt our entire growth engine. The
              speed, clarity, and paid ad performance immediately transformed our unit economics."
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a
                href="#services"
                className="tactile-btn t-micro"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '15px 24px',
                  borderRadius: '999px',
                  backgroundColor: '#f6f6f6',
                  color: 'var(--ink-dark)',
                  textDecoration: 'none',
                }}
              >
                Explore Services
                <ArrowUpRight size={15} />
              </a>
              <a
                href={`${BRAND.whatsappUrl}?text=${encodeURIComponent("Hi MOZRELLA®, I'd like to book a meeting.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn t-micro"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '15px 24px',
                  borderRadius: '999px',
                  backgroundColor: 'transparent',
                  color: 'var(--ink-light)',
                  border: '1px solid var(--hairline-dark)',
                  textDecoration: 'none',
                }}
              >
                Book A Meeting
                <Calendar size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
