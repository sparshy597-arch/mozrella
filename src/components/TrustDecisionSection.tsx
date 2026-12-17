const PILLARS = [
  {
    code: '01 / Expertise',
    title: 'Senior builders, zero fluff.',
    desc: 'Full-stack engineers, paid media buyers, and UI/UX designers working as one integrated unit—no junior handoffs.',
  },
  {
    code: '02 / Transparency',
    title: 'Clear scope & timelines.',
    desc: 'Every engagement ships with defined deliverables, weekly sprints, and direct visibility into code and ad accounts.',
  },
  {
    code: '03 / Accountability',
    title: 'Measured on outcomes.',
    desc: 'We track conversion rate, load speed, CAC, and ROAS—not vanity impressions or decorative slides.',
  },
  {
    code: '04 / Partnership',
    title: 'Built to scale with you.',
    desc: 'From launch MVP to ongoing growth retainers, we stay aligned as your product and acquisition channels mature.',
  },
];

const INQUIRY_STEPS = [
  { step: '01', text: 'MOZRELLA reviews your goals and current bottlenecks.' },
  { step: '02', text: 'Our team follows up to align on scope and priorities.' },
  { step: '03', text: 'You receive a clear roadmap, timeline, and next steps.' },
];

export function TrustDecisionSection() {
  return (
    <section
      id="why-mozrella"
      className="grid-shell"
      style={{
        position: 'relative',
        backgroundColor: 'var(--surface-light)',
        paddingTop: '80px',
        paddingBottom: '80px',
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

        {/* Heading */}
        <div
          className="grid-4"
          style={{ position: 'relative', zIndex: 1, paddingBottom: '44px', gap: '20px 0', alignItems: 'end' }}
        >
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 3' }}>
            <div className="t-micro" style={{ color: 'var(--ink-muted)', marginBottom: '12px' }}>
              Why MOZRELLA®
            </div>
            <h2 className="t-h3" style={{ color: 'var(--ink-dark)' }}>
              Built on clarity. Delivered with intent.
            </h2>
          </div>
        </div>

        {/* 4 Compact Columns */}
        <div
          className="grid-4 mobile-1col"
          style={{
            position: 'relative',
            zIndex: 1,
            borderTop: '1px solid var(--hairline-light)',
            borderBottom: '1px solid var(--hairline-light)',
          }}
        >
          {PILLARS.map((item) => (
            <div
              key={item.code}
              style={{
                padding: '26px 18px 30px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '200px',
                gap: '20px',
              }}
            >
              <span className="t-micro" style={{ color: 'var(--ink-muted)' }}>
                {item.code}
              </span>
              <div>
                <h3 className="t-h5" style={{ color: 'var(--ink-dark)', marginBottom: '8px' }}>
                  {item.title}
                </h3>
                <p className="t-body" style={{ color: 'var(--ink-muted)' }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Decision Micro-FAQ Bar */}
        <div
          className="grid-4 mobile-1col"
          style={{
            position: 'relative',
            zIndex: 1,
            paddingTop: '32px',
            gap: '16px 0',
            alignItems: 'start',
          }}
        >
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 1', paddingRight: '16px' }}>
            <span className="t-micro" style={{ color: 'var(--ink-dark)' }}>
              What happens after I submit an inquiry?
            </span>
          </div>
          {INQUIRY_STEPS.map((s) => (
            <div key={s.step} className="col-span-full-sm" style={{ paddingLeft: '16px', paddingRight: '16px' }}>
              <span className="t-micro" style={{ color: 'var(--ink-muted)' }}>
                {s.step}
              </span>
              <p className="t-body" style={{ color: 'var(--ink-dark)', marginTop: '4px' }}>
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
