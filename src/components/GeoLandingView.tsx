import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Globe2, MapPin } from 'lucide-react';
import { GEO_PAGES, GeoLandingDetail } from '../data/geoData';
import { SERVICE_DETAILS } from '../data/servicesData';
import { trackEvent } from '../utils/analytics';

interface GeoLandingViewProps {
  page: GeoLandingDetail;
  onBack: () => void;
  onOpenService: (slug: string) => void;
  onOpenGeo: (path: string) => void;
  onStartProject: (contactChip: string) => void;
}

export function GeoLandingView({
  page,
  onBack,
  onOpenService,
  onOpenGeo,
  onStartProject,
}: GeoLandingViewProps) {
  useEffect(() => {
    trackEvent('geo_page_view', { geo_path: page.path, geo_title: page.title });
  }, [page.path, page.title]);

  const siblingPages = GEO_PAGES.filter((g) => g.path !== page.path);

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
            flexWrap: 'wrap',
            gap: '12px',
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
              border: '1px solid var(--hairline-light)',
              borderRadius: '9999px',
              padding: '10px 18px',
              cursor: 'pointer',
              color: 'var(--ink-dark)',
            }}
          >
            <ArrowLeft size={14} />
            Back to Home
          </button>

          <span className="t-micro" style={{ color: 'var(--ink-muted)' }}>
            {page.eyebrow}
          </span>
        </div>

        {/* Hero Block */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            paddingTop: '56px',
            paddingBottom: '56px',
            borderBottom: '1px solid var(--hairline-light)',
          }}
        >
          <p
            className="t-micro"
            style={{
              color: 'var(--ink-muted)',
              marginBottom: '16px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            {page.kind === 'region' ? <Globe2 size={14} /> : <MapPin size={14} />}
            {page.title}
          </p>

          <h1
            className="t-display-lg"
            style={{ color: 'var(--ink-dark)', maxWidth: '22ch', marginBottom: '24px' }}
          >
            {page.headline}
          </h1>

          <p
            className="t-body"
            style={{
              color: 'var(--ink-muted)',
              maxWidth: '66ch',
              fontSize: '18px',
              lineHeight: 1.65,
              marginBottom: '24px',
            }}
          >
            {page.intro}
          </p>

          <p
            className="t-body"
            style={{
              color: 'var(--ink-dark)',
              maxWidth: '66ch',
              fontSize: '15px',
              lineHeight: 1.6,
              marginBottom: '32px',
              fontWeight: 500,
            }}
          >
            {page.currencyNote}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
            <button
              type="button"
              onClick={() => onStartProject(page.contactChip)}
              className="tactile-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                backgroundColor: 'var(--ink-dark)',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '9999px',
                padding: '15px 28px',
                fontSize: '15px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Start a Project
              <ArrowUpRight size={16} />
            </button>

            <a
              href="/#pricing"
              onClick={(e) => {
                e.preventDefault();
                onBack();
                window.setTimeout(() => {
                  document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                }, 80);
              }}
              className="tactile-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                border: '1px solid var(--hairline-light)',
                borderRadius: '9999px',
                padding: '14px 24px',
                fontSize: '14px',
                fontWeight: 500,
                color: 'var(--ink-dark)',
                textDecoration: 'none',
              }}
            >
              View Transparent Pricing
            </a>
          </div>
        </div>

        {/* Market Context + Deliverables */}
        <div
          className="responsive-2col"
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '40px',
            paddingTop: '56px',
            paddingBottom: '56px',
            borderBottom: '1px solid var(--hairline-light)',
          }}
        >
          <div>
            <p className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '12px' }}>
              LOCAL MARKET STRATEGY
            </p>
            <h2
              style={{
                fontSize: '26px',
                fontWeight: 600,
                letterSpacing: '-0.02em',
                color: 'var(--ink-dark)',
                marginBottom: '16px',
              }}
            >
              Built for how customers search &amp; buy here
            </h2>
            <p className="t-body" style={{ color: 'var(--ink-muted)', lineHeight: 1.7, marginBottom: '24px' }}>
              {page.marketContext}
            </p>

            <p className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '12px' }}>
              AREAS &amp; ZONES SERVED
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
              {page.areasCovered.map((area) => (
                <span
                  key={area}
                  style={{
                    border: '1px solid var(--hairline-light)',
                    borderRadius: '9999px',
                    padding: '6px 14px',
                    fontSize: '13px',
                    color: 'var(--ink-dark)',
                    backgroundColor: '#FFFFFF',
                  }}
                >
                  {area}
                </span>
              ))}
            </div>

            <p className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '12px' }}>
              KEY INDUSTRIES
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {page.industries.map((ind) => (
                <span
                  key={ind}
                  style={{
                    backgroundColor: 'var(--ink-dark)',
                    color: '#FFFFFF',
                    borderRadius: '9999px',
                    padding: '6px 14px',
                    fontSize: '12px',
                    fontWeight: 500,
                  }}
                >
                  {ind}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '12px' }}>
              WHAT WE DELIVER
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '16px' }}>
              {page.deliverables.map((item) => (
                <li
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    padding: '18px 20px',
                    borderRadius: '14px',
                    border: '1px solid var(--hairline-light)',
                    backgroundColor: '#FFFFFF',
                  }}
                >
                  <Check size={16} style={{ marginTop: '3px', flexShrink: 0, color: 'var(--ink-dark)' }} />
                  <span className="t-body" style={{ color: 'var(--ink-dark)', fontSize: '15px', lineHeight: 1.55 }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Core Services Internal Links */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            paddingTop: '56px',
            paddingBottom: '56px',
            borderBottom: '1px solid var(--hairline-light)',
          }}
        >
          <p className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '16px' }}>
            EXPLORE CORE SERVICES
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {SERVICE_DETAILS.map((svc) => (
              <a
                key={svc.slug}
                href={`/services/${svc.slug}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenService(svc.slug);
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '10px 18px',
                  borderRadius: '9999px',
                  border: '1px solid var(--hairline-light)',
                  backgroundColor: '#FFFFFF',
                  color: 'var(--ink-dark)',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: 500,
                }}
              >
                {svc.title}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>

        {/* FAQs */}
        {page.faqs.length > 0 && (
          <div
            style={{
              position: 'relative',
              zIndex: 1,
              paddingTop: '56px',
              paddingBottom: '56px',
              borderBottom: '1px solid var(--hairline-light)',
            }}
          >
            <p className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '16px' }}>
              FREQUENTLY ASKED QUESTIONS
            </p>
            <div style={{ display: 'grid', gap: '16px', maxWidth: '72ch' }}>
              {page.faqs.map((faq) => (
                <div
                  key={faq.q}
                  style={{
                    padding: '22px 24px',
                    borderRadius: '16px',
                    border: '1px solid var(--hairline-light)',
                    backgroundColor: '#FFFFFF',
                  }}
                >
                  <h3 style={{ fontSize: '17px', fontWeight: 600, color: 'var(--ink-dark)', marginBottom: '8px' }}>
                    {faq.q}
                  </h3>
                  <p className="t-body" style={{ color: 'var(--ink-muted)', fontSize: '15px', lineHeight: 1.6 }}>
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Other Regions & Cities */}
        <div style={{ position: 'relative', zIndex: 1, paddingTop: '48px' }}>
          <p className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '14px' }}>
            OTHER REGIONS &amp; CITIES WE SERVE
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {siblingPages.map((sib) => (
              <a
                key={sib.path}
                href={`/${sib.path}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenGeo(sib.path);
                }}
                style={{
                  padding: '8px 16px',
                  borderRadius: '9999px',
                  border: '1px solid var(--hairline-light)',
                  color: 'var(--ink-muted)',
                  textDecoration: 'none',
                  fontSize: '13px',
                }}
              >
                {sib.title}
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
