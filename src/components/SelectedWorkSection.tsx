import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDY_DETAILS } from '../data/servicesData';
import { DecryptedText, Magnet, SpotlightCard } from './motion/ReactBits';

interface SelectedWorkSectionProps {
  onOpenCaseStudy: (slug: string) => void;
}

export function SelectedWorkSection({ onOpenCaseStudy }: SelectedWorkSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 810 : true
  );
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 810px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const xTranslate = useTransform(scrollYProgress, [0, 1], ['0%', '-52%']);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      if (v < 0.34) setActiveSlide(0);
      else if (v < 0.68) setActiveSlide(1);
      else setActiveSlide(2);
    });
  }, [scrollYProgress]);

  if (!isDesktop || prefersReducedMotion) {
    return (
      <section
        id="work"
        className="grid-shell"
        style={{
          position: 'relative',
          backgroundColor: 'var(--surface-light)',
          paddingTop: '72px',
          paddingBottom: '72px',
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

          <div style={{ position: 'relative', zIndex: 1, paddingBottom: '32px' }}>
            <div className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '8px' }}>
              03 / 04 · SELECTED WORK
            </div>
            <h2 className="t-h2-md" style={{ color: 'var(--ink-dark)' }}>
              Selected Work
            </h2>
          </div>

          <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {CASE_STUDY_DETAILS.map((proj) => (
              <div
                key={proj.slug}
                style={{
                  border: '1px solid var(--hairline-light)',
                  backgroundColor: 'var(--surface-dark)',
                  color: 'var(--ink-light)',
                  padding: '28px',
                }}
              >
                <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginBottom: '8px' }}>
                  {proj.index} · {proj.label}
                </div>
                <h3 className="t-h4" style={{ marginBottom: '10px' }}>
                  {proj.name}
                </h3>
                <p className="t-body" style={{ color: 'var(--ink-muted-dark)', marginBottom: '18px' }}>
                  {proj.overview}
                </p>
                <a
                  href={`${import.meta.env.BASE_URL}work/${proj.slug}/`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenCaseStudy(proj.slug);
                  }}
                  className="t-micro"
                  style={{ color: 'var(--ink-light)', textDecoration: 'underline' }}
                >
                  Open Case Study ↗
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={trackRef}
      id="work"
      style={{
        position: 'relative',
        height: '200vh',
        backgroundColor: 'var(--surface-light)',
        borderTop: '1px solid var(--hairline-light)',
      }}
    >
      <div
        className="grid-shell"
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'hidden',
          paddingTop: '88px',
          paddingBottom: '40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div
          className="grid-inner"
          style={{
            width: '100%',
            height: '100%',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Persistent 4-Column Hairline Grid */}
          <div className="hairline-bg-light">
            <div />
            <div />
            <div />
            <div />
          </div>

          {/* Header Row aligned to 4-Column Grid */}
          <div
            className="grid-4"
            style={{
              position: 'relative',
              zIndex: 1,
              alignItems: 'end',
              paddingBottom: '20px',
              borderBottom: '1px solid var(--hairline-light)',
            }}
          >
            <div style={{ gridColumn: '1 / span 2', paddingRight: '16px' }}>
              <div className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '8px' }}>
                <DecryptedText text="03 / 04 · HORIZONTAL CASE ARCHIVE" />
              </div>
              <h2 className="t-h2-md" style={{ color: 'var(--ink-dark)' }}>
                Selected Work
              </h2>
            </div>

            <div
              style={{
                gridColumn: '3 / span 2',
                paddingLeft: '16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                {CASE_STUDY_DETAILS.map((p, idx) => (
                  <span
                    key={p.slug}
                    className="t-micro"
                    style={{
                      color: activeSlide === idx ? 'var(--ink-dark)' : 'var(--ink-muted)',
                      borderBottom: activeSlide === idx ? '1px solid var(--ink-dark)' : '1px solid transparent',
                      paddingBottom: '2px',
                      transition: 'color 200ms ease',
                    }}
                  >
                    {p.index} {p.name}
                  </span>
                ))}
              </div>
              <div
                style={{
                  width: '220px',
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
                    scaleX: progressScale,
                    backgroundColor: 'var(--ink-dark)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Horizontal Scrubbed Track */}
          <div style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', alignItems: 'center' }}>
            <motion.div
              style={{
                x: xTranslate,
                display: 'flex',
                gap: '24px',
                width: 'max-content',
              }}
            >
              {CASE_STUDY_DETAILS.map((proj, idx) => {
                const isActive = activeSlide === idx;
                return (
                  <motion.div
                    key={proj.slug}
                    animate={{
                      scale: isActive ? 1 : 0.96,
                      opacity: isActive ? 1 : 0.78,
                    }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <SpotlightCard
                      style={{
                        width: 'min(740px, 64vw)',
                        backgroundColor: 'var(--surface-dark)',
                        color: 'var(--ink-light)',
                        border: '1px solid var(--hairline-dark)',
                        padding: 'clamp(28px, 3vw, 42px)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        minHeight: '390px',
                        gap: '24px',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span className="t-micro" style={{ color: 'var(--ink-muted-dark)' }}>
                          {proj.index} · {proj.label}
                        </span>
                        <span
                          className="t-micro"
                          style={{
                            padding: '5px 10px',
                            border: '1px solid var(--hairline-dark)',
                            color: 'var(--ink-light)',
                          }}
                        >
                          {proj.timeline}
                        </span>
                      </div>

                      <div>
                        <h3 className="t-h3" style={{ color: 'var(--ink-light)', marginBottom: '12px' }}>
                          {proj.name}
                        </h3>
                        <p className="t-lead" style={{ color: 'var(--ink-muted-dark)', maxWidth: '580px' }}>
                          {proj.overview}
                        </p>
                      </div>

                      {/* Stack + Before/After + CTA */}
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-end',
                          borderTop: '1px solid var(--hairline-dark)',
                          paddingTop: '20px',
                          gap: '20px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap' }}>
                          {proj.beforeAfter.slice(0, 2).map((m) => (
                            <div key={m.metric}>
                              <div className="t-micro" style={{ color: 'var(--ink-muted-dark)' }}>
                                {m.metric}
                              </div>
                              <div className="t-h5" style={{ color: 'var(--ink-light)', marginTop: '4px' }}>
                                {m.after}
                              </div>
                            </div>
                          ))}
                        </div>

                        <Magnet>
                          <a
                            href={`${import.meta.env.BASE_URL}work/${proj.slug}/`}
                            onClick={(e) => {
                              e.preventDefault();
                              onOpenCaseStudy(proj.slug);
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
                            Open Case Study <ArrowUpRight size={15} />
                          </a>
                        </Magnet>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
