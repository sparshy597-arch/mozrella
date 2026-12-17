import { ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

/* 1. React Bits — BlurText (word-by-word blur-to-focus editorial reveal) */
interface BlurTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  delayStep?: number;
}

export function BlurText({ text, className = '', style, delayStep = 0.045 }: BlurTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');

  if (prefersReducedMotion) {
    return (
      <span className={className} style={style}>
        {text}
      </span>
    );
  }

  return (
    <span className={className} style={{ ...style, display: 'inline-block' }}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            duration: 0.55,
            delay: idx * delayStep,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ display: 'inline-block', marginRight: '0.26em' }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/* 2. React Bits — DecryptedText (archival specimen scramble-resolve for micro-labels) */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·';

interface DecryptedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export function DecryptedText({ text, className = '', style }: DecryptedTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const hasPlayed = useRef(false);
  const containerRef = useRef<HTMLSpanElement | null>(null);

  const runScramble = () => {
    if (prefersReducedMotion) return;
    let frame = 0;
    const totalFrames = Math.min(18, Math.max(10, Math.floor(text.length * 0.45)));
    const interval = window.setInterval(() => {
      frame += 1;
      const resolvedCount = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ' || idx < resolvedCount) return char;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');
      setDisplay(next);
      if (frame >= totalFrames) {
        window.clearInterval(interval);
        setDisplay(text);
      }
    }, 28);
  };

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasPlayed.current) {
          hasPlayed.current = true;
          runScramble();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <span
      ref={containerRef}
      onMouseEnter={runScramble}
      className={className}
      style={{ ...style, fontVariantNumeric: 'tabular-nums' }}
    >
      {display}
    </span>
  );
}

/* 3. React Bits — Magnet (spring-physics cursor pull on key CTAs) */
interface MagnetProps {
  children: ReactNode;
  strength?: number;
}

export function Magnet({ children, strength = 0.24 }: MagnetProps) {
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18 });
  const springY = useSpring(y, { stiffness: 220, damping: 18 });

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      style={{ x: springX, y: springY, display: 'inline-block' }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
        x.set(dx);
        y.set(dy);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* 4. React Bits — SpotlightCard (pointer-tracked subtle specular glow) */
interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function SpotlightCard({ children, className = '', style }: SpotlightCardProps) {
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  return (
    <div
      className={className}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
          active: true,
        });
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      style={{
        ...style,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: pos.active ? 1 : 0,
          transition: 'opacity 250ms ease',
          background: `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, rgba(255, 255, 255, 0.08), transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}
