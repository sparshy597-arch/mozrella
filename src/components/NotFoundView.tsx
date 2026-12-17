import { motion } from 'motion/react';

interface NotFoundViewProps {
  onBack: () => void;
}

export function NotFoundView({ onBack }: NotFoundViewProps) {
  return (
    <section
      style={{
        minHeight: '100vh',
        backgroundColor: '#DDD4E8',
        color: '#111111',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 24px',
        position: 'relative',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '760px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          alignItems: 'center',
          gap: '40px',
        }}
      >
        {/* Startled Jumping Black Cat + Oval Shadow */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <motion.svg
            viewBox="0 0 240 220"
            width="230"
            height="210"
            aria-label="Startled black cat illustration"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ overflow: 'visible' }}
          >
            {/* Spiky frightened tail */}
            <path
              d="M148 120 L168 92 L162 84 L184 62 L178 52 L198 34 L190 72 L198 76 L180 100 L188 106 L166 130 Z"
              fill="#0A0A0A"
            />
            {/* Body & arched back */}
            <path
              d="M78 108 C78 82, 146 74, 158 110 C162 124, 154 140, 146 142 L134 142 L144 166 C146 172, 134 176, 130 168 L118 140 L94 142 L84 168 C80 176, 68 172, 72 164 L78 140 L60 160 C54 166, 44 158, 50 150 L74 124 Z"
              fill="#0A0A0A"
            />
            {/* Front paw */}
            <path
              d="M116 138 L128 172 C130 178, 142 176, 140 168 L128 134 Z"
              fill="#0A0A0A"
            />
            {/* Head + pointed ears */}
            <path
              d="M66 78 L62 42 L88 64 C96 60, 110 60, 118 64 L142 40 L138 78 C144 92, 138 114, 118 118 C98 122, 74 114, 66 96 Z"
              fill="#0A0A0A"
            />
            {/* Startled white eyes */}
            <ellipse cx="92" cy="86" rx="7.5" ry="11" fill="#DDD4E8" />
            <ellipse cx="114" cy="86" rx="7.5" ry="11" fill="#DDD4E8" />
            <ellipse cx="92" cy="86" rx="3" ry="6.5" fill="#0A0A0A" />
            <ellipse cx="114" cy="86" rx="3" ry="6.5" fill="#0A0A0A" />
          </motion.svg>

          {/* Oval drop shadow */}
          <motion.div
            animate={{ scaleX: [1, 0.9, 1], opacity: [0.95, 0.75, 0.95] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: '150px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: '#0A0A0A',
              marginTop: '4px',
            }}
          />
        </div>

        {/* 404 Typography & English Message */}
        <div>
          <h1
            style={{
              fontSize: 'clamp(4.5rem, 11vw, 7rem)',
              fontWeight: 900,
              lineHeight: 0.95,
              letterSpacing: '-0.04em',
              margin: '0 0 20px 0',
              color: '#0A0A0A',
            }}
          >
            404
          </h1>

          <p
            style={{
              fontSize: 'clamp(1.35rem, 2.8vw, 1.85rem)',
              fontWeight: 400,
              lineHeight: 1.32,
              margin: '0 0 18px 0',
              color: '#1A1A1A',
            }}
          >
            Oops!
            <br />
            Looks like something
            <br />
            went wrong :(
          </p>

          <p
            style={{
              fontSize: '15px',
              lineHeight: 1.55,
              margin: '0 0 22px 0',
              color: '#2B2830',
            }}
          >
            We&apos;ll try to fix this as fast as we can,
            <br />
            but we only have tiny paws.
          </p>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
            style={{
              display: 'inline-block',
              fontSize: '14px',
              color: '#3D3746',
              textDecoration: 'underline',
              textUnderlineOffset: '4px',
              cursor: 'pointer',
            }}
          >
            &lt; Go back
          </a>
        </div>
      </div>
    </section>
  );
}
