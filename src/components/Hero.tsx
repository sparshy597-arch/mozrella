import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Phone, Target } from 'lucide-react';
import { BRAND } from '../config/brand';

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [0, -52]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.35]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 1.045]);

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
        paddingTop: '116px',
        paddingBottom: '48px',
      }}
    >
      <div className="grid-inner" style={{ position: 'relative' }}>
        {/* 4-column persistent hairline background */}
        <div className="hairline-bg-light">
          <div />
          <div />
          <div />
          <div />
        </div>

        {/* Top Split: Oversized Wordmark (Cols 1-3) + Micro Stats (Col 4) */}
        <div
          className="grid-4"
          style={{
            position: 'relative',
            zIndex: 1,
            alignItems: 'end',
            paddingTop: '24px',
            paddingBottom: '44px',
            gap: '24px 0',
          }}
        >
          <motion.div
            className="col-span-full-sm"
            style={{
              gridColumn: '1 / span 3',
              paddingRight: '16px',
              y: prefersReducedMotion ? 0 : wordmarkY,
              opacity: prefersReducedMotion ? 1 : wordmarkOpacity,
            }}
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.45, delay: 0.05 }}
          >
            <div
              className="t-micro"
              style={{
                color: 'var(--ink-muted)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '12px',
              }}
            >
              Independent Technology &amp; Growth Agency
            </div>
            <h1 className="t-hero" style={{ color: 'var(--ink-dark)' }}>
              {BRAND.name}
            </h1>
            <p
              className="t-lead"
              style={{
                color: 'var(--ink-muted)',
                marginTop: '18px',
                maxWidth: '580px',
              }}
            >
              Technology that builds businesses.{' '}
              <span style={{ color: 'var(--ink-dark)' }}>Growth that moves them forward.</span>
            </p>
          </motion.div>

          <motion.div
            className="col-span-full-sm"
            style={{
              gridColumn: '4 / span 1',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              textAlign: 'right',
              paddingRight: '16px',
              gap: '16px',
            }}
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.45, delay: 0.12 }}
          >
            {BRAND.heroStats.map((stat, idx) => (
              <div
                key={stat.label}
                style={{
                  width: '100%',
                  paddingTop: idx > 0 ? '14px' : 0,
                  borderTop: idx > 0 ? '1px solid var(--hairline-light)' : 'none',
                }}
              >
                <div className="t-h4" style={{ color: 'var(--ink-dark)' }}>
                  {stat.value}
                </div>
                <div className="t-micro" style={{ color: 'var(--ink-muted)', marginTop: '4px' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Half: Full-bleed 4-column visual container + Dual Pill CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ type: 'spring', bounce: 0, duration: 0.55, delay: 0.18 }}
          style={{
            position: 'relative',
            zIndex: 1,
            width: '100%',
            aspectRatio: '16 / 8.2',
            minHeight: '340px',
            maxHeight: '580px',
            backgroundColor: '#dcdbe0',
            border: '1px solid var(--hairline-light)',
            overflow: 'hidden',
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
              scale: prefersReducedMotion ? 1 : stageScale,
            }}
          />

          {/* Dual Pill CTAs anchored bottom-left, FORGE-style */}
          <div
            style={{
              position: 'absolute',
              left: '24px',
              bottom: '24px',
              right: '24px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              alignItems: 'center',
            }}
          >
            <a
              href="#contact"
              className="tactile-btn t-micro"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '15px 24px',
                borderRadius: '999px',
                backgroundColor: 'var(--ink-dark)',
                color: 'var(--ink-light)',
                textDecoration: 'none',
              }}
            >
              Start Your Project
              <Target size={15} />
            </a>

            <a
              href="#contact"
              className="tactile-btn t-micro"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '15px 24px',
                borderRadius: '999px',
                backgroundColor: '#f6f6f6',
                color: 'var(--ink-dark)',
                border: '1px solid var(--hairline-light)',
                textDecoration: 'none',
              }}
            >
              Book a Free Strategy Call
              <Phone size={15} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
