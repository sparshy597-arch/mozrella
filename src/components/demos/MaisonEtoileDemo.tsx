import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Check } from 'lucide-react';

interface DemoProps {
  onBack: () => void;
  onBuildSimilar: (chip: string) => void;
}

const COURSES = [
  {
    num: 'Course I',
    name: 'Hokkaido Scallop Crudo',
    desc: 'White soy dashi, pickled green strawberry, finger lime, cold-pressed dill oil.',
    pairing: '2020 Domaine Vacheron Sancerre',
  },
  {
    num: 'Course II',
    name: 'Charred Maitake & Black Garlic',
    desc: 'Smoked chestnut velouté, crispy shallot, aged Comté emulsion.',
    pairing: '2019 Domaine de la Côte Pinot Noir',
  },
  {
    num: 'Course III',
    name: 'Dry-Aged Duck Breast',
    desc: 'Sour cherry jus, roasted salsify, wild thyme, fermented plum.',
    pairing: '2017 Côte-Rôtie Jamet',
  },
  {
    num: 'Course IV',
    name: 'Burnt Honey Mille-Feuille',
    desc: 'Brown butter diplomat, salted buckwheat praline, pear sorbet.',
    pairing: '2015 Château Suduiraut Sauternes',
  },
];

export function MaisonEtoileDemo({ onBack, onBuildSimilar }: DemoProps) {
  const [guests, setGuests] = useState('2 Guests');
  const [timeSlot, setTimeSlot] = useState('8:00 PM');
  const [reserved, setReserved] = useState(false);

  return (
    <div
      style={{
        backgroundColor: '#171B19',
        color: '#F0EAE0',
        fontFamily: "'Inter', sans-serif",
        minHeight: '100vh',
      }}
    >
      {/* Nav */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: '18px clamp(20px, 4vw, 48px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(23, 27, 25, 0.86)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(214, 198, 165, 0.14)',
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
            color: '#D6C6A5',
          }}
        >
          <ArrowLeft size={14} /> MOZRELLA®
        </button>

        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.4rem',
            letterSpacing: '0.12em',
            color: '#D6C6A5',
          }}
        >
          MAISON ÉTOILE
        </span>

        <a
          href="#maison-reserve"
          style={{
            fontSize: '0.8rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#F0EAE0',
            textDecoration: 'none',
          }}
        >
          Reserve
        </a>
      </header>

      {/* Beat 1: The Invitation */}
      <section
        style={{
          minHeight: '88vh',
          padding: '128px clamp(20px, 4vw, 48px) 72px',
          maxWidth: '1120px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          textAlign: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            fontSize: '0.75rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#D6C6A5',
            marginBottom: '20px',
          }}
        >
          Seasonal Tasting Menu · 18 Seats Nightly
        </div>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(3.2rem, 7.5vw, 6.4rem)',
            fontWeight: 500,
            lineHeight: 0.96,
            margin: '0 0 24px',
            maxWidth: '820px',
          }}
        >
          An evening worth remembering.
        </h1>
        <p style={{ color: '#B7B0A4', maxWidth: '520px', lineHeight: 1.65 }}>
          Modern European gastronomy guided by micro-seasons, open-hearth technique, and unhurried
          hospitality.
        </p>
        <a
          href="#maison-menu"
          className="tactile-btn"
          style={{
            marginTop: '32px',
            padding: '14px 28px',
            border: '1px solid #D6C6A5',
            color: '#D6C6A5',
            textDecoration: 'none',
            fontSize: '0.82rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          View Tasting Journey
        </a>
      </section>

      {/* Beat 2 & 3: Course-by-Course Scrollytelling Menu */}
      <section
        id="maison-menu"
        style={{
          padding: '80px clamp(20px, 4vw, 48px)',
          maxWidth: '960px',
          margin: '0 auto',
          borderTop: '1px solid rgba(214, 198, 165, 0.16)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.18em', color: '#D6C6A5' }}>
            AUTUMN TASTING · FOUR ACTS
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
          {COURSES.map((course, idx) => (
            <motion.div
              key={course.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              style={{
                borderBottom: '1px solid rgba(214, 198, 165, 0.14)',
                paddingBottom: '32px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '16px',
                alignItems: 'baseline',
              }}
            >
              <span style={{ fontSize: '0.78rem', letterSpacing: '0.14em', color: '#D6C6A5' }}>
                {course.num.toUpperCase()}
              </span>
              <div>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '2rem', margin: '0 0 8px', fontWeight: 500 }}>
                  {course.name}
                </h2>
                <p style={{ color: '#B7B0A4', margin: '0 0 10px', lineHeight: 1.55 }}>{course.desc}</p>
                <span style={{ fontSize: '0.8rem', color: '#743B43', fontStyle: 'italic' }}>
                  Pairing: {course.pairing}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Beat 4: Working Reservation Bar */}
      <section
        id="maison-reserve"
        style={{
          backgroundColor: '#111413',
          borderTop: '1px solid rgba(214, 198, 165, 0.18)',
          padding: '72px clamp(20px, 4vw, 48px)',
        }}
      >
        <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '2.6rem', margin: '0 0 24px', fontWeight: 500 }}>
            Reserve Your Table
          </h2>

          {reserved ? (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: '#D6C6A5', fontSize: '1.05rem' }}>
              <Check size={18} /> Demo reservation held for {guests} at {timeSlot}.
            </div>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                aria-label="Party size"
                style={{
                  padding: '13px 18px',
                  background: '#171B19',
                  color: '#F0EAE0',
                  border: '1px solid rgba(214, 198, 165, 0.28)',
                }}
              >
                <option>2 Guests</option>
                <option>4 Guests</option>
                <option>6 Guests (Chef&apos;s Counter)</option>
              </select>

              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                aria-label="Time slot"
                style={{
                  padding: '13px 18px',
                  background: '#171B19',
                  color: '#F0EAE0',
                  border: '1px solid rgba(214, 198, 165, 0.28)',
                }}
              >
                <option>7:00 PM</option>
                <option>8:00 PM</option>
                <option>9:15 PM</option>
              </select>

              <button
                type="button"
                onClick={() => setReserved(true)}
                className="tactile-btn"
                style={{
                  padding: '13px 26px',
                  backgroundColor: '#D6C6A5',
                  color: '#171B19',
                  border: 'none',
                  fontWeight: 600,
                }}
              >
                Confirm Seating
              </button>
            </div>
          )}

          <div style={{ marginTop: '36px' }}>
            <button
              type="button"
              onClick={() => onBuildSimilar('Web / App Dev')}
              className="tactile-btn"
              style={{
                padding: '12px 22px',
                borderRadius: '999px',
                border: '1px solid rgba(214, 198, 165, 0.35)',
                background: 'transparent',
                color: '#D6C6A5',
                fontSize: '0.82rem',
              }}
            >
              Build a restaurant site like this with MOZRELLA® ↗
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
