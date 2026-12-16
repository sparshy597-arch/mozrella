import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Minus, Plus, X, ZoomIn } from 'lucide-react';

interface DemoProps {
  onBack: () => void;
  onBuildSimilar: (chip: string) => void;
}

interface ProductPiece {
  id: string;
  name: string;
  material: string;
  color: string;
  swatch: string;
  price: number;
  image: string;
  secondaryImage: string;
  description: string;
  care: string;
  sizes: { label: string; available: boolean }[];
}

interface BagItem {
  piece: ProductPiece;
  size: string;
  qty: number;
}

const BASE = import.meta.env.BASE_URL;

const PIECES: ProductPiece[] = [
  {
    id: 'monolith-coat',
    name: 'Monolith Wool Overcoat',
    material: 'Double-Faced Virgin Wool · 620 gsm',
    color: 'Obsidian',
    swatch: '#171715',
    price: 1280,
    image: `${BASE}demos/fashion/look-01-coat.jpg`,
    secondaryImage: `${BASE}demos/fashion/craft-wool.jpg`,
    description:
      'Cut with a dropped architectural shoulder and belted waist in heavyweight Biella virgin wool. Unlined interior with hand-finished French seams and matte horn buttons.',
    care: 'Specialist dry clean only. Brush lightly with a soft garment brush along the nap.',
    sizes: [
      { label: 'XS', available: true },
      { label: 'S', available: true },
      { label: 'M', available: true },
      { label: 'L', available: true },
      { label: 'XL', available: false },
    ],
  },
  {
    id: 'bias-slip',
    name: 'Oxide Bias Slip Dress',
    material: 'Heavyweight Japanese Cupro Silk',
    color: 'Oxide',
    swatch: '#963F32',
    price: 740,
    image: `${BASE}demos/fashion/look-02-silk.jpg`,
    secondaryImage: `${BASE}demos/fashion/hero-editorial.jpg`,
    description:
      'Cut on a true 45-degree bias for fluid movement and natural drape. Softly cowled neckline with fine rouleau straps and matte sand-washed finish.',
    care: 'Cool hand wash or delicate dry clean. Steam lightly on reverse.',
    sizes: [
      { label: 'XS', available: true },
      { label: 'S', available: true },
      { label: 'M', available: true },
      { label: 'L', available: false },
      { label: 'XL', available: true },
    ],
  },
  {
    id: 'atelier-trench',
    name: 'North-Light Tailored Coat',
    material: 'Brushed Charcoal Merino Twill',
    color: 'Charcoal',
    swatch: '#383633',
    price: 1150,
    image: `${BASE}demos/fashion/hero-editorial.jpg`,
    secondaryImage: `${BASE}demos/fashion/craft-wool.jpg`,
    description:
      'Double-breasted silhouette structured through canvas chest layering without rigid padding. Designed to layer cleanly over knitwear.',
    care: 'Air on a wide cedar hanger after wear. Specialist dry clean.',
    sizes: [
      { label: 'XS', available: false },
      { label: 'S', available: true },
      { label: 'M', available: true },
      { label: 'L', available: true },
      { label: 'XL', available: true },
    ],
  },
  {
    id: 'horn-jacket',
    name: 'Atelier Horn-Button Jacket',
    material: '100% Virgin Wool · Hand-Stitched',
    color: 'Deep Slate',
    swatch: '#242321',
    price: 920,
    image: `${BASE}demos/fashion/craft-wool.jpg`,
    secondaryImage: `${BASE}demos/fashion/look-01-coat.jpg`,
    description:
      'Cropped boxy tailoring featuring pick-stitched lapels, custom-milled horn closures, and reinforced felled seams built for decades of wear.',
    care: 'Spot clean or specialist dry clean only.',
    sizes: [
      { label: 'XS', available: true },
      { label: 'S', available: true },
      { label: 'M', available: false },
      { label: 'L', available: true },
      { label: 'XL', available: true },
    ],
  },
];

const MATERIALS = [
  {
    name: 'Merino Wool',
    image: `${BASE}demos/fashion/craft-wool.jpg`,
    composition: '100% Extra-Fine Virgin Merino (620 gsm)',
    origin: 'Biella, Northern Italy',
    finish: 'Double-faced brushed twill, unlined interior',
    construction: 'Hand-felled French seams · Natural horn buttons',
  },
  {
    name: 'Cupro Silk',
    image: `${BASE}demos/fashion/look-02-silk.jpg`,
    composition: '100% Bemberg Cupro & Mulberry Silk',
    origin: 'Kyoto Prefecture, Japan',
    finish: 'Sand-washed matte sheen, bias-cut drape',
    construction: 'Micro-rolled hem · Zero synthetic lining',
  },
  {
    name: 'Tailored Canvas',
    image: `${BASE}demos/fashion/hero-editorial.jpg`,
    composition: '92% Virgin Wool, 8% Cashmere',
    origin: 'Huddersfield, United Kingdom',
    finish: 'Soft north-light matte weave',
    construction: 'Floating horsehair chest canvas · Pick-stitched lapel',
  },
  {
    name: 'Structured Twill',
    image: `${BASE}demos/fashion/look-01-coat.jpg`,
    composition: '100% Combed Organic Wool Twill',
    origin: 'Borås, Sweden',
    finish: 'Dense water-repellent dry hand',
    construction: 'Reinforced welt pockets · Belted waist',
  },
];

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function AtelierNorDemo({ onBack, onBuildSimilar }: DemoProps) {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const { scrollY, scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const { scrollYProgress: runwayProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });
  const heroImageScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const kineticX = useTransform(runwayProgress, [0, 1], ['8%', '-18%']);

  const [scrolledNav, setScrolledNav] = useState(false);
  const [runwayStep, setRunwayStep] = useState(0);
  const [activeLookImage, setActiveLookImage] = useState(PIECES[0].image);
  const [activeMaterialIdx, setActiveMaterialIdx] = useState(0);

  const [quickViewPiece, setQuickViewPiece] = useState<ProductPiece | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [careOpen, setCareOpen] = useState(false);

  const [zoomImage, setZoomImage] = useState<{ src: string; caption: string } | null>(null);
  const [zoomScale, setZoomScale] = useState(1);

  const [bag, setBag] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [bagNotice, setBagNotice] = useState(false);

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setScrolledNav(latest > 60);
    });
  }, [scrollY]);

  useEffect(() => {
    return runwayProgress.on('change', (v) => {
      if (v < 0.34) setRunwayStep(0);
      else if (v < 0.68) setRunwayStep(1);
      else setRunwayStep(2);
    });
  }, [runwayProgress]);

  const totalCount = bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = bag.reduce((sum, item) => sum + item.piece.price * item.qty, 0);

  const openQuickView = (piece: ProductPiece) => {
    setQuickViewPiece(piece);
    setSelectedSize(null);
    setCareOpen(false);
  };

  const handleAddToBag = () => {
    if (!quickViewPiece || !selectedSize) return;
    setBag((prev) => {
      const existing = prev.find(
        (i) => i.piece.id === quickViewPiece.id && i.size === selectedSize
      );
      if (existing) {
        return prev.map((i) =>
          i.piece.id === quickViewPiece.id && i.size === selectedSize
            ? { ...i, qty: i.qty + 1 }
            : i
        );
      }
      return [...prev, { piece: quickViewPiece, size: selectedSize, qty: 1 }];
    });
    setQuickViewPiece(null);
    setBagOpen(true);
    setBagNotice(true);
    window.setTimeout(() => setBagNotice(false), 1800);
  };

  const updateQty = (id: string, size: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.piece.id === id && item.size === size
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const activeMat = MATERIALS[activeMaterialIdx];

  return (
    <div
      style={{
        backgroundColor: '#EAE6DE',
        color: '#171715',
        fontFamily: "'Manrope', sans-serif",
        minHeight: '100vh',
      }}
    >
      {/* Scroll-Aware Editorial Navigation */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: scrolledNav ? '60px' : '72px',
          padding: '0 clamp(20px, 5.5vw, 72px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: scrolledNav ? 'rgba(234, 230, 222, 0.96)' : 'transparent',
          borderBottom: scrolledNav ? '1px solid rgba(23, 23, 21, 0.16)' : '1px solid transparent',
          transition: 'height 280ms ease, background-color 280ms ease, border-color 280ms ease',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button
            type="button"
            onClick={onBack}
            className="tactile-btn"
            style={{
              background: 'transparent',
              border: 'none',
              padding: 0,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              color: '#171715',
            }}
          >
            <ArrowLeft size={13} /> MOZRELLA®
          </button>

          <span
            style={{
              fontFamily: "'Bodoni Moda', serif",
              fontSize: '1.15rem',
              fontWeight: 500,
              letterSpacing: '0.14em',
            }}
          >
            ATELIER NØR
          </span>
        </div>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <a
            href="#nor-lookbook"
            className="col-hide-sm"
            style={{
              fontSize: '0.78rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              color: '#171715',
            }}
          >
            Collection
          </a>
          <a
            href="#nor-material"
            className="col-hide-sm"
            style={{
              fontSize: '0.78rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              color: '#171715',
            }}
          >
            Studio
          </a>
          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="tactile-btn"
            style={{
              background: 'transparent',
              border: 'none',
              padding: '6px 0',
              fontSize: '0.78rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: bagNotice ? '#963F32' : '#171715',
            }}
          >
            BAG ({String(totalCount).padStart(2, '0')})
          </button>
        </nav>
      </header>

      {/* 01 — THE OPENING: Full-Bleed Campaign Hero */}
      <section
        ref={heroRef}
        style={{
          position: 'relative',
          height: '92vh',
          minHeight: '620px',
          overflow: 'hidden',
          backgroundColor: '#EAE6DE',
        }}
      >
        <motion.img
          src={`${BASE}demos/fashion/hero-editorial.jpg`}
          alt="ATELIER NØR Autumn/Winter 2026 editorial campaign"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
          style={{
            scale: heroImageScale,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 20%',
            display: 'block',
          }}
        />

        {/* Subtle bottom gradient for editorial legibility */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(234,230,222,0) 45%, rgba(23,23,21,0.52) 100%)',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            position: 'absolute',
            left: 'clamp(20px, 5.5vw, 72px)',
            right: 'clamp(20px, 5.5vw, 72px)',
            bottom: 'clamp(28px, 5vh, 52px)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '24px',
            color: '#EAE6DE',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: EASE_EDITORIAL }}
          >
            <div
              style={{
                fontSize: '0.75rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                opacity: 0.86,
                marginBottom: '12px',
              }}
            >
              COLLECTION Nº 04 — 2026 · COPENHAGEN / 56° N
            </div>
            <h1
              style={{
                fontFamily: "'Bodoni Moda', serif",
                fontSize: 'clamp(3rem, 7.8vw, 7.2rem)',
                lineHeight: 0.92,
                fontWeight: 400,
                margin: 0,
              }}
            >
              A Study in
              <br />
              Quiet Form.
            </h1>
          </motion.div>

          <a
            href="#nor-lookbook"
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#EAE6DE',
              textDecoration: 'none',
              paddingBottom: '6px',
              borderBottom: '1px solid rgba(234, 230, 222, 0.5)',
            }}
          >
            01 / 04 — THE OPENING · SCROLL TO DISCOVER ↓
          </a>
        </div>
      </section>

      {/* PINNED RUNWAY CHAPTER (Awwwards / VONDER-style scroll-scrubbed silhouette stage) */}
      <section
        ref={runwayRef}
        style={{
          position: 'relative',
          height: '240vh',
          backgroundColor: '#171715',
          color: '#EAE6DE',
        }}
      >
        <div
          style={{
            position: 'sticky',
            top: 0,
            height: '100vh',
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            alignItems: 'center',
            padding: '0 clamp(20px, 5.5vw, 72px)',
            gap: '32px',
          }}
        >
          {/* Kinetic Background Watermark */}
          <motion.div
            style={{
              x: kineticX,
              position: 'absolute',
              top: '50%',
              left: 0,
              translateY: '-50%',
              fontFamily: "'Bodoni Moda', serif",
              fontSize: 'clamp(5rem, 16vw, 15rem)',
              whiteSpace: 'nowrap',
              color: 'rgba(234, 230, 222, 0.04)',
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          >
            SILHOUETTE · DRAPE · STRUCTURE ·
          </motion.div>

          {/* Left Narrative */}
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '460px' }}>
            <div style={{ fontSize: '0.72rem', letterSpacing: '0.16em', color: '#963F32', fontWeight: 600, marginBottom: '12px' }}>
              RUNWAY SEQUENCE · 0{runwayStep + 1} / 03
            </div>
            <h2 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)', fontWeight: 400, lineHeight: 1.02, margin: '0 0 16px' }}>
              {PIECES[runwayStep].name}
            </h2>
            <p style={{ color: '#A7A096', lineHeight: 1.65, margin: '0 0 24px' }}>
              {PIECES[runwayStep].description}
            </p>
            <button
              type="button"
              onClick={() => openQuickView(PIECES[runwayStep])}
              className="tactile-btn"
              style={{
                padding: '13px 22px',
                borderRadius: '999px',
                border: '1px solid rgba(234, 230, 222, 0.35)',
                backgroundColor: 'transparent',
                color: '#EAE6DE',
                fontSize: '0.78rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              Shop This Look +
            </button>
          </div>

          {/* Center-Right Pinned Garment Plate with Hotspot */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              aspectRatio: '4 / 5',
              maxHeight: '76vh',
              justifySelf: 'center',
              width: 'min(440px, 100%)',
              overflow: 'hidden',
              backgroundColor: '#22201E',
            }}
          >
            <motion.img
              key={PIECES[runwayStep].id}
              src={PIECES[runwayStep].image}
              alt={PIECES[runwayStep].name}
              initial={{ opacity: 0.35, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <button
              type="button"
              onClick={() => openQuickView(PIECES[runwayStep])}
              aria-label={`Inspect ${PIECES[runwayStep].name}`}
              style={{
                position: 'absolute',
                top: '44%',
                left: '52%',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                border: '1px solid #EAE6DE',
                backgroundColor: 'rgba(23, 23, 21, 0.65)',
                color: '#EAE6DE',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              +
            </button>
          </div>
        </div>
      </section>

      {/* 02 — THE LOOKBOOK: Sticky Split-Screen */}
      <section
        id="nor-lookbook"
        style={{
          padding: 'clamp(72px, 10vw, 140px) clamp(20px, 5.5vw, 72px)',
          maxWidth: '1440px',
          margin: '0 auto',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'clamp(28px, 4vw, 56px)',
            alignItems: 'start',
          }}
        >
          {/* Left Sticky Editorial Panel */}
          <div style={{ position: 'sticky', top: '84px' }}>
            <div
              style={{
                fontSize: '0.75rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#963F32',
                fontWeight: 600,
                marginBottom: '12px',
              }}
            >
              CHAPTER 02 / THE LOOKBOOK
            </div>
            <h2
              style={{
                fontFamily: "'Bodoni Moda', serif",
                fontSize: 'clamp(2rem, 3.6vw, 3rem)',
                fontWeight: 400,
                lineHeight: 1.05,
                margin: '0 0 16px',
              }}
            >
              Sculpted silhouettes for colder light.
            </h2>
            <p style={{ color: '#5E5952', lineHeight: 1.65, maxWidth: '400px', marginBottom: '24px' }}>
              Hover or select any piece to inspect its drape, open quick-view sizing, or zoom
              directly into the fabric weave.
            </p>

            <div
              style={{
                aspectRatio: '4 / 5',
                overflow: 'hidden',
                backgroundColor: '#DDD7CC',
                cursor: 'zoom-in',
              }}
              onClick={() =>
                setZoomImage({ src: activeLookImage, caption: 'ATELIER NØR — Campaign Plate' })
              }
            >
              <motion.img
                key={activeLookImage}
                src={activeLookImage}
                alt="Selected lookbook plate"
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35 }}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
          </div>

          {/* Right 2-Column Asymmetric Product Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '36px 22px',
            }}
          >
            {PIECES.map((piece) => (
              <article
                key={piece.id}
                onMouseEnter={() => setActiveLookImage(piece.image)}
                style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
              >
                <div
                  onClick={() => openQuickView(piece)}
                  style={{
                    aspectRatio: '4 / 5',
                    overflow: 'hidden',
                    backgroundColor: '#DDD7CC',
                    position: 'relative',
                    cursor: 'pointer',
                  }}
                >
                  <motion.img
                    src={piece.image}
                    alt={piece.name}
                    whileHover={{ scale: 1.025 }}
                    transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      right: '12px',
                      bottom: '12px',
                      padding: '6px 11px',
                      backgroundColor: 'rgba(234, 230, 222, 0.9)',
                      fontSize: '0.68rem',
                      fontWeight: 600,
                      letterSpacing: '0.12em',
                      color: '#171715',
                    }}
                  >
                    QUICK VIEW +
                  </span>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <h3 style={{ fontSize: '0.96rem', fontWeight: 600, margin: 0 }}>{piece.name}</h3>
                    <span style={{ fontSize: '0.92rem', color: '#5E5952' }}>${piece.price}</span>
                  </div>
                  <div
                    style={{
                      fontSize: '0.75rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: '#787269',
                      marginTop: '4px',
                    }}
                  >
                    {piece.material} · {piece.color}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <hr style={{ height: '1px', background: 'rgba(23, 23, 21, 0.18)', border: 0, margin: '0 clamp(20px, 5.5vw, 72px)' }} />

      {/* 03 — THE MATERIAL STUDY */}
      <section
        id="nor-material"
        style={{
          padding: 'clamp(72px, 10vw, 140px) clamp(20px, 5.5vw, 72px)',
          maxWidth: '1440px',
          margin: '0 auto',
        }}
      >
        <div
          style={{
            fontSize: '0.75rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#963F32',
            fontWeight: 600,
            marginBottom: '36px',
          }}
        >
          CHAPTER 03 / MATERIAL STUDY
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '36px',
            alignItems: 'center',
          }}
        >
          {/* Left: Material Index */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {MATERIALS.map((mat, idx) => {
              const active = idx === activeMaterialIdx;
              return (
                <button
                  key={mat.name}
                  type="button"
                  onClick={() => setActiveMaterialIdx(idx)}
                  className="tactile-btn"
                  style={{
                    textAlign: 'left',
                    background: 'transparent',
                    border: 'none',
                    borderBottom: '1px solid rgba(23, 23, 21, 0.14)',
                    padding: '16px 0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontFamily: "'Bodoni Moda', serif",
                    fontSize: '1.6rem',
                    color: active ? '#171715' : '#969087',
                  }}
                >
                  <span>{mat.name}</span>
                  {active && (
                    <span
                      style={{
                        width: '24px',
                        height: '1px',
                        backgroundColor: '#963F32',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Center: Macro Photography (click to zoom) */}
          <div
            onClick={() => setZoomImage({ src: activeMat.image, caption: activeMat.name })}
            style={{
              aspectRatio: '1 / 1',
              overflow: 'hidden',
              backgroundColor: '#DDD7CC',
              position: 'relative',
              cursor: 'zoom-in',
            }}
          >
            <motion.img
              key={activeMat.image}
              src={activeMat.image}
              alt={activeMat.name}
              initial={{ opacity: 0.45 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <span
              style={{
                position: 'absolute',
                right: '14px',
                bottom: '14px',
                padding: '7px 12px',
                backgroundColor: 'rgba(234, 230, 222, 0.9)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.7rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
              }}
            >
              <ZoomIn size={13} /> INSPECT WEAVE
            </span>
          </div>

          {/* Right: Material Specifications */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {[
              ['Composition', activeMat.composition],
              ['Origin', activeMat.origin],
              ['Finish', activeMat.finish],
              ['Construction', activeMat.construction],
            ].map(([label, val]) => (
              <div
                key={label}
                style={{
                  borderBottom: '1px solid rgba(23, 23, 21, 0.14)',
                  paddingBottom: '12px',
                }}
              >
                <div
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#787269',
                  }}
                >
                  {label}
                </div>
                <div style={{ fontSize: '0.96rem', marginTop: '4px', fontWeight: 500 }}>{val}</div>
              </div>
            ))}
            <div style={{ fontSize: '0.75rem', color: '#787269' }}>
              Concept material study · Fictional sample specifications
            </div>
          </div>
        </div>
      </section>

      {/* 04 & 05 — THE FINAL EDIT + MOZRELLA CTA */}
      <section
        style={{
          backgroundColor: '#171715',
          color: '#EAE6DE',
          padding: '88px clamp(20px, 5.5vw, 72px)',
        }}
      >
        <div
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '28px',
          }}
        >
          <div>
            <div style={{ fontSize: '0.74rem', letterSpacing: '0.16em', color: '#A7A096', marginBottom: '10px' }}>
              BUILT BY MOZRELLA® · FASHION E-COMMERCE ARCHITECTURE
            </div>
            <h2 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 'clamp(2rem, 4vw, 3.2rem)', margin: 0, fontWeight: 400 }}>
              Want this level of craft for your brand?
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onBuildSimilar('E-Commerce')}
            className="tactile-btn"
            style={{
              padding: '15px 26px',
              borderRadius: '999px',
              border: 'none',
              backgroundColor: '#EAE6DE',
              color: '#171715',
              fontSize: '0.82rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            Build a fashion store like this <ArrowUpRight size={15} />
          </button>
        </div>
      </section>

      {/* Quick-View Drawer (480px) */}
      <AnimatePresence>
        {quickViewPiece && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewPiece(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 70,
              backgroundColor: 'rgba(23, 23, 21, 0.35)',
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: 'min(480px, 100vw)',
                height: '100%',
                backgroundColor: '#EAE6DE',
                padding: '32px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.72rem', letterSpacing: '0.14em', color: '#787269' }}>
                  QUICK VIEW · SAMPLE INVENTORY
                </span>
                <button
                  type="button"
                  onClick={() => setQuickViewPiece(null)}
                  aria-label="Close quick view"
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px' }}
                >
                  <X size={20} />
                </button>
              </div>

              <div
                onClick={() =>
                  setZoomImage({ src: quickViewPiece.secondaryImage, caption: quickViewPiece.name })
                }
                style={{ aspectRatio: '4 / 5', overflow: 'hidden', backgroundColor: '#DDD7CC', cursor: 'zoom-in' }}
              >
                <img
                  src={quickViewPiece.image}
                  alt={quickViewPiece.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <h3 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: '1.7rem', margin: 0 }}>
                  {quickViewPiece.name}
                </h3>
                <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>${quickViewPiece.price}</span>
              </div>

              <p style={{ fontSize: '0.92rem', color: '#5E5952', lineHeight: 1.6, margin: 0 }}>
                {quickViewPiece.description}
              </p>

              {/* Swatch */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.82rem' }}>
                <span
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    backgroundColor: quickViewPiece.swatch,
                    border: '1px solid rgba(23,23,21,0.3)',
                  }}
                />
                <span>Color: {quickViewPiece.color}</span>
              </div>

              {/* Size Selector */}
              <div>
                <div style={{ fontSize: '0.74rem', letterSpacing: '0.12em', marginBottom: '10px' }}>
                  SELECT SIZE
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {quickViewPiece.sizes.map((s) => {
                    const isSelected = selectedSize === s.label;
                    return (
                      <button
                        key={s.label}
                        type="button"
                        disabled={!s.available}
                        onClick={() => setSelectedSize(s.label)}
                        style={{
                          minWidth: '48px',
                          height: '44px',
                          border: isSelected
                            ? '1px solid #171715'
                            : '1px solid rgba(23, 23, 21, 0.25)',
                          backgroundColor: isSelected ? '#171715' : 'transparent',
                          color: !s.available
                            ? '#A7A096'
                            : isSelected
                            ? '#EAE6DE'
                            : '#171715',
                          opacity: s.available ? 1 : 0.45,
                          cursor: s.available ? 'pointer' : 'not-allowed',
                          fontWeight: 600,
                          fontSize: '0.8rem',
                        }}
                      >
                        {s.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                disabled={!selectedSize}
                onClick={handleAddToBag}
                className="tactile-btn"
                style={{
                  width: '100%',
                  padding: '15px',
                  backgroundColor: selectedSize ? '#171715' : '#C9C3B8',
                  color: '#EAE6DE',
                  border: 'none',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  cursor: selectedSize ? 'pointer' : 'not-allowed',
                }}
              >
                {selectedSize ? `Add to Bag — Size ${selectedSize}` : 'Select a Size'}
              </button>

              {/* Fabric & Care Accordion */}
              <div style={{ borderTop: '1px solid rgba(23,23,21,0.16)', paddingTop: '12px' }}>
                <button
                  type="button"
                  onClick={() => setCareOpen((p) => !p)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    background: 'transparent',
                    border: 'none',
                    padding: '6px 0',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    cursor: 'pointer',
                  }}
                >
                  <span>FABRIC &amp; CARE</span>
                  <span>{careOpen ? '−' : '+'}</span>
                </button>
                {careOpen && (
                  <p style={{ fontSize: '0.84rem', color: '#5E5952', marginTop: '8px', lineHeight: 1.55 }}>
                    {quickViewPiece.material}. {quickViewPiece.care}
                  </p>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Translucent Glass Shopping Bag Drawer */}
      <AnimatePresence>
        {bagOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBagOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 75,
              backgroundColor: 'rgba(23, 23, 21, 0.3)',
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: 'min(420px, 100vw)',
                height: '100%',
                background: 'rgba(234, 230, 222, 0.94)',
                backdropFilter: 'blur(18px)',
                WebkitBackdropFilter: 'blur(18px)',
                borderLeft: '1px solid rgba(23, 23, 21, 0.12)',
                padding: '32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <strong style={{ fontFamily: "'Bodoni Moda', serif", fontSize: '1.5rem' }}>
                    Shopping Bag ({totalCount})
                  </strong>
                  <button
                    type="button"
                    onClick={() => setBagOpen(false)}
                    aria-label="Close bag"
                    style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
                  >
                    <X size={20} />
                  </button>
                </div>

                {bag.length === 0 ? (
                  <p style={{ color: '#5E5952' }}>Your bag is currently empty.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    {bag.map((item) => (
                      <div
                        key={`${item.piece.id}-${item.size}`}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '64px 1fr',
                          gap: '14px',
                          borderBottom: '1px solid rgba(23, 23, 21, 0.12)',
                          paddingBottom: '14px',
                        }}
                      >
                        <img
                          src={item.piece.image}
                          alt={item.piece.name}
                          style={{ width: '64px', height: '80px', objectFit: 'cover' }}
                        />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{item.piece.name}</div>
                          <div style={{ fontSize: '0.78rem', color: '#787269', margin: '3px 0 8px' }}>
                            Size {item.size} · ${item.piece.price}
                          </div>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                            <button
                              type="button"
                              onClick={() => updateQty(item.piece.id, item.size, -1)}
                              style={{ border: '1px solid rgba(23,23,21,0.2)', background: 'transparent', width: '26px', height: '26px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                              <Minus size={12} />
                            </button>
                            <span style={{ fontSize: '0.84rem' }}>{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.piece.id, item.size, 1)}
                              style={{ border: '1px solid rgba(23,23,21,0.2)', background: 'transparent', width: '26px', height: '26px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div style={{ borderTop: '1px solid rgba(23, 23, 21, 0.16)', paddingTop: '18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontWeight: 600 }}>
                  <span>Subtotal</span>
                  <span>${subtotal.toLocaleString()}</span>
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
                    padding: '15px',
                    backgroundColor: '#171715',
                    color: '#EAE6DE',
                    border: 'none',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  Build This Store with MOZRELLA®
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* High-Res Fabric Zoom Viewer */}
      <AnimatePresence>
        {zoomImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 80,
              backgroundColor: 'rgba(23, 23, 21, 0.92)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '20px',
                left: '24px',
                right: '24px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                color: '#EAE6DE',
              }}
            >
              <span style={{ fontSize: '0.78rem', letterSpacing: '0.12em' }}>
                {zoomImage.caption} · DRAG TO PAN
              </span>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={() => setZoomScale((s) => (s === 1 ? 1.85 : 1))}
                  style={{
                    padding: '7px 14px',
                    border: '1px solid rgba(234,230,222,0.35)',
                    background: 'transparent',
                    color: '#EAE6DE',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                  }}
                >
                  {zoomScale === 1 ? 'Zoom 1.85×' : 'Reset 1×'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoomImage(null);
                    setZoomScale(1);
                  }}
                  aria-label="Close zoom viewer"
                  style={{ background: 'transparent', border: 'none', color: '#EAE6DE', cursor: 'pointer' }}
                >
                  <X size={22} />
                </button>
              </div>
            </div>

            <motion.img
              src={zoomImage.src}
              alt={zoomImage.caption}
              drag
              dragConstraints={{ left: -240, right: 240, top: -240, bottom: 240 }}
              animate={{ scale: zoomScale }}
              transition={{ type: 'spring', bounce: 0, duration: 0.35 }}
              style={{
                maxWidth: '88vw',
                maxHeight: '78vh',
                objectFit: 'contain',
                cursor: 'grab',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
