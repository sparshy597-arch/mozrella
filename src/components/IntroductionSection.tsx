import { BRAND } from '../config/brand';
import { MaskedReveal } from './MaskedReveal';

export function IntroductionSection() {
  return (
    <section
      id="intro"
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

        {/* Top Statement */}
        <div
          className="grid-4"
          style={{ position: 'relative', zIndex: 1, paddingBottom: '64px', gap: '20px 0' }}
        >
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 1', paddingRight: '16px' }}>
            <span className="t-micro" style={{ color: 'var(--ink-muted)' }}>
              Introduction
            </span>
          </div>
          <div className="col-span-full-sm" style={{ gridColumn: '2 / span 3', paddingRight: '16px' }}>
            <MaskedReveal>
              <h2 className="t-h3" style={{ color: 'var(--ink-dark)' }}>
                {BRAND.introStatement}
              </h2>
            </MaskedReveal>
          </div>
        </div>

        {/* Middle Quote anchored in Col 3-4 */}
        <div
          className="grid-4"
          style={{ position: 'relative', zIndex: 1, paddingBottom: '72px', gap: '20px 0' }}
        >
          <div className="col-hide-sm" style={{ gridColumn: '1 / span 2' }} />
          <div className="col-span-full-sm" style={{ gridColumn: '3 / span 2', paddingLeft: '16px', paddingRight: '16px' }}>
            <p className="t-lead">
              <span style={{ color: 'var(--ink-dark)' }}>"{BRAND.introQuoteDark}</span>
              <span style={{ color: 'var(--ink-muted)' }}>{BRAND.introQuoteMuted}"</span>
            </p>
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
                minHeight: '190px',
              }}
            >
              {/* 3-dot progress indicator */}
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
