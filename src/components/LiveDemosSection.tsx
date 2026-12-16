import { ArrowUpRight } from 'lucide-react';

interface LiveDemosSectionProps {
  onOpenDemo: (slug: string) => void;
  onBuildSimilar: (chip: string) => void;
}

const DEMOS = [
  {
    slug: 'atelier-nor',
    code: '01 / ATELIER NØR — FASHION',
    brand: 'ATELIER NØR',
    summary: 'Sculptural luxury fashion house with scroll-linked campaign and working bag drawer.',
    bg: '#EAE6DE',
    fg: '#171715',
    accent: '#963F32',
    font: "'Bodoni Moda', serif",
    chip: 'E-Commerce',
  },
  {
    slug: 'sunday-theory',
    code: '02 / SUNDAY THEORY — CAFÉ',
    brand: 'Sunday Theory',
    summary: 'Neighborhood specialty roastery with interactive pour-over tasting menu.',
    bg: '#30241E',
    fg: '#E9E0D1',
    accent: '#B66D4E',
    font: "'Fraunces', serif",
    chip: 'Web / App Dev',
  },
  {
    slug: 'maison-etoile',
    code: '03 / MAISON ÉTOILE — DINING',
    brand: 'MAISON ÉTOILE',
    summary: 'Fine-dining tasting journey with course progression and table reservation flow.',
    bg: '#171B19',
    fg: '#F0EAE0',
    accent: '#D6C6A5',
    font: "'Cormorant Garamond', serif",
    chip: 'Web / App Dev',
  },
  {
    slug: 'casa-verde',
    code: '04 / CASA VERDE — REAL ESTATE',
    brand: 'Casa Verde Estates',
    summary: 'Architectural residence showcase with interactive room gallery and private viewing enquiry.',
    bg: '#26352E',
    fg: '#E7E2D8',
    accent: '#A17C51',
    font: "'Instrument Serif', serif",
    chip: 'Web / App Dev',
  },
];

export function LiveDemosSection({ onOpenDemo, onBuildSimilar }: LiveDemosSectionProps) {
  return (
    <section
      id="demos"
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
            <div className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '12px' }}>
              MOZRELLA® / SELECTED DIGITAL EXPERIENCES — 04 LIVE DEMOS
            </div>
            <h2 className="t-h3" style={{ color: 'var(--ink-dark)' }}>
              Different industries. Different experiences.
            </h2>
          </div>
        </div>

        {/* 4 Bespoke Demo Cards */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '20px',
          }}
        >
          {DEMOS.map((demo) => (
            <article
              key={demo.slug}
              style={{
                border: '1px solid var(--hairline-light)',
                backgroundColor: '#efeff2',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              {/* Bespoke Mini Preview Canvas in that brand's exact palette & serif */}
              <a
                href={`${import.meta.env.BASE_URL}demos/${demo.slug}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenDemo(demo.slug);
                }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  aspectRatio: '16 / 10',
                  backgroundColor: demo.bg,
                  backgroundImage:
                    demo.slug === 'atelier-nor'
                      ? `linear-gradient(180deg, rgba(23,23,21,0.12) 0%, rgba(23,23,21,0.72) 100%), url(${import.meta.env.BASE_URL}demos/fashion/hero-editorial.jpg)`
                      : undefined,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center 22%',
                  color: demo.slug === 'atelier-nor' ? '#EAE6DE' : demo.fg,
                  padding: '22px',
                  textDecoration: 'none',
                }}
              >
                <span style={{ fontSize: '0.7rem', letterSpacing: '0.14em', color: demo.accent, fontWeight: 700 }}>
                  LIVE INTERACTIVE DEMO
                </span>
                <span style={{ fontFamily: demo.font, fontSize: '1.85rem', lineHeight: 1.05 }}>
                  {demo.brand}
                </span>
              </a>

              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
                <div>
                  <div className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '6px' }}>
                    {demo.code}
                  </div>
                  <p className="t-body" style={{ color: 'var(--ink-dark)' }}>
                    {demo.summary}
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', marginTop: 'auto' }}>
                  <a
                    href={`${import.meta.env.BASE_URL}demos/${demo.slug}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenDemo(demo.slug);
                    }}
                    className="tactile-btn t-micro"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '10px 16px',
                      borderRadius: '999px',
                      backgroundColor: 'var(--ink-dark)',
                      color: 'var(--ink-light)',
                      textDecoration: 'none',
                    }}
                  >
                    Explore Live Demo <ArrowUpRight size={14} />
                  </a>

                  <button
                    type="button"
                    onClick={() => onBuildSimilar(demo.chip)}
                    className="tactile-btn t-micro"
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: 0,
                      color: 'var(--ink-muted)',
                      textDecoration: 'underline',
                      textUnderlineOffset: '3px',
                    }}
                  >
                    Build something like this
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
