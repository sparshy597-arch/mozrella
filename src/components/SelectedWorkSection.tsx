import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDY_DETAILS } from '../data/servicesData';
import { MaskedReveal } from './MaskedReveal';
import { DecryptedText, SpotlightCard } from './motion/ReactBits';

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
  const xTranslate = useTransform(scrollYProgress, [0, 1], ['0%', '-56%']);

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
          <div style={{ paddingBottom: '32px' }}>
            <MaskedReveal>
              <h2 className="t-h2-lg" style={{ color: 'var(--ink-dark)' }}>
                Selected Work
              </h2>
            </MaskedReveal>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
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
        height: '220vh',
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
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <div className="grid-inner" style={{ width: '100%', position: 'relative' }}>
          {/* Header Row */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginBottom: '36px',
            }}
          >
            <div>
              <div className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '8px' }}>
                <DecryptedText text="03 / 04 · HORIZONTAL CASE ARCHIVE" />
              </div>
              <MaskedReveal>
                <h2 className="t-h2-md" style={{ color: 'var(--ink-dark)' }}>
                  Selected Work
                </h2>
              </MaskedReveal>
            </div>
            <div className="t-micro" style={{ color: 'var(--ink-dark)' }}>
              0{activeSlide + 1} / 03 — SCROLL TO ADVANCE
            </div>
          </div>

          {/* Horizontal Scrubbed Track */}
          <motion.div
            style={{
              x: xTranslate,
              display: 'flex',
              gap: '28px',
              width: 'max-content',
            }}
          >
            {CASE_STUDY_DETAILS.map((proj) => (
              <SpotlightCard
                key={proj.slug}
                style={{
                  width: 'min(760px, 68vw)',
                  backgroundColor: 'var(--surface-dark)',
                  color: 'var(--ink-light)',
                  border: '1px solid var(--hairline-light)',
                  padding: 'clamp(28px, 3.5vw, 48px)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '380px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="t-micro" style={{ color: 'var(--ink-muted-dark)' }}>
                    {proj.index} · {proj.label}
                  </span>
                  <span className="t-micro" style={{ color: 'var(--ink-muted-dark)' }}>
                    {proj.timeline}
                  </span>
                </div>

                <div>
                  <h3 className="t-h3" style={{ color: 'var(--ink-light)', marginBottom: '14px' }}>
                    {proj.name}
                  </h3>
                  <p className="t-lead" style={{ color: 'var(--ink-muted-dark)', maxWidth: '580px' }}>
                    {proj.overview}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    borderTop: '1px solid var(--hairline-dark)',
                    paddingTop: '20px',
                    gap: '16px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div className="t-micro" style={{ color: 'var(--ink-muted-dark)' }}>
                      {proj.beforeAfter[0].metric}
                    </div>
                    <div className="t-h5" style={{ color: 'var(--ink-light)', marginTop: '4px' }}>
                      {proj.beforeAfter[0].after}
                    </div>
                  </div>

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
                      padding: '12px 20px',
                      borderRadius: '999px',
                      backgroundColor: '#f6f6f6',
                      color: 'var(--ink-dark)',
                      textDecoration: 'none',
                    }}
                  >
                    Open Case Study <ArrowUpRight size={15} />
                  </a>
                </div>
              </SpotlightCard>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
