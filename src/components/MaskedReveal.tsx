import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface MaskedRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

/**
 * Awwwards-style overflow-hidden baseline text/element reveal.
 */
export function MaskedReveal({ children, delay = 0, className = '' }: MaskedRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ overflow: 'hidden', paddingBottom: '0.08em' }} className={className}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.65, delay, ease: EASE_CINEMATIC }}
      >
        {children}
      </motion.div>
    </div>
  );
}
