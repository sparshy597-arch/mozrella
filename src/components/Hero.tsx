import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Phone, Target } from 'lucide-react';
import { BRAND } from '../config/brand';
import { DecryptedText, Magnet } from './motion/ReactBits';

interface HeroProps {
  ready: boolean;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function Hero({ ready }: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const wordmarkScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.88]);
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  const handleLoadedMetadata = () => {
    const video = heroVideoRef.current;
    if (!video) return;
    video.currentTime = Math.min(2.1, Math.max(0, video.duration - 0.25));
  };

  return (
    <section
      ref={heroRef}
      id="top"
      className="grid-shell"
      style={{
        position: 'relative',
        backgroundColor: 'var(--surface-light)',
        paddingTop: '92px',
        paddingBottom: '48px',
      }}
    >
      <div className="grid-inner" style={{ position: 'relative' }}>
        <div className="hairline-bg-light">
          <div />
          <div />
          <div />
          <div />
        </div>

        {/* Top Metadata Strip (Concept A Swiss Header) */}
        <div
          className="grid-4"
          style={{
            position: 'relative',
            zIndex: 1,
            paddingTop: '14px',
            paddingBottom: '18px',
            borderBottom: '1px solid var(--hairline-light)',
            alignItems: 'center',
          }}
        >
          <div className="col-span-full-sm t-micro" style={{ gridColumn: '1 / span 2', color: 'var(--ink-muted)' }}>
            <DecryptedText text="INDEPENDENT TECHNOLOGY & GROWTH AGENCY" />
          </div>
          <div
            className="col-hide-sm t-micro"
            style={{ gridColumn: '3 / span 1', color: 'var(--ink-dark)', paddingLeft: '16px' }}
          >
            <DecryptedText text="01 / 04 · EDITORIAL CHRONICLE" />
          </div>
          <div
            className="col-hide-sm t-micro"
            style={{
              gridColumn: '4 / span 1',
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              gap: '7px',
              color: 'var(--ink-dark)',
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: 'var(--status-lime)',
              }}
            />
            AVAILABLE {BRAND.year}
          </div>
        </div>

        {/* Full-Width Oversized MOZRELLA® Wordmark (Concept A) */}
        <motion.div
          style={{
            position: 'relative',
            zIndex: 1,
            paddingTop: '24px',
            paddingBottom: '28px',
            transformOrigin: 'left center',
            scale: prefersReducedMotion ? 1 : wordmarkScale,
            y: prefersReducedMotion ? 0 : wordmarkY,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
        >
          <h1
            style={{
              fontSize: 'clamp(3.6rem, 13.8vw, 12.8rem)',
              fontWeight: 800,
              lineHeight: 0.84,
              letterSpacing: '-0.03em',
              margin: 0,
              color: 'var(--ink-dark)',
            }}
          >
            {BRAND.legalName}
          </h1>
        </motion.div>

        {/* 50/50 Split-Screen Curtain Hero (Concept C) */}
        <div
          className="grid-4"
          style={{
            position: 'relative',
            zIndex: 1,
            border: '1px solid var(--hairline-light)',
            minHeight: '420px',
          }}
        >
          {/* Left Dark Half (#0B101B) */}
          <motion.div
            className="col-span-full-sm"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: EASE_EDITORIAL }}
            style={{
              gridColumn: '1 / span 2',
              backgroundColor: 'var(--surface-dark)',
              color: 'var(--ink-light)',
              padding: 'clamp(28px, 4vw, 52px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '32px',
            }}
          >
            <div>
              <div className="t-micro" style={{ color: 'var(--ink-muted-dark)', marginBottom: '16px' }}>
                WEB · APPS · PERFORMANCE ADS · AI
              </div>
              <p className="t-h4" style={{ color: 'var(--ink-light)', maxWidth: '460px' }}>
                Technology that builds businesses.{' '}
                <span style={{ color: 'var(--ink-muted-dark)' }}>
                  Growth that moves them forward.
                </span>
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <Magnet>
                <a
                  href="#contact"
                  className="tactile-btn t-micro"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '14px 22px',
                    borderRadius: '999px',
                    backgroundColor: '#f6f6f6',
                    color: 'var(--ink-dark)',
                    textDecoration: 'none',
                  }}
                >
                  Start Your Project
                  <Target size={15} />
                </a>
              </Magnet>

              <Magnet>
                <a
                  href="#contact"
                  className="tactile-btn t-micro"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '14px 22px',
                    borderRadius: '999px',
                    backgroundColor: 'transparent',
                    color: 'var(--ink-light)',
                    border: '1px solid var(--hairline-dark)',
                    textDecoration: 'none',
                  }}
                >
                  Book a Strategy Call
                  <Phone size={15} />
                </a>
              </Magnet>
            </div>
          </motion.div>

          {/* Right Light Half (#E6E5E8) — Clip-Path Curtain Reveal + Logo Video */}
          <motion.div
            className="col-span-full-sm"
            initial={prefersReducedMotion ? { opacity: 1 } : { clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={ready ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
            transition={{ duration: 0.9, delay: 0.12, ease: EASE_EDITORIAL }}
            style={{
              gridColumn: '3 / span 2',
              backgroundColor: '#e6e5e8',
              position: 'relative',
              overflow: 'hidden',
              minHeight: '300px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <motion.video
              ref={heroVideoRef}
              src={`${import.meta.env.BASE_URL}logo-intro.mp4`}
              muted
              playsInline
              disablePictureInPicture
              preload="auto"
              onLoadedMetadata={handleLoadedMetadata}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                pointerEvents: 'none',
                scale: prefersReducedMotion ? 1 : videoScale,
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
