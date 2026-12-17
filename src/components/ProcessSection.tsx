import { motion } from 'motion/react';
import { MaskedReveal } from './MaskedReveal';

const STEPS = [
  {
    num: '01',
    title: 'Discover',
    desc: 'We audit your current product, funnel, and market to pinpoint the highest-leverage bottlenecks.',
  },
  {
    num: '02',
    title: 'Strategize',
    desc: 'We define the technical architecture, ad channels, deliverables, and weekly execution milestones.',
  },
  {
    num: '03',
    title: 'Build & Execute',
    desc: 'We design, ship code, configure tracking, and launch high-converting creative without agency handoff delays.',
  },
  {
    num: '04',
    title: 'Optimize & Scale',
    desc: 'We track real conversion data, iterate weekly on winners, and scale what drives measurable revenue.',
  },
];

export function ProcessSection() {
  return (
    <section
      id="process"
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

        <div
          className="grid-4"
          style={{ position: 'relative', zIndex: 1, paddingBottom: '48px', gap: '20px 0', alignItems: 'end' }}
        >
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 2' }}>
            <MaskedReveal>
              <h2 className="t-h2-md" style={{ color: 'var(--ink-dark)' }}>
                Our Process
              </h2>
            </MaskedReveal>
          </div>
          <div className="col-span-full-sm" style={{ gridColumn: '3 / span 2', paddingLeft: '16px' }}>
            <p className="t-lead" style={{ color: 'var(--ink-muted)' }}>
              Every engagement begins with understanding the business problem,{' '}
              <span style={{ color: 'var(--ink-dark)' }}>not selling a predetermined package.</span>
            </p>
          </div>
        </div>

        <div
          className="grid-4"
          style={{
            position: 'relative',
            zIndex: 1,
            borderTop: '1px solid var(--hairline-light)',
            borderBottom: '1px solid var(--hairline-light)',
          }}
        >
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              style={{
                padding: '28px 18px 34px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '220px',
                gap: '24px',
              }}
            >
              <span className="t-micro" style={{ color: 'var(--ink-muted)' }}>
                {step.num} —
              </span>
              <div>
                <h3 className="t-h5" style={{ color: 'var(--ink-dark)', marginBottom: '10px' }}>
                  {step.title}
                </h3>
                <p className="t-body" style={{ color: 'var(--ink-muted)' }}>
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
