import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface IntroOverlayProps {
  onComplete: () => void;
}

/**
 * Full-viewport opening sequence that plays the startup's 4K liquid-glass
 * logo animation seamlessly on the matching #E6E5E8 canvas before handing off
 * to the hero section.
 */
export function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const completedRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    if (prefersReducedMotion) {
      const timer = window.setTimeout(finishIntro, 180);
      return () => window.clearTimeout(timer);
    }

    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setAutoplayBlocked(true);
      });
    }

    // Safety fallback in case the video stalls on slow connections
    const fallbackTimer = window.setTimeout(() => {
      if (!completedRef.current && video.paused && !autoplayBlocked) {
        finishIntro();
      }
    }, 4500);

    return () => window.clearTimeout(fallbackTimer);
  }, [prefersReducedMotion]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress(Math.min(1, video.currentTime / video.duration));
  };

  const handleManualPlay = () => {
    const video = videoRef.current;
    if (!video) {
      finishIntro();
      return;
    }
    setAutoplayBlocked(false);
    video.play().catch(finishIntro);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 0.97,
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        backgroundColor: '#e6e5e8',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
      aria-label="Opening brand animation"
    >
      <video
        ref={videoRef}
        src={`${import.meta.env.BASE_URL}logo-intro.mp4`}
        muted
        playsInline
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onEnded={finishIntro}
        onError={finishIntro}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          pointerEvents: 'none',
        }}
      />

      {autoplayBlocked && (
        <button
          type="button"
          onClick={handleManualPlay}
          className="glass-pill tactile-btn"
          style={{
            position: 'absolute',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 22px',
            borderRadius: '999px',
            fontSize: '0.95rem',
            fontWeight: 500,
            color: 'var(--ink)',
          }}
        >
          Play Intro <ArrowRight size={16} />
        </button>
      )}

      <button
        type="button"
        onClick={finishIntro}
        className="glass-pill tactile-btn"
        style={{
          position: 'absolute',
          right: '24px',
          bottom: '24px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '8px 16px',
          borderRadius: '999px',
          fontSize: '0.82rem',
          fontWeight: 500,
          color: 'var(--ink-secondary)',
        }}
      >
        Skip <ArrowRight size={14} />
      </button>

      {/* Subtle progress hairline */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '2px',
          background: 'rgba(11, 16, 27, 0.06)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress * 100}%`,
            background:
              'linear-gradient(90deg, var(--prism-amber), var(--ink) 50%, var(--prism-cobalt))',
            transition: 'width 80ms linear',
          }}
        />
      </div>
    </motion.div>
  );
}
