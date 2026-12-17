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

          {/* Animated Fluffy Blue Character Acting Confused */}
          <motion.svg
            viewBox="0 0 280 280"
            width="275"
            height="275"
            role="img"
            aria-label="Confused fluffy blue character scratching its head"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ position: 'relative', zIndex: 2, overflow: 'visible' }}
          >
            <defs>
              <radialGradient id="furGrad" cx="42%" cy="32%" r="65%">
                <stop offset="0%" stopColor="#77B9EA" />
                <stop offset="55%" stopColor="#4F96D1" />
                <stop offset="100%" stopColor="#2F6DA6" />
              </radialGradient>
              <linearGradient id="furDark" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#4285BE" />
                <stop offset="100%" stopColor="#265A8A" />
              </linearGradient>
              <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#1A3A5C" floodOpacity="0.22" />
              </filter>
            </defs>

            {/* Ground shadow */}
            <ellipse cx="142" cy="252" rx="56" ry="10" fill="rgba(25, 58, 92, 0.22)" />

            {/* Wagging Fluffy Tail */}
            <motion.path
              d="M104 206 C76 212, 62 198, 56 186 C52 178, 64 174, 72 182 C82 192, 92 192, 108 188 Z"
              fill="url(#furDark)"
              style={{ transformOrigin: '104px 198px' }}
              animate={{ rotate: [-6, 10, -6] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Right Arm (resting / slightly swaying) */}
            <motion.path
              d="M102 126 C84 148, 76 176, 80 198 C82 206, 94 204, 96 194 C98 176, 104 156, 112 140 Z"
              fill="url(#furDark)"
              style={{ transformOrigin: '104px 132px' }}
              animate={{ rotate: [0, -5, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Legs & Feet */}
            <path
              d="M112 210 L108 244 C106 250, 128 250, 130 242 L134 210 Z"
              fill="url(#furDark)"
            />
            <path
              d="M150 210 L152 244 C152 250, 174 250, 174 242 L170 210 Z"
              fill="url(#furDark)"
            />

            {/* Main Fluffy Body */}
            <path
              d="M140 54
                 C164 52, 184 68, 190 96
                 C198 130, 196 180, 182 212
                 C174 224, 108 224, 100 212
                 C86 180, 84 130, 92 96
                 C98 68, 116 56, 140 54 Z"
              fill="url(#furGrad)"
              filter="url(#softShadow)"
            />

            {/* Fur tufts */}
            <path
              d="M124 54 L132 45 L140 53 L149 44 L156 54"
              fill="none"
              stroke="#6FB2E4"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Scratching Left Arm (animated head-scratch action!) */}
            <motion.g
              style={{ transformOrigin: '182px 128px' }}
              animate={{ rotate: [0, -10, 4, -8, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M180 132 C202 126, 214 102, 204 84 C196 72, 178 68, 168 74 C162 78, 166 90, 176 90 C188 90, 192 104, 176 116 Z"
                fill="url(#furGrad)"
              />
            </motion.g>

            {/* Face: Worried Eyebrows */}
            <motion.g
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M114 78 Q126 70 135 76"
                fill="none"
                stroke="#1E466E"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M145 76 Q154 70 166 78"
                fill="none"
                stroke="#1E466E"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Eyes + Looking-Around & Blinking Pupils */}
            <motion.g
              style={{ transformOrigin: '140px 92px' }}
              animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 4, repeat: Infinity, times: [0, 0.44, 0.48, 0.52, 1] }}
            >
              <ellipse cx="127" cy="92" rx="11.5" ry="13" fill="#FFFFFF" stroke="#1E466E" strokeWidth="2.5" />
              <ellipse cx="152" cy="92" rx="11.5" ry="13" fill="#FFFFFF" stroke="#1E466E" strokeWidth="2.5" />
              <motion.g
                animate={{ x: [-2, 3, -2, 0, -2] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <circle cx="128" cy="93" r="4.8" fill="#111827" />
                <circle cx="153" cy="93" r="4.8" fill="#111827" />
                <circle cx="129.5" cy="91" r="1.5" fill="#FFFFFF" />
                <circle cx="154.5" cy="91" r="1.5" fill="#FFFFFF" />
              </motion.g>
            </motion.g>

            {/* Confused Frown Mouth */}
            <motion.path
              d="M126 118 Q140 107 154 118 Q140 116 126 118 Z"
              fill="#3A1D28"
              stroke="#D98A9C"
              strokeWidth="2"
              animate={{ scaleY: [1, 1.15, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '140px 115px' }}
            />
          </motion.svg>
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
