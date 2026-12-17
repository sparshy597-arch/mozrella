import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll } from 'motion/react';
import { BRAND } from '../config/brand';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  visible: boolean;
}

const MENU_LINKS = [
  { label: 'Introduction', href: '#intro' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Case Study', href: '#case-study' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ visible }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setCompact(latest > 72);
    });
  }, [scrollY]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
      transition={{ type: 'spring', bounce: 0, duration: 0.4, delay: 0.05 }}
      className="grid-shell"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        height: compact ? '56px' : '68px',
        display: 'flex',
        alignItems: 'center',
        background: compact ? 'rgba(230, 229, 232, 0.92)' : 'rgba(230, 229, 232, 0.72)',
        backdropFilter: 'blur(18px) saturate(180%)',
        WebkitBackdropFilter: 'blur(18px) saturate(180%)',
        borderBottom: '1px solid var(--hairline-light)',
        transform: 'translateZ(0)',
        transition: 'height 260ms cubic-bezier(0.22, 1, 0.36, 1), background-color 260ms ease',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      <div
        className="grid-inner"
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <a
            href="#top"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              color: 'var(--ink-dark)',
              textDecoration: 'none',
              fontSize: 'clamp(1.06rem, 1.3vw, 1.3rem)',
              fontWeight: 900,
              letterSpacing: '-0.02em',
            }}
          >
            <BrandMark size={26} />
            <span>{BRAND.legalName}</span>
          </a>
        </div>

        {/* Status + Start Project (hidden on mobile) */}
        <div className="col-hide-sm" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <div
            className="t-micro"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              color: 'var(--ink-muted)',
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: 'var(--status-lime)',
                boxShadow: '0 0 8px rgba(179, 255, 0, 0.8)',
              }}
            />
            Available for Projects
          </div>
          <a
            href="#contact"
            className="t-micro"
            style={{
              color: 'var(--ink-dark)',
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
              width: 'fit-content',
            }}
          >
            Start Project
          </a>
        </div>

        {/* Minimal 2-line hamburger toggle */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="tactile-btn"
            style={{
              background: 'transparent',
              border: 'none',
              padding: '8px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              alignItems: 'flex-end',
            }}
          >
            <span
              style={{
                display: 'block',
                width: '28px',
                height: '2px',
                backgroundColor: 'var(--ink-dark)',
                transform: menuOpen ? 'translateY(4px) rotate(45deg)' : 'none',
                transition: 'transform 180ms ease',
              }}
            />
            <span
              style={{
                display: 'block',
                width: '28px',
                height: '2px',
                backgroundColor: 'var(--ink-dark)',
                transform: menuOpen ? 'translateY(-4px) rotate(-45deg)' : 'none',
                transition: 'transform 180ms ease',
              }}
            />
          </button>
        </div>
      </div>

      {/* Minimalist dropdown menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.28 }}
            style={{
              position: 'absolute',
              top: '68px',
              left: 0,
              right: 0,
              background: 'rgba(230, 229, 232, 0.96)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid var(--hairline-light)',
              padding: '24px clamp(16px, 3vw, 40px)',
            }}
          >
            <div
              className="grid-inner"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '20px 36px',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
                {MENU_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="t-h5"
                    style={{
                      color: 'var(--ink-dark)',
                      textDecoration: 'none',
                    }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="tactile-btn t-micro"
                style={{
                  padding: '12px 22px',
                  borderRadius: '999px',
                  background: 'var(--ink-dark)',
                  color: 'var(--ink-light)',
                  textDecoration: 'none',
                }}
              >
                Start Your Project
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
