import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Check } from 'lucide-react';

interface DemoProps {
  onBack: () => void;
  onBuildSimilar: (chip: string) => void;
}

const SPACES = [
  {
    room: '01 · Living Pavilion',
    area: '1,450 sq.ft',
    material: 'Honed travertine floors, 14ft cedar-slat ceiling, floor-to-ceiling low-iron glass.',
    tone: '#26352E',
  },
  {
    room: '02 · Courtyard Pool',
    area: '680 sq.ft',
    material: 'Saltwater lap pool framed by ancient olive trees and limestone sun deck.',
    tone: '#3D483F',
  },
  {
    room: '03 · Primary Suite',
    area: '820 sq.ft',
    material: 'Private canyon terrace, monolithic limestone bath, custom white-oak millwork.',
    tone: '#4A433B',
  },
];

export function CasaVerdeDemo({ onBack, onBuildSimilar }: DemoProps) {
  const [activeSpace, setActiveSpace] = useState(SPACES[0]);
  const [enquired, setEnquired] = useState(false);

  return (
    <div
      style={{
        backgroundColor: '#E7E2D8',
        color: '#26352E',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        minHeight: '100vh',
      }}
    >
      {/* Top Bar */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: '16px clamp(20px, 4vw, 48px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(231, 226, 216, 0.88)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(38, 53, 46, 0.12)',
        }}
      >
        <button
          type="button"
          onClick={onBack}
          className="tactile-btn"
          style={{
            background: 'transparent',
            border: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.82rem',
            fontWeight: 600,
            color: '#26352E',
          }}
        >
          <ArrowLeft size={14} /> MOZRELLA®
        </button>

        <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: '1.35rem', letterSpacing: '0.04em' }}>
          Casa Verde Estates
        </span>

        <span style={{ fontSize: '0.72rem', letterSpacing: '0.1em', color: '#A17C51', fontWeight: 700 }}>
          CONCEPT SHOWCASE
        </span>
      </header>

      {/* Beat 1: The Residence */}
      <section
        style={{
          padding: '124px clamp(20px, 4vw, 48px) 72px',
          maxWidth: '1280px',
          margin: '0 auto',
        }}
      >
        <div style={{ fontSize: '0.78rem', letterSpacing: '0.14em', color: '#A17C51', fontWeight: 700, marginBottom: '14px' }}>
          ARCHITECTURAL CONCEPT · HILLSIDE RESIDENCE
        </div>
        <h1
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: 'clamp(3.2rem, 7vw, 6rem)',
            lineHeight: 0.94,
            fontWeight: 400,
            margin: '0 0 24px',
            maxWidth: '880px',
          }}
        >
          Limestone, light, and quiet horizon.
        </h1>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '16px',
            padding: '24px 0',
            borderTop: '1px solid rgba(38, 53, 46, 0.14)',
            borderBottom: '1px solid rgba(38, 53, 46, 0.14)',
            marginBottom: '40px',
          }}
        >
          {[
            ['5,800 sq.ft', 'Interior Living'],
            ['5 Beds · 6 Baths', 'Configuration'],
            ['0.8 Acres', 'Private Grounds'],
            ['Concept Demo', 'Fictional Showcase'],
          ].map(([val, lbl]) => (
            <div key={lbl}>
              <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: '1.65rem' }}>{val}</div>
              <div style={{ fontSize: '0.78rem', color: '#5A665F' }}>{lbl}</div>
            </div>
          ))}
        </div>

        {/* Beat 2 & 3: Interactive Room Gallery */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '28px',
            alignItems: 'center',
          }}
        >
          <motion.div
            key={activeSpace.room}
            initial={{ opacity: 0.6, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              aspectRatio: '16 / 10',
              backgroundColor: activeSpace.tone,
              borderRadius: '18px',
              padding: '28px',
              color: '#E7E2D8',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ fontSize: '0.75rem', letterSpacing: '0.14em', opacity: 0.78 }}>
              {activeSpace.area}
            </div>
            <div>
              <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: '2.1rem' }}>
                {activeSpace.room}
              </div>
              <p style={{ margin: '8px 0 0', opacity: 0.85, maxWidth: '420px', fontSize: '0.92rem' }}>
                {activeSpace.material}
              </p>
            </div>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {SPACES.map((space) => {
              const active = activeSpace.room === space.room;
              return (
                <button
                  key={space.room}
                  type="button"
                  onClick={() => setActiveSpace(space)}
                  className="tactile-btn"
                  style={{
                    textAlign: 'left',
                    padding: '18px 20px',
                    borderRadius: '14px',
                    border: '1px solid rgba(38, 53, 46, 0.16)',
                    backgroundColor: active ? '#26352E' : 'transparent',
                    color: active ? '#E7E2D8' : '#26352E',
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: '1rem' }}>{space.room}</div>
                  <div style={{ fontSize: '0.82rem', opacity: 0.78, marginTop: '4px' }}>{space.area}</div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Beat 4: Private Viewing Enquiry */}
      <section
        style={{
          backgroundColor: '#26352E',
          color: '#E7E2D8',
          padding: '72px clamp(20px, 4vw, 48px)',
        }}
      >
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '24px',
          }}
        >
          <div>
            <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: '2.5rem', margin: '0 0 8px', fontWeight: 400 }}>
              Request a Private Viewing
            </h2>
            <p style={{ color: '#B8C2BC', margin: 0 }}>
              Bespoke real estate experiences built to capture qualified high-net-worth inquiries.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
            {enquired ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#E7E2D8' }}>
                <Check size={16} /> Viewing request logged (Concept Demo)
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setEnquired(true)}
                className="tactile-btn"
                style={{
                  padding: '14px 24px',
                  borderRadius: '999px',
                  border: 'none',
                  backgroundColor: '#E7E2D8',
                  color: '#26352E',
                  fontWeight: 600,
                }}
              >
                Request Viewing
              </button>
            )}

            <button
              type="button"
              onClick={() => onBuildSimilar('Web / App Dev')}
              className="tactile-btn"
              style={{
                padding: '14px 24px',
                borderRadius: '999px',
                border: '1px solid rgba(231,226,216,0.35)',
                backgroundColor: 'transparent',
                color: '#E7E2D8',
                fontWeight: 600,
              }}
            >
              Build a real estate site like this ↗
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
