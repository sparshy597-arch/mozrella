import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { MaskedReveal } from './MaskedReveal';
import { DecryptedText } from './motion/ReactBits';

const STEPS = [
  {
    num: '01',
    title: 'Discover',
    tag: 'AUDIT & DIAGNOSTICS',
    desc: 'We audit your current product, funnel, and market to pinpoint the highest-leverage bottlenecks.',
  },
  {
    num: '02',
    title: 'Strategize',
    tag: 'ARCHITECTURE & ROADMAP',
    desc: 'We define the technical architecture, ad channels, deliverables, and weekly execution milestones.',
  },
  {
    num: '03',
    title: 'Build & Execute',
    tag: 'DESIGN · CODE · MEDIA',
    desc: 'We design, ship code, configure tracking, and launch high-converting creative without agency handoff delays.',
  },
  {
    num: '04',
    title: 'Optimize & Scale',
    tag: 'CONVERSION & ROAS',
    desc: 'We track real conversion data, iterate weekly on winners, and scale what drives measurable revenue.',
  },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  });
  const railScale = useTransform(scrollYProgress, [0, 1], [0.1, 1]);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      if (v < 0.25) setActiveStep(0);
      else if (v < 0.5) setActiveStep(1);
      else if (v < 0.75) setActiveStep(2);
      else setActiveStep(3);
    });
  }, [scrollYProgress]);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="grid-shell"
      style={{
        position: 'relative',
        backgroundColor: 'var(--surface-light)',
        paddingTop: '96px',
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

        <div
          className="grid-4"
          style={{ position: 'relative', zIndex: 1, gap: '40px 0', alignItems: 'start' }}
        >
          {/* Sticky Left Column: Title + Live Scrollytelling Progress Rail */}
          <div
            className="col-span-full-sm sticky-desktop"
            style={{
              gridColumn: '1 / span 2',
              paddingRight: '28px',
            }}
          >
            <div className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '12px' }}>
              <DecryptedText text={`04 / 04 · EXECUTION ENGINE · ${STEPS[activeStep].num} / 04`} />
            </div>

            <MaskedReveal>
              <h2 className="t-h2-md" style={{ color: 'var(--ink-dark)', marginBottom: '20px' }}>
                Our Process
              </h2>
            </MaskedReveal>

            <p className="t-lead" style={{ color: 'var(--ink-muted)', maxWidth: '440px', marginBottom: '32px' }}>
              Every engagement begins with understanding the business problem,{' '}
              <span style={{ color: 'var(--ink-dark)' }}>not selling a predetermined package.</span>
            </p>

            {/* Animated Scroll-Scrubbed Progress Bar */}
            <div style={{ maxWidth: '320px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                  color: 'var(--ink-dark)',
                }}
                className="t-micro"
              >
                <span>{STEPS[activeStep].title}</span>
                <span>{STEPS[activeStep].num} / 04</span>
              </div>
              <div
                style={{
                  width: '100%',
                  height: '2px',
                  backgroundColor: 'var(--hairline-light)',
                  overflow: 'hidden',
                }}
              >
                <motion.div
                  style={{
                    height: '100%',
                    width: '100%',
                    transformOrigin: 'left',
                    scaleX: prefersReducedMotion ? 1 : railScale,
                    background: 'linear-gradient(90deg, var(--ink-dark), var(--prism-cobalt))',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right Scrolling Chapters */}
          <div
            className="col-span-full-sm"
            style={{
              gridColumn: '3 / span 2',
              paddingLeft: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            {STEPS.map((step, idx) => {
              const isFocused = activeStep === idx;
              return (
                <motion.div
                  key={step.num}
                  initial={prefersReducedMotion ? undefined : { opacity: 0.45, y: 24 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.45 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    borderTop: '1px solid var(--hairline-light)',
                    borderBottom: idx === STEPS.length - 1 ? '1px solid var(--hairline-light)' : 'none',
                    padding: '32px 20px',
                    backgroundColor: isFocused ? 'rgba(11, 16, 27, 0.035)' : 'transparent',
                    transition: 'background-color 300ms ease',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '16px',
                    }}
                  >
                    <span
                      className="t-micro"
                      style={{ color: isFocused ? 'var(--ink-dark)' : 'var(--ink-muted)' }}
                    >
                      {step.num} — {step.tag}
                    </span>
                    <span
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        backgroundColor: isFocused ? 'var(--ink-dark)' : 'var(--hairline-light)',
                        transition: 'background-color 250ms ease',
                      }}
                    />
                  </div>
                  <h3 className="t-h4" style={{ color: 'var(--ink-dark)', marginBottom: '10px' }}>
                    {step.title}
                  </h3>
                  <p className="t-lead" style={{ color: 'var(--ink-muted)', maxWidth: '520px' }}>
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
