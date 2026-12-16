import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowUpRight, ShoppingBag, X } from 'lucide-react';

interface DemoProps {
  onBack: () => void;
  onBuildSimilar: (chip: string) => void;
}

const PIECES = [
  {
    id: 'coat-01',
    name: 'Sculpted Wool Overcoat',
    season: 'AW26 · Look 01',
    fabric: 'Double-faced Italian virgin wool · 620 gsm',
    price: '$1,280',
    tone: '#171715',
  },
  {
    id: 'dress-02',
    name: 'Draped Bias Slip',
    season: 'AW26 · Look 04',
    fabric: 'Heavyweight Japanese cupro silk · Matte finish',
    price: '$740',
    tone: '#963F32',
  },
  {
    id: 'trouser-03',
    name: 'Architectural Pleat Trouser',
    season: 'AW26 · Look 07',
    fabric: 'Structured dry-hand gabardine · Horn buttons',
    price: '$590',
    tone: '#423E3B',
  },
];

export function AtelierNorDemo({ onBack, onBuildSimilar }: DemoProps) {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const silhouetteScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const [bag, setBag] = useState<string[]>([]);
  const [bagOpen, setBagOpen] = useState(false);

  const addToBag = (name: string) => {
    setBag((prev) => [...prev, name]);
    setBagOpen(true);
  };

  return (
    <div
      style={{
        backgroundColor: '#EAE6DE',
        color: '#171715',
        fontFamily: "'Manrope', sans-serif",
        minHeight: '100vh',
      }}
    >
      {/* Minimal Editorial Nav */}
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
          background: 'rgba(234, 230, 222, 0.85)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(23, 23, 21, 0.1)',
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
            color: '#171715',
          }}
        >
          <ArrowLeft size={14} /> MOZRELLA®
        </button>

        <span
          style={{
            fontFamily: "'Bodoni Moda', serif",
            fontSize: '1.25rem',
            fontWeight: 600,
            letterSpacing: '0.14em',
          }}
        >
          ATELIER NØR
        </span>

        <button
          type="button"
          onClick={() => setBagOpen(true)}
          className="tactile-btn"
          style={{
            background: 'transparent',
            border: '1px solid rgba(23, 23, 21, 0.25)',
            borderRadius: '999px',
            padding: '7px 14px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            fontSize: '0.8rem',
            fontWeight: 600,
            color: '#171715',
          }}
        >
          <ShoppingBag size={14} /> Bag ({bag.length})
        </button>
      </header>

      {/* Beat 1: The Statement */}
      <section
        ref={heroRef}
        style={{
          minHeight: '96vh',
          padding: '120px clamp(20px, 4vw, 48px) 64px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '40px',
          alignItems: 'center',
          maxWidth: '1320px',
          margin: '0 auto',
        }}
      >
        <motion.div style={{ y: titleY }}>
          <div
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#963F32',
              fontWeight: 600,
              marginBottom: '18px',
            }}
          >
            Autumn / Winter 2026 · Stockholm &amp; Paris
          </div>
          <h1
            style={{
              fontFamily: "'Bodoni Moda', serif",
              fontSize: 'clamp(3.2rem, 7vw, 6.2rem)',
              lineHeight: 0.94,
              fontWeight: 500,
              letterSpacing: '-0.02em',
              margin: '0 0 24px',
            }}
          >
            Form carved from silence.
          </h1>
          <p style={{ maxWidth: '440px', color: '#5A564F', fontSize: '1rem', lineHeight: 1.6 }}>
            Limited-edition tailoring built around raw wool, unbleached linen, and architectural
            drape.
          </p>
          <a
            href="#nor-collection"
            className="tactile-btn"
            style={{
              marginTop: '28px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '14px 26px',
              backgroundColor: '#171715',
              color: '#EAE6DE',
              textDecoration: 'none',
              fontSize: '0.85rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            Explore the Collection <ArrowUpRight size={15} />
          </a>
        </motion.div>

        {/* Sculptural Campaign Frame */}
        <motion.div
          style={{
            scale: silhouetteScale,
            aspectRatio: '4 / 5',
            background:
              'radial-gradient(circle at 30% 25%, rgba(150, 63, 50, 0.28), transparent 55%), linear-gradient(160deg, #1E1D1B 0%, #11110F 100%)',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'flex-end',
            padding: '28px',
            color: '#EAE6DE',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '14% 20%',
              border: '1px solid rgba(234, 230, 222, 0.22)',
              borderRadius: '180px 180px 0 0',
            }}
          />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ fontSize: '0.72rem', letterSpacing: '0.16em', opacity: 0.7 }}>
              LOOK 01 · MONOLITH COAT
            </div>
            <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: '1.6rem', marginTop: '4px' }}>
              620gsm Virgin Wool
            </div>
          </div>
        </motion.div>
      </section>

      {/* Beat 2: The Collection */}
      <section
        id="nor-collection"
        style={{
          padding: '88px clamp(20px, 4vw, 48px)',
          maxWidth: '1320px',
          margin: '0 auto',
          borderTop: '1px solid rgba(23, 23, 21, 0.14)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '48px' }}>
          <h2 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', margin: 0 }}>
            The Collection
          </h2>
          <span style={{ fontSize: '0.8rem', letterSpacing: '0.12em', color: '#787269' }}>
            03 SELECTED PIECES
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '28px',
          }}
        >
          {PIECES.map((piece, idx) => (
            <motion.article
              key={piece.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              <div
                style={{
                  aspectRatio: '3 / 4',
                  backgroundColor: piece.tone,
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#EAE6DE',
                  padding: '24px',
                }}
              >
                <div
                  style={{
                    width: '52%',
                    height: '72%',
                    border: '1px solid rgba(234, 230, 222, 0.28)',
                    borderRadius: idx === 1 ? '999px' : '4px',
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    fontSize: '0.72rem',
                    letterSpacing: '0.14em',
                    opacity: 0.78,
                  }}
                >
                  {piece.season}
                </span>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <h3 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: '1.35rem', margin: 0 }}>
                    {piece.name}
                  </h3>
                  <span style={{ fontWeight: 600 }}>{piece.price}</span>
                </div>
                <p style={{ fontSize: '0.86rem', color: '#645F58', margin: '6px 0 14px' }}>
                  {piece.fabric}
                </p>
                <button
                  type="button"
                  onClick={() => addToBag(piece.name)}
                  className="tactile-btn"
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #171715',
                    background: 'transparent',
                    color: '#171715',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  Add to Bag
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Beat 3: The Craft */}
      <section
        style={{
          backgroundColor: '#171715',
          color: '#EAE6DE',
          padding: '96px clamp(20px, 4vw, 48px)',
        }}
      >
        <div
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '40px',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ fontSize: '0.75rem', letterSpacing: '0.16em', color: '#963F32', marginBottom: '14px' }}>
              THE CRAFT · MATERIALITY
            </div>
            <h2 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)', margin: '0 0 18px', lineHeight: 1.04 }}>
              Every seam is a structural line.
            </h2>
            <p style={{ color: '#A7A096', lineHeight: 1.7, maxWidth: '480px' }}>
              Each garment is cut in small batches of forty pieces, hand-finished with raw horn
              buttons and unlined French seams that age with the wearer.
            </p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
            }}
          >
            {[
              ['620 gsm', 'Biella Virgin Wool'],
              ['40 pcs', 'Numbered Batch Run'],
              ['100%', 'Traceable Mills'],
              ['14 hrs', 'Hand Tailoring / Coat'],
            ].map(([val, lbl]) => (
              <div key={lbl} style={{ border: '1px solid rgba(234,230,222,0.18)', padding: '24px' }}>
                <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: '1.9rem' }}>{val}</div>
                <div style={{ fontSize: '0.8rem', color: '#A7A096', marginTop: '6px' }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Persistent MOZRELLA Demo Bridge */}
      <div
        style={{
          position: 'fixed',
          right: '20px',
          bottom: '20px',
          zIndex: 55,
          display: 'flex',
          gap: '8px',
        }}
      >
        <button
          type="button"
          onClick={() => onBuildSimilar('E-Commerce')}
          className="tactile-btn"
          style={{
            padding: '12px 18px',
            borderRadius: '999px',
            border: 'none',
            backgroundColor: '#963F32',
            color: '#EAE6DE',
            fontSize: '0.8rem',
            fontWeight: 600,
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          }}
        >
          Build a fashion site like this ↗
        </button>
      </div>

      {/* Bag Drawer */}
      {bagOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            right: 0,
            bottom: 0,
            width: 'min(360px, 90vw)',
            backgroundColor: '#EAE6DE',
            borderLeft: '1px solid rgba(23,23,21,0.16)',
            zIndex: 70,
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <strong style={{ fontFamily: "'Bodoni Moda', serif", fontSize: '1.4rem' }}>Your Bag</strong>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>
            {bag.length === 0 ? (
              <p style={{ color: '#645F58' }}>Your bag is empty.</p>
            ) : (
              <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {bag.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setBagOpen(false);
              onBuildSimilar('E-Commerce');
            }}
            className="tactile-btn"
            style={{
              width: '100%',
              padding: '14px',
              backgroundColor: '#171715',
              color: '#EAE6DE',
              border: 'none',
              fontWeight: 600,
            }}
          >
            Want this store built? Start with MOZRELLA®
          </button>
        </div>
      )}
    </div>
  );
}
