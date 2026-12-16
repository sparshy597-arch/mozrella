import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { BRAND } from '../config/brand';

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="grid-shell"
      style={{
        position: 'relative',
        backgroundColor: 'var(--surface-light)',
        paddingTop: '88px',
        paddingBottom: '96px',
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

        <div className="grid-4" style={{ position: 'relative', zIndex: 1 }}>
          {/* Col 1 intentionally blank negative space like FORGE */}
          <div className="col-hide-sm" style={{ gridColumn: '1 / span 1' }} />

          <div className="col-span-full-sm" style={{ gridColumn: '2 / span 3', paddingLeft: '16px' }}>
            <h2 className="t-h4" style={{ color: 'var(--ink-dark)', marginBottom: '36px', maxWidth: '640px' }}>
              Everything You Need to Know Before We Start.
            </h2>

            {BRAND.faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={faq.q}
                  style={{
                    borderTop: '1px solid var(--hairline-light)',
                    borderBottom: idx === BRAND.faqs.length - 1 ? '1px solid var(--hairline-light)' : 'none',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="tactile-btn"
                    style={{
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      padding: '22px 0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '16px',
                      textAlign: 'left',
                    }}
                  >
                    <span className="t-lead" style={{ color: 'var(--ink-dark)' }}>
                      {faq.q}
                    </span>
                    <span style={{ color: 'var(--ink-dark)', flexShrink: 0 }}>
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ type: 'spring', bounce: 0, duration: 0.28 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p
                          className="t-body"
                          style={{
                            color: 'var(--ink-muted)',
                            paddingBottom: '22px',
                            maxWidth: '620px',
                          }}
                        >
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
