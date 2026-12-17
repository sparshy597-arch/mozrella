import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface IntroOverlayProps {
  onComplete: () => void;
}

/**
 * Full-viewport opening sequence that plays the startup's 4K liquid-glass
 * logo animation with zero React re-renders during playback.
 */
export function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    if (prefersReducedMotion) {
      const timer = window.setTimeout(finishIntro, 150);
      return () => window.clearTimeout(timer);
    }

    const video = videoRef.current;
    if (!video) return;

    let rafId = 0;
    const syncProgress = () => {
      if (video.duration && progressBarRef.current) {
        const ratio = Math.min(1, video.currentTime / video.duration);
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (!completedRef.current && !video.paused && !video.ended) {
        rafId = requestAnimationFrame(syncProgress);
      }
    };

    const startPlayback = () => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            rafId = requestAnimationFrame(syncProgress);
          })
          .catch(() => {
            setAutoplayBlocked(true);
          });
      }
    };

    if (video.readyState >= 3) {
      startPlayback();
    } else {
      video.addEventListener('canplay', startPlayback, { once: true });
    }

    const fallbackTimer = window.setTimeout(() => {
      if (!completedRef.current && video.paused) {
        finishIntro();
      }
    }, 4500);

    return () => {
      cancelAnimationFrame(rafId);
      video.removeEventListener('canplay', startPlayback);
      window.clearTimeout(fallbackTimer);
    };
  }, [prefersReducedMotion]);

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
        transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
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
        willChange: 'opacity',
      }}
      aria-label="Opening brand animation"
    >
      <video
        ref={videoRef}
        src={`${import.meta.env.BASE_URL}logo-intro.mp4`}
        poster={`${import.meta.env.BASE_URL}hero-logo.jpg`}
        muted
        playsInline
        disablePictureInPicture
        preload="auto"
        onEnded={finishIntro}
        onError={finishIntro}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          pointerEvents: 'none',
          transform: 'translateZ(0)',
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
            color: 'var(--ink-dark)',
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
          color: 'var(--ink-muted)',
        }}
      >
        Skip <ArrowRight size={14} />
      </button>

      {/* GPU-composited progress hairline */}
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
          ref={progressBarRef}
          style={{
            height: '100%',
            width: '100%',
            transformOrigin: 'left',
            transform: 'scaleX(0)',
            background:
              'linear-gradient(90deg, var(--prism-amber), var(--ink-dark) 50%, var(--prism-cobalt))',
            willChange: 'transform',
          }}
        />
      </div>
    </motion.div>
  );
}
