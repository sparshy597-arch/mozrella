import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { CaseStudyDetail } from '../data/servicesData';
import { trackEvent } from '../utils/analytics';

interface CaseStudyDetailViewProps {
  project: CaseStudyDetail;
  onBack: () => void;
  onDiscussSimilar: (contactChip: string) => void;
}

export function CaseStudyDetailView({
  project,
  onBack,
  onDiscussSimilar,
}: CaseStudyDetailViewProps) {
  useEffect(() => {
    trackEvent('case_study_view', { project_slug: project.slug, project_name: project.name });
  }, [project.slug, project.name]);
  return (
    <article
      className="grid-shell"
      style={{
        position: 'relative',
        backgroundColor: 'var(--surface-dark)',
        color: 'var(--ink-light)',
        paddingTop: '112px',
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

        {/* Back & Breadcrumb */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: '36px',
            borderBottom: '1px solid var(--hairline-dark)',
          }}
        >
          <button
            type="button"
            onClick={onBack}
            className="tactile-btn t-micro"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'transparent',
              border: 'none',
              padding: 0,
              color: 'var(--ink-light)',
            }}
          >
            <ArrowLeft size={15} /> Back to MOZRELLA®
          </button>

          <span className="t-micro" style={{ color: 'var(--ink-muted-dark)' }}>
            {project.label}
          </span>
        </div>

        {/* Hero */}
        <div
          className="grid-4"
          style={{
            position: 'relative',
            zIndex: 1,
            paddingTop: '48px',
            paddingBottom: '56px',
            borderBottom: '1px solid var(--hairline-dark)',
            gap: '24px 0',
          }}
        >
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 3', paddingRight: '20px' }}>
            <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginBottom: '12px' }}>
              CASE STUDY {project.index} · {project.timeline}
            </div>
            <h1 className="t-h2-lg" style={{ color: 'var(--ink-light)' }}>
              {project.name}
            </h1>
            <p className="t-lead" style={{ color: 'var(--ink-muted-dark)', marginTop: '20px', maxWidth: '640px' }}>
              {project.overview}
            </p>
          </div>
        </div>

        {/* Challenge & Strategy */}
        <div
          className="grid-4"
          style={{
            position: 'relative',
            zIndex: 1,
            paddingTop: '56px',
            paddingBottom: '56px',
            borderBottom: '1px solid var(--hairline-dark)',
            gap: '24px 0',
          }}
        >
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 2', paddingRight: '24px' }}>
            <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginBottom: '12px' }}>
              Challenge
            </div>
            <p className="t-lead" style={{ color: 'var(--ink-light)' }}>
              {project.challenge}
            </p>
          </div>

          <div className="col-span-full-sm" style={{ gridColumn: '3 / span 2', paddingLeft: '16px' }}>
            <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginBottom: '12px' }}>
              Strategy
            </div>
            <p className="t-lead" style={{ color: 'var(--ink-light)' }}>
              {project.strategy}
            </p>
          </div>
        </div>

        {/* Execution & Tech Stack */}
        <div
          className="grid-4"
          style={{
            position: 'relative',
            zIndex: 1,
            paddingTop: '56px',
            paddingBottom: '56px',
            borderBottom: '1px solid var(--hairline-dark)',
            gap: '24px 0',
          }}
        >
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 2', paddingRight: '24px' }}>
            <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginBottom: '14px' }}>
              Execution
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {project.execution.map((step) => (
                <div key={step} className="t-body" style={{ display: 'flex', gap: '10px', color: 'var(--ink-light)' }}>
                  <Check size={16} style={{ marginTop: '2px', flexShrink: 0, color: 'var(--status-lime)' }} />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-full-sm" style={{ gridColumn: '3 / span 2', paddingLeft: '16px' }}>
            <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginBottom: '14px' }}>
              Technology Stack
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="t-micro"
                  style={{
                    padding: '8px 14px',
                    border: '1px solid var(--hairline-dark)',
                    color: 'var(--ink-light)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Before vs After Outcome + CTA */}
        <div
          className="grid-4"
          style={{
            position: 'relative',
            zIndex: 1,
            paddingTop: '56px',
            gap: '24px 0',
            alignItems: 'center',
          }}
        >
          {project.beforeAfter.map((row) => (
            <div key={row.metric} style={{ paddingRight: '16px' }}>
              <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginBottom: '8px' }}>
                {row.metric}
              </div>
              <div className="t-h4" style={{ color: 'var(--ink-light)' }}>
                {row.after}
              </div>
              <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginTop: '4px' }}>
                Before: {row.before}
              </div>
            </div>
          ))}

          <div style={{ paddingLeft: '16px', display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => {
                trackEvent('contact_cta_click', { source: `case_study_${project.slug}` });
                onDiscussSimilar(project.contactChip);
              }}
              className="tactile-btn t-micro"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '15px 24px',
                borderRadius: '999px',
                border: 'none',
                backgroundColor: '#f6f6f6',
                color: 'var(--ink-dark)',
              }}
            >
              Discuss a similar project <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
