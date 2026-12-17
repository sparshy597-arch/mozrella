import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface NotFoundViewProps {
  onBack: () => void;
  onStartProject: (contactChip: string) => void;
}

export function NotFoundView({ onBack, onStartProject }: NotFoundViewProps) {
  return (
    <section
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #74B1E6 0%, #B3D4F2 48%, #E6EFF9 82%, #F3F6FA 100%)',
        color: '#111827',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '24px 32px 44px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Drifting Soft Clouds */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 36, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '36%',
          left: '-6%',
          width: '44vw',
          height: '220px',
          borderRadius: '9999px',
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0) 70%)',
          filter: 'blur(18px)',
          pointerEvents: 'none',
        }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -32, 0] }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '28%',
          right: '-8%',
          width: '48vw',
          height: '240px',
          borderRadius: '9999px',
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.58) 0%, rgba(255,255,255,0) 70%)',
          filter: 'blur(20px)',
          pointerEvents: 'none',
        }}
      />

      {/* Top Bar — MOZRELLA® Brand + Start a Project */}
      <header
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: '1240px',
          width: '100%',
          margin: '0 auto',
        }}
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onBack();
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: '#FFFFFF',
            textDecoration: 'none',
            fontWeight: 800,
            fontSize: '18px',
            letterSpacing: '-0.02em',
          }}
        >
          <BrandMark size={22} />
          <span>MOZRELLA®</span>
        </a>

        <button
          type="button"
          onClick={() => onStartProject('Web & App Dev')}
          className="tactile-btn"
          style={{
            backgroundColor: '#FFFFFF',
            color: '#111827',
            border: '1px solid rgba(17, 24, 39, 0.08)',
            borderRadius: '10px',
            padding: '9px 18px',
            fontSize: '13px',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(15, 23, 42, 0.08)',
          }}
        >
          Start a Project
        </button>
      </header>

      {/* Center Stage: Giant 404 + Animated Confused Blue Monster */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: '24px',
        }}
      >
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            maxWidth: '760px',
            minHeight: '320px',
          }}
        >
          {/* Giant White 404 Backdrop */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 'clamp(10rem, 28vw, 19rem)',
              fontWeight: 900,
              letterSpacing: '0.02em',
              lineHeight: 0.9,
              color: 'rgba(255, 255, 255, 0.92)',
              userSelect: 'none',
              pointerEvents: 'none',
            }}
          >
            404
          </div>

          {/* Exact 3D Fluffy Blue Character with Articulated Head-Scratching Action */}
          <motion.div
            animate={{
              y: [0, -4, 0],
              rotate: [-0.8, 1.4, -0.8],
            }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'relative',
              zIndex: 2,
              width: 'clamp(210px, 26vw, 275px)',
              transformOrigin: 'bottom center',
              filter: 'drop-shadow(0 14px 24px rgba(25, 58, 92, 0.22))',
            }}
          >
            <img
              src={`${import.meta.env.BASE_URL}404-character-base.png`}
              alt="Confused fluffy blue character scratching its head"
              width={611}
              height={680}
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                userSelect: 'none',
                pointerEvents: 'none',
              }}
            />
            <motion.img
              src={`${import.meta.env.BASE_URL}404-scratch-arm.png`}
              alt=""
              aria-hidden="true"
              width={611}
              height={680}
              animate={{
                rotate: [0, -7.5, 2.5, -6.5, 0],
                y: [0, -4, 1.5, -3, 0],
                x: [0, -2, 1, -1.5, 0],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: 'auto',
                display: 'block',
                transformOrigin: '80% 42%',
                userSelect: 'none',
                pointerEvents: 'none',
              }}
            />
          </motion.div>
        </div>

        {/* Copy & Back to Home Button */}
        <div style={{ textAlign: 'center', marginTop: '8px' }}>
          <h1
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: '#1E2430',
              margin: '0 0 10px 0',
            }}
          >
            Oops, I think we&apos;re lost
          </h1>

          <p
            style={{
              fontSize: '15px',
              color: '#64748B',
              margin: '0 0 28px 0',
            }}
          >
            Let&apos;s get you back somewhere familiar...
          </p>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
            className="tactile-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#FFFFFF',
              color: '#1E2430',
              border: '1px solid rgba(15, 23, 42, 0.1)',
              borderRadius: '10px',
              padding: '12px 22px',
              fontSize: '14px',
              fontWeight: 600,
              textDecoration: 'none',
              boxShadow: '0 6px 18px rgba(15, 23, 42, 0.08)',
              cursor: 'pointer',
            }}
          >
            <ArrowLeft size={15} />
            Back to home
          </a>
        </div>
      </div>

      {/* Subtle Footer */}
      <footer
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          fontSize: '12px',
          color: '#64748B',
        }}
      >
        MOZRELLA® · ns@mozrella.com
      </footer>
    </section>
  );
}
