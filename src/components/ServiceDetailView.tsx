import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { ServiceDetail } from '../data/servicesData';
import { trackEvent } from '../utils/analytics';

interface ServiceDetailViewProps {
  service: ServiceDetail;
  onBack: () => void;
  onOpenCaseStudy: (slug: string) => void;
  onStartProject: (contactChip: string) => void;
}

export function ServiceDetailView({
  service,
  onBack,
  onOpenCaseStudy,
  onStartProject,
}: ServiceDetailViewProps) {
  useEffect(() => {
    trackEvent('service_page_view', { service_slug: service.slug, service_title: service.title });
  }, [service.slug, service.title]);
  return (
    <article
      className="grid-shell"
      style={{
        position: 'relative',
        backgroundColor: 'var(--surface-light)',
        paddingTop: '112px',
        paddingBottom: '96px',
      }}
    >
      <div className="grid-inner" style={{ position: 'relative' }}>
        <div className="hairline-bg-light">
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
            borderBottom: '1px solid var(--hairline-light)',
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
              color: 'var(--ink-dark)',
            }}
          >
            <ArrowLeft size={15} /> Back to MOZRELLA®
          </button>

          <span className="t-micro" style={{ color: 'var(--ink-muted)' }}>
            MOZRELLA / SERVICES / {service.index}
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
            borderBottom: '1px solid var(--hairline-light)',
            gap: '24px 0',
          }}
        >
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 3', paddingRight: '20px' }}>
            <div className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '12px' }}>
              {service.title}
            </div>
            <h1 className="t-h2-md" style={{ color: 'var(--ink-dark)' }}>
              {service.headline}
            </h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '24px' }}>
              {service.subtags.map((tag) => (
                <span
                  key={tag}
                  className="t-micro"
                  style={{
                    padding: '8px 14px',
                    borderRadius: '999px',
                    border: '1px solid var(--hairline-light)',
                    color: 'var(--ink-dark)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div
            className="col-span-full-sm"
            style={{
              gridColumn: '4 / span 1',
              paddingLeft: '16px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              alignItems: 'flex-start',
            }}
          >
            <button
              type="button"
              onClick={() => {
                trackEvent('contact_cta_click', { source: `service_${service.slug}` });
                onStartProject(service.contactChip);
              }}
              className="tactile-btn t-micro"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '15px 22px',
                borderRadius: '999px',
                border: 'none',
                backgroundColor: 'var(--ink-dark)',
                color: 'var(--ink-light)',
              }}
            >
              Discuss your project <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        {/* Business Problem & Deliverables */}
        <div
          className="grid-4"
          style={{
            position: 'relative',
            zIndex: 1,
            paddingTop: '56px',
            paddingBottom: '56px',
            borderBottom: '1px solid var(--hairline-light)',
            gap: '24px 0',
          }}
        >
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 2', paddingRight: '24px' }}>
            <div className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '12px' }}>
              The Business Problem
            </div>
            <p className="t-h5" style={{ color: 'var(--ink-dark)' }}>
              {service.problem}
            </p>
          </div>

          <div className="col-span-full-sm" style={{ gridColumn: '3 / span 2', paddingLeft: '16px' }}>
            <div className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '14px' }}>
              What We Deliver
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {service.deliverables.map((item) => (
                <div key={item} className="t-body" style={{ display: 'flex', gap: '10px', color: 'var(--ink-dark)' }}>
                  <Check size={16} style={{ marginTop: '2px', flexShrink: 0 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '20px' }}>
              {service.stack.map((tech) => (
                <span
                  key={tech}
                  className="t-micro"
                  style={{ color: 'var(--ink-muted)', padding: '5px 10px', border: '1px solid var(--hairline-light)' }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Approach & Related Case Study */}
        <div
          className="grid-4"
          style={{
            position: 'relative',
            zIndex: 1,
            paddingTop: '56px',
            paddingBottom: '56px',
            borderBottom: '1px solid var(--hairline-light)',
            gap: '24px 0',
          }}
        >
          {service.approach.map((step) => (
            <div key={step.step} style={{ paddingRight: '16px' }}>
              <div className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '8px' }}>
                {step.step}
              </div>
              <p className="t-body" style={{ color: 'var(--ink-dark)' }}>
                {step.detail}
              </p>
            </div>
          ))}

          <div style={{ paddingLeft: '16px' }}>
            <div className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '8px' }}>
              Relevant Work
            </div>
            <button
              type="button"
              onClick={() => onOpenCaseStudy(service.relatedCaseStudySlug)}
              className="tactile-btn t-h5"
              style={{
                background: 'transparent',
                border: 'none',
                padding: 0,
                color: 'var(--ink-dark)',
                textDecoration: 'underline',
                textUnderlineOffset: '4px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              {service.relatedCaseStudyName} <ArrowUpRight size={18} />
            </button>
          </div>
        </div>

        {/* Service FAQ + Bottom CTA */}
        <div
          className="grid-4"
          style={{ position: 'relative', zIndex: 1, paddingTop: '56px', gap: '24px 0', alignItems: 'start' }}
        >
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 2', paddingRight: '20px' }}>
            <h2 className="t-h4" style={{ color: 'var(--ink-dark)', marginBottom: '20px' }}>
              Start a project with MOZRELLA®
            </h2>
            <button
              type="button"
              onClick={() => {
                trackEvent('contact_cta_click', { source: `service_${service.slug}` });
                onStartProject(service.contactChip);
              }}
              className="tactile-btn t-micro"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '15px 24px',
                borderRadius: '999px',
                border: 'none',
                backgroundColor: 'var(--ink-dark)',
                color: 'var(--ink-light)',
              }}
            >
              Start {service.title} Project <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="col-span-full-sm" style={{ gridColumn: '3 / span 2', paddingLeft: '16px' }}>
            {service.faq.map((f) => (
              <div key={f.q} style={{ marginBottom: '22px' }}>
                <div className="t-lead" style={{ color: 'var(--ink-dark)', marginBottom: '6px' }}>
                  {f.q}
                </div>
                <p className="t-body" style={{ color: 'var(--ink-muted)' }}>
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
