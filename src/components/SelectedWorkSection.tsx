import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDY_DETAILS } from '../data/servicesData';
import { MaskedReveal } from './MaskedReveal';

interface SelectedWorkSectionProps {
  onOpenCaseStudy: (slug: string) => void;
}

export function SelectedWorkSection({ onOpenCaseStudy }: SelectedWorkSectionProps) {
  return (
    <section
      id="work"
      className="grid-shell"
      style={{
        position: 'relative',
        backgroundColor: 'var(--surface-light)',
        paddingTop: '80px',
        paddingBottom: '88px',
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
          style={{ position: 'relative', zIndex: 1, paddingBottom: '44px', gap: '20px 0', alignItems: 'end' }}
        >
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 3' }}>
            <MaskedReveal>
              <h2 className="t-h2-lg" style={{ color: 'var(--ink-dark)' }}>
                Selected Work
              </h2>
            </MaskedReveal>
          </div>
          <div
            className="col-span-full-sm"
            style={{ gridColumn: '4 / span 1', paddingLeft: '16px', textAlign: 'right' }}
          >
            <div className="t-micro" style={{ color: 'var(--ink-muted)' }}>
              3 selected engagements
            </div>
            <a
              href="#case-study"
              className="t-micro"
              style={{
                color: 'var(--ink-dark)',
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
              }}
            >
              View case study
            </a>
          </div>
        </div>

        {/* 3 Horizontal 4-Column Project Rows */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          {CASE_STUDY_DETAILS.map((proj, idx) => (
            <motion.div
              key={proj.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="grid-4"
              style={{
                borderTop: '1px solid var(--hairline-light)',
                borderBottom: '1px solid var(--hairline-light)',
                marginTop: '-1px',
                padding: '32px 0',
                gap: '20px 0',
                alignItems: 'center',
              }}
            >
              {/* Col 1: Title & Category */}
              <div className="col-span-full-sm" style={{ gridColumn: '1 / span 1', paddingRight: '16px' }}>
                <div className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '6px' }}>
                  {proj.index} · {proj.category}
                </div>
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(proj.slug)}
                  className="tactile-btn t-h4"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    padding: 0,
                    textAlign: 'left',
                    color: 'var(--ink-dark)',
                  }}
                >
                  {proj.name}
                </button>
              </div>

              {/* Col 2-3: Scope & Measurable Outcome */}
              <div
                className="col-span-full-sm"
                style={{ gridColumn: '2 / span 2', paddingLeft: '16px', paddingRight: '16px' }}
              >
                <div className="t-lead" style={{ color: 'var(--ink-dark)' }}>
                  {proj.beforeAfter[0].metric}: {proj.beforeAfter[0].after}
                </div>
                <div className="t-body" style={{ color: 'var(--ink-muted)', marginTop: '6px' }}>
                  {proj.label} · {proj.stack.slice(0, 3).join(' · ')}
                </div>
              </div>

              {/* Col 4: Timeline & Link */}
              <div
                className="col-span-full-sm"
                style={{
                  gridColumn: '4 / span 1',
                  paddingLeft: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-end',
                  gap: '12px',
                }}
              >
                <a
                  href={`${import.meta.env.BASE_URL}work/${proj.slug}/`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenCaseStudy(proj.slug);
                  }}
                  aria-label={`View ${proj.name} case study`}
                  className="tactile-btn"
                  style={{
                    color: 'var(--ink-dark)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <ArrowUpRight size={20} />
                </a>
                <div style={{ textAlign: 'right' }}>
                  <div className="t-micro" style={{ color: 'var(--ink-muted)' }}>
                    Delivery
                  </div>
                  <div className="t-body" style={{ color: 'var(--ink-dark)', fontWeight: 500 }}>
                    {proj.timeline}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
