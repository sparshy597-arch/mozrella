import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import Lenis from 'lenis';
import { IntroOverlay } from './components/IntroOverlay';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SERVICE_DETAILS, CASE_STUDY_DETAILS } from './data/servicesData';
import { GEO_PAGES } from './data/geoData';
import type { LegalDocKind } from './components/LegalPageView';

const IntroductionSection = lazy(() =>
  import('./components/IntroductionSection').then((m) => ({ default: m.IntroductionSection }))
);
const SelectedWorkSection = lazy(() =>
  import('./components/SelectedWorkSection').then((m) => ({ default: m.SelectedWorkSection }))
);
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const CaseStudySection = lazy(() =>
  import('./components/CaseStudySection').then((m) => ({ default: m.CaseStudySection }))
);
const TrustDecisionSection = lazy(() =>
  import('./components/TrustDecisionSection').then((m) => ({ default: m.TrustDecisionSection }))
);
const ProcessSection = lazy(() =>
  import('./components/ProcessSection').then((m) => ({ default: m.ProcessSection }))
);
const PricingSection = lazy(() =>
  import('./components/PricingSection').then((m) => ({ default: m.PricingSection }))
);
const FaqSection = lazy(() =>
  import('./components/FaqSection').then((m) => ({ default: m.FaqSection }))
);
const ContactFooter = lazy(() =>
  import('./components/ContactFooter').then((m) => ({ default: m.ContactFooter }))
);
const ServiceDetailView = lazy(() =>
  import('./components/ServiceDetailView').then((m) => ({ default: m.ServiceDetailView }))
);
const CaseStudyDetailView = lazy(() =>
  import('./components/CaseStudyDetailView').then((m) => ({ default: m.CaseStudyDetailView }))
);
const LegalPageView = lazy(() =>
  import('./components/LegalPageView').then((m) => ({ default: m.LegalPageView }))
);
const GeoLandingView = lazy(() =>
  import('./components/GeoLandingView').then((m) => ({ default: m.GeoLandingView }))
);
const NotFoundView = lazy(() =>
  import('./components/NotFoundView').then((m) => ({ default: m.NotFoundView }))
);

type RouteState =
  | { kind: 'home' }
  | { kind: 'service'; slug: string }
  | { kind: 'work'; slug: string }
  | { kind: 'legal'; doc: LegalDocKind }
  | { kind: 'geo'; path: string }
  | { kind: 'not-found' };

function parsePath(): RouteState {
  if (typeof window !== 'undefined' && window.location.protocol === 'file:') {
    return { kind: 'home' };
  }
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  let pathname = window.location.pathname;
  if (base && pathname.startsWith(base)) {
    pathname = pathname.slice(base.length);
  }
  const clean = pathname.replace(/^\/+|\/+$/g, '');

  if (clean === '' || clean === 'index.html') {
    return { kind: 'home' };
  }
  if (clean.startsWith('services/')) {
    const slug = clean.replace('services/', '');
    return SERVICE_DETAILS.some((s) => s.slug === slug)
      ? { kind: 'service', slug }
      : { kind: 'not-found' };
  }
  if (clean.startsWith('work/')) {
    const slug = clean.replace('work/', '');
    return CASE_STUDY_DETAILS.some((p) => p.slug === slug)
      ? { kind: 'work', slug }
      : { kind: 'not-found' };
  }
  if (clean === 'privacy-policy' || clean === 'terms' || clean === 'refund-policy') {
    return { kind: 'legal', doc: clean };
  }
  if (GEO_PAGES.some((g) => g.path === clean)) {
    return { kind: 'geo', path: clean };
  }
  return { kind: 'not-found' };
}

export function App() {
  const [route, setRoute] = useState<RouteState>(parsePath);
  const [showIntro, setShowIntro] = useState(() => parsePath().kind === 'home');
  const [preselectedService, setPreselectedService] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    if (showIntro) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [showIntro]);

  useEffect(() => {
    if (showIntro || prefersReducedMotion) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Intercept same-page hash links so Lenis glides smoothly to every section
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const el = document.querySelector(hash);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -64, duration: 1.25 });
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [showIntro, prefersReducedMotion]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePath());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const activeService =
    route.kind === 'service' ? SERVICE_DETAILS.find((s) => s.slug === route.slug) : undefined;
  const activeProject =
    route.kind === 'work' ? CASE_STUDY_DETAILS.find((p) => p.slug === route.slug) : undefined;
  const activeLegal = route.kind === 'legal' ? route.doc : undefined;
  const activeGeo = route.kind === 'geo' ? GEO_PAGES.find((g) => g.path === route.path) : undefined;

  useEffect(() => {
    if (activeService) {
      document.title = activeService.seoTitle;
    } else if (activeProject) {
      document.title = `${activeProject.name} Case Study | MOZRELLA®`;
    } else if (activeLegal === 'privacy-policy') {
      document.title = 'Privacy Policy | MOZRELLA®';
    } else if (activeLegal === 'terms') {
      document.title = 'Terms of Service | MOZRELLA®';
    } else if (activeLegal === 'refund-policy') {
      document.title = 'Refund & Cancellation Policy | MOZRELLA®';
    } else if (activeGeo) {
      document.title = activeGeo.seoTitle;
    } else if (route.kind === 'not-found') {
      document.title = '404 — Page Not Found | MOZRELLA®';
    } else {
      document.title = 'MOZRELLA® | Web Development & Digital Growth Agency';
    }
  }, [activeService, activeProject, activeLegal, activeGeo, route.kind]);

  const safePushState = (url: string) => {
    if (window.location.protocol !== 'file:') {
      window.history.pushState({}, '', url);
    }
  };

  const navigateHome = () => {
    safePushState(import.meta.env.BASE_URL);
    setRoute({ kind: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openService = (slug: string) => {
    safePushState(`${import.meta.env.BASE_URL}services/${slug}/`);
    setRoute({ kind: 'service', slug });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const openCaseStudy = (slug: string) => {
    safePushState(`${import.meta.env.BASE_URL}work/${slug}/`);
    setRoute({ kind: 'work', slug });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const openLegal = (doc: LegalDocKind) => {
    safePushState(`${import.meta.env.BASE_URL}${doc}/`);
    setRoute({ kind: 'legal', doc });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const openGeo = (path: string) => {
    safePushState(`${import.meta.env.BASE_URL}${path}/`);
    setRoute({ kind: 'geo', path });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleStartProject = (contactChip: string) => {
    setPreselectedService(contactChip);
    safePushState(`${import.meta.env.BASE_URL}#contact`);
    setRoute({ kind: 'home' });
    window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {showIntro && <IntroOverlay onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

      {/* Fixed Top Scroll Progress Hairline (hidden during opening video) */}
      {!showIntro && (
        <motion.div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            height: '2px',
            zIndex: 55,
            transformOrigin: 'left',
            scaleX,
            background:
              'linear-gradient(90deg, var(--prism-amber), var(--ink-dark) 50%, var(--prism-cobalt))',
            pointerEvents: 'none',
          }}
        />
      )}

      {route.kind !== 'not-found' && <Navbar visible={!showIntro} />}

      <main>
        <Suspense fallback={null}>
          {activeService ? (
            <ServiceDetailView
              service={activeService}
              onBack={navigateHome}
              onOpenCaseStudy={openCaseStudy}
              onStartProject={handleStartProject}
            />
          ) : activeProject ? (
            <CaseStudyDetailView
              project={activeProject}
              onBack={navigateHome}
              onDiscussSimilar={handleStartProject}
            />
          ) : activeLegal ? (
            <LegalPageView kind={activeLegal} onBack={navigateHome} />
          ) : activeGeo ? (
            <GeoLandingView
              page={activeGeo}
              onBack={navigateHome}
              onOpenService={openService}
              onOpenGeo={openGeo}
              onStartProject={handleStartProject}
            />
          ) : route.kind === 'not-found' ? (
            <NotFoundView onBack={navigateHome} onStartProject={handleStartProject} />
          ) : (
            <>
              <Hero ready={!showIntro} />
              {!showIntro && (
                <>
                  <IntroductionSection />
                  <SelectedWorkSection onOpenCaseStudy={openCaseStudy} />
                  <ServicesSection onOpenService={openService} />
                  <CaseStudySection />
                  <TrustDecisionSection />
                  <ProcessSection />
                  <PricingSection />
                  <FaqSection />
                </>
              )}
            </>
          )}

          {route.kind !== 'not-found' && (
            <ContactFooter
              preselectedService={preselectedService}
              onOpenLegal={openLegal}
              onOpenGeo={openGeo}
            />
          )}
        </Suspense>
      </main>
    </>
  );
}

export default App;
