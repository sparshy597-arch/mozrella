import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

type LangCode = 'en' | 'hi' | 'ar' | 'ru' | 'es' | 'fr' | 'de';

interface LocaleCopy {
  label: string;
  oops: string;
  line1: string;
  line2: string;
  sub1: string;
  sub2: string;
  back: string;
  dir?: 'rtl' | 'ltr';
}

const LOCALES: Record<LangCode, LocaleCopy> = {
  en: {
    label: 'EN',
    oops: 'Oops!',
    line1: 'Looks like something',
    line2: 'went wrong :(',
    sub1: "We'll try to fix this as fast as we can,",
    sub2: 'but we only have tiny paws.',
    back: '< Go back',
  },
  hi: {
    label: 'हिन्दी',
    oops: 'उफ़!',
    line1: 'लगता है कुछ',
    line2: 'गड़बड़ हो गई :(',
    sub1: 'हम इसे जल्द से जल्द ठीक करने की कोशिश कर रहे हैं,',
    sub2: 'पर हमारे पास बस छोटे-छोटे पंजे हैं।',
    back: '< वापस जाएं',
  },
  ar: {
    label: 'AR',
    oops: 'أوبس!',
    line1: 'يبدو أن هناك شيئاً',
    line2: 'غير صحيح :(',
    sub1: 'نحاول إصلاح الأمر بأسرع ما يمكن،',
    sub2: 'لكن لدينا مخالب صغيرة فقط.',
    back: '< العودة للخلف',
    dir: 'rtl',
  },
  ru: {
    label: 'RU',
    oops: 'Упс!',
    line1: 'Кажется что-то',
    line2: 'пошло не так :(',
    sub1: 'Будем стараться как можно скорее,',
    sub2: 'но у нас лапки.',
    back: '< Вернуться обратно',
  },
  es: {
    label: 'ES',
    oops: '¡Ups!',
    line1: 'Parece que algo',
    line2: 'salió mal :(',
    sub1: 'Intentaremos solucionarlo lo antes posible,',
    sub2: 'pero solo tenemos patitas.',
    back: '< Volver atrás',
  },
  fr: {
    label: 'FR',
    oops: 'Oups !',
    line1: 'On dirait que quelque chose',
    line2: "s'est mal passé :(",
    sub1: 'Nous allons réparer ça au plus vite,',
    sub2: "mais nous n'avons que des petites pattes.",
    back: '< Retour',
  },
  de: {
    label: 'DE',
    oops: 'Hoppla!',
    line1: 'Da ist wohl etwas',
    line2: 'schiefgelaufen :(',
    sub1: 'Wir versuchen es so schnell wie möglich zu beheben,',
    sub2: 'aber wir haben nur kleine Pfoten.',
    back: '< Zurück',
  },
};

function detectInitialLang(): LangCode {
  if (typeof window === 'undefined') return 'en';
  const path = window.location.pathname.toLowerCase();
  if (path.startsWith('/ae/')) return 'ar';

  const nav = (navigator.language || '').toLowerCase();
  if (nav.startsWith('hi')) return 'hi';
  if (nav.startsWith('ar')) return 'ar';
  if (nav.startsWith('ru')) return 'ru';
  if (nav.startsWith('es')) return 'es';
  if (nav.startsWith('fr')) return 'fr';
  if (nav.startsWith('de')) return 'de';

  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') return 'hi';
  if (tz === 'Asia/Dubai') return 'ar';
  if (tz.startsWith('Europe/Moscow')) return 'ru';
  return 'en';
}

interface NotFoundViewProps {
  onBack: () => void;
}

export function NotFoundView({ onBack }: NotFoundViewProps) {
  const [lang, setLang] = useState<LangCode>(detectInitialLang);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 2200);

    fetch('https://ipapi.co/country_code/', { signal: controller.signal })
      .then((res) => (res.ok ? res.text() : ''))
      .then((code) => {
        const cc = code.trim().toUpperCase();
        if (cc === 'IN') setLang('hi');
        else if (cc === 'AE' || cc === 'SA') setLang('ar');
        else if (cc === 'RU') setLang('ru');
        else if (cc === 'ES' || cc === 'MX') setLang('es');
        else if (cc === 'FR') setLang('fr');
        else if (cc === 'DE') setLang('de');
        else if (cc === 'US' || cc === 'GB') setLang('en');
      })
      .catch(() => {
        // Keep browser/timezone fallback silently
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const copy = LOCALES[lang];

  return (
    <section
      dir={copy.dir || 'ltr'}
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
            {/* Front left & right paws */}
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

        {/* 404 Typography & Localized Message */}
        <div style={{ textAlign: copy.dir === 'rtl' ? 'right' : 'left' }}>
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
            {copy.oops}
            <br />
            {copy.line1}
            <br />
            {copy.line2}
          </p>

          <p
            style={{
              fontSize: '15px',
              lineHeight: 1.55,
              margin: '0 0 22px 0',
              color: '#2B2830',
            }}
          >
            {copy.sub1}
            <br />
            {copy.sub2}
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
            {copy.back}
          </a>
        </div>
      </div>

      {/* Subtle Region / Language Switcher */}
      <div
        style={{
          marginTop: '56px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          justifyContent: 'center',
        }}
      >
        {(Object.keys(LOCALES) as LangCode[]).map((code) => {
          const active = code === lang;
          return (
            <button
              key={code}
              type="button"
              onClick={() => setLang(code)}
              style={{
                padding: '6px 12px',
                borderRadius: '9999px',
                border: active ? '1px solid #0A0A0A' : '1px solid rgba(10,10,10,0.18)',
                backgroundColor: active ? '#0A0A0A' : 'transparent',
                color: active ? '#DDD4E8' : '#2B2830',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {LOCALES[code].label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
