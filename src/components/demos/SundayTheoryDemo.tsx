import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Coffee, MapPin } from 'lucide-react';

interface DemoProps {
  onBack: () => void;
  onBuildSimilar: (chip: string) => void;
}

const DRINKS = [
  {
    name: 'Oat Cortado',
    price: '$5.50',
    origin: 'Huehuetenango, Guatemala',
    notes: 'Toasted hazelnut, dark cocoa, velvety oat',
    brew: '18g in · 36g out · 28s pull',
  },
  {
    name: 'Kyoto Slow Drip',
    price: '$6.50',
    origin: 'Yirgacheffe, Ethiopia',
    notes: 'Bergamot, jasmine blossom, wild peach',
    brew: '8-hour cold extraction · 1:10 ratio',
  },
  {
    name: 'Cardamom Brown Sugar Latte',
    price: '$6.25',
    origin: 'Tarrazú, Costa Rica',
    notes: 'Crushed green cardamom, caramelized muscovado',
    brew: 'Double ristretto · House spiced syrup',
  },
  {
    name: 'Ceremonial Matcha Tonic',
    price: '$6.75',
    origin: 'Uji, Japan',
    notes: 'First-harvest umami, yuzu zest, crisp quinine',
    brew: 'Hand-whisked at 76°C over clear ice',
  },
];

export function SundayTheoryDemo({ onBack, onBuildSimilar }: DemoProps) {
  const [selectedDrink, setSelectedDrink] = useState(DRINKS[0]);

  return (
    <div
      style={{
        backgroundColor: '#E9E0D1',
        color: '#30241E',
        fontFamily: "'DM Sans', sans-serif",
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
          background: 'rgba(233, 224, 209, 0.88)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(48, 36, 30, 0.12)',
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
            color: '#30241E',
          }}
        >
          <ArrowLeft size={14} /> MOZRELLA®
        </button>

        <span style={{ fontFamily: "'Fraunces', serif", fontSize: '1.3rem', fontWeight: 600 }}>
          Sunday Theory
        </span>

        <a
          href="#sunday-visit"
          style={{
            fontSize: '0.82rem',
            fontWeight: 600,
            color: '#777B50',
            textDecoration: 'none',
          }}
        >
          Hours &amp; Map
        </a>
      </header>

      {/* Beat 1: The First Pour */}
      <section
        style={{
          minHeight: '88vh',
          padding: '128px clamp(20px, 4vw, 48px) 72px',
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '48px',
          alignItems: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: '#B66D4E',
              fontSize: '0.8rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            <Coffee size={15} /> Small-Batch Roastery &amp; Bakehouse
          </div>
          <h1
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 'clamp(3rem, 6.4vw, 5.4rem)',
              lineHeight: 0.96,
              margin: '0 0 22px',
              fontWeight: 500,
            }}
          >
            A slower kind of coffee.
          </h1>
          <p style={{ color: '#5E4D43', fontSize: '1.05rem', lineHeight: 1.6, maxWidth: '460px' }}>
            Single-origin beans roasted every Tuesday, hand-poured over stoneware, and paired with
            warm cardamom buns.
          </p>
          <a
            href="#sunday-menu"
            className="tactile-btn"
            style={{
              marginTop: '28px',
              display: 'inline-block',
              padding: '14px 26px',
              borderRadius: '999px',
              backgroundColor: '#30241E',
              color: '#E9E0D1',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '0.9rem',
            }}
          >
            Explore the Pour Menu
          </a>
        </motion.div>

        <div
          style={{
            aspectRatio: '1 / 1',
            borderRadius: '28px',
            background:
              'radial-gradient(circle at 50% 45%, #B66D4E 0%, #30241E 72%)',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#E9E0D1',
            padding: '32px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: '68%',
              height: '68%',
              borderRadius: '50%',
              border: '1px solid rgba(233, 224, 209, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <span style={{ fontSize: '0.75rem', letterSpacing: '0.16em', opacity: 0.75 }}>
              TODAY&apos;S ROAST
            </span>
            <span style={{ fontFamily: "'Fraunces', serif", fontSize: '1.9rem' }}>
              93°C · 2:45 Pour
            </span>
          </div>
        </div>
      </section>

      {/* Beat 2: Interactive Menu */}
      <section
        id="sunday-menu"
        style={{
          padding: '80px clamp(20px, 4vw, 48px)',
          maxWidth: '1200px',
          margin: '0 auto',
          borderTop: '1px solid rgba(48, 36, 30, 0.14)',
        }}
      >
        <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', margin: '0 0 36px' }}>
          Select a pour to inspect its notes.
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px',
            alignItems: 'start',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {DRINKS.map((drink) => {
              const active = selectedDrink.name === drink.name;
              return (
                <button
                  key={drink.name}
                  type="button"
                  onClick={() => setSelectedDrink(drink)}
                  className="tactile-btn"
                  style={{
                    textAlign: 'left',
                    padding: '18px 20px',
                    borderRadius: '16px',
                    border: '1px solid rgba(48, 36, 30, 0.14)',
                    backgroundColor: active ? '#30241E' : 'rgba(255,255,255,0.35)',
                    color: active ? '#E9E0D1' : '#30241E',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontFamily: "'Fraunces', serif", fontSize: '1.2rem' }}>{drink.name}</span>
                  <span style={{ fontWeight: 600 }}>{drink.price}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={selectedDrink.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              backgroundColor: '#DFD4C2',
              borderRadius: '24px',
              padding: '32px',
              border: '1px solid rgba(48, 36, 30, 0.12)',
            }}
          >
            <div style={{ fontSize: '0.78rem', letterSpacing: '0.12em', color: '#777B50', fontWeight: 700 }}>
              ORIGIN · {selectedDrink.origin.toUpperCase()}
            </div>
            <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '2rem', margin: '10px 0 12px' }}>
              {selectedDrink.name}
            </h3>
            <p style={{ fontSize: '1.05rem', color: '#4E3E35', margin: '0 0 20px' }}>
              <strong>Tasting Notes:</strong> {selectedDrink.notes}
            </p>
            <div
              style={{
                paddingTop: '16px',
                borderTop: '1px solid rgba(48, 36, 30, 0.14)',
                fontSize: '0.88rem',
                color: '#6A584E',
              }}
            >
              Brew Spec: {selectedDrink.brew}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Beat 3 & 4: Location */}
      <section
        id="sunday-visit"
        style={{
          backgroundColor: '#30241E',
          color: '#E9E0D1',
          padding: '72px clamp(20px, 4vw, 48px)',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '24px',
          }}
        >
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#B66D4E', fontSize: '0.82rem' }}>
              <MapPin size={15} /> YOUR USUAL SPOT
            </div>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: '2.2rem', margin: '8px 0' }}>
              Open Daily · 7:30 AM – 6:00 PM
            </h2>
            <p style={{ color: '#C5B8A8', margin: 0 }}>142 Linden Lane · Quiet courtyard seating &amp; fast Wi-Fi</p>
          </div>
          <button
            type="button"
            onClick={() => onBuildSimilar('Web / App Dev')}
            className="tactile-btn"
            style={{
              padding: '14px 24px',
              borderRadius: '999px',
              border: 'none',
              backgroundColor: '#B66D4E',
              color: '#FFFFFF',
              fontWeight: 600,
            }}
          >
            Build a café site like this ↗
          </button>
        </div>
      </section>
    </div>
  );
}
