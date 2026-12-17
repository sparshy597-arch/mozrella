import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import Lenis from 'lenis';
import { IntroOverlay } from './components/IntroOverlay';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IntroductionSection } from './components/IntroductionSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { ServicesSection } from './components/ServicesSection';
import { CaseStudySection } from './components/CaseStudySection';
import { TrustDecisionSection } from './components/TrustDecisionSection';
import { ProcessSection } from './components/ProcessSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { ContactFooter } from './components/ContactFooter';
import { ServiceDetailView } from './components/ServiceDetailView';
import { CaseStudyDetailView } from './components/CaseStudyDetailView';
import { LegalDocKind, LegalPageView } from './components/LegalPageView';
import { SERVICE_DETAILS, CASE_STUDY_DETAILS } from './data/servicesData';

type RouteState =
  | { kind: 'home' }
  | { kind: 'service'; slug: string }
  | { kind: 'work'; slug: string }
  | { kind: 'legal'; doc: LegalDocKind };

function parsePath(): RouteState {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  let pathname = window.location.pathname;
  if (base && pathname.startsWith(base)) {
    pathname = pathname.slice(base.length);
  }
  const clean = pathname.replace(/^\/+|\/+$/g, '');

  if (clean.startsWith('services/')) {
    return { kind: 'service', slug: clean.replace('services/', '') };
  }
  if (clean.startsWith('work/')) {
    return { kind: 'work', slug: clean.replace('work/', '') };
  }
  if (clean === 'privacy-policy' || clean === 'terms' || clean === 'refund-policy') {
    return { kind: 'legal', doc: clean };
  }
  return { kind: 'home' };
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
    } else {
      document.title = 'MOZRELLA® | Web Development & Digital Growth Agency';
    }
  }, [activeService, activeProject, activeLegal]);

  const navigateHome = () => {
    window.history.pushState({}, '', import.meta.env.BASE_URL);
    setRoute({ kind: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openService = (slug: string) => {
    window.history.pushState({}, '', `${import.meta.env.BASE_URL}services/${slug}/`);
    setRoute({ kind: 'service', slug });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const openCaseStudy = (slug: string) => {
    window.history.pushState({}, '', `${import.meta.env.BASE_URL}work/${slug}/`);
    setRoute({ kind: 'work', slug });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const openLegal = (doc: LegalDocKind) => {
    window.history.pushState({}, '', `${import.meta.env.BASE_URL}${doc}/`);
    setRoute({ kind: 'legal', doc });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleStartProject = (contactChip: string) => {
    setPreselectedService(contactChip);
    window.history.pushState({}, '', `${import.meta.env.BASE_URL}#contact`);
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

      <Navbar visible={!showIntro} />

      <main>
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

        <ContactFooter preselectedService={preselectedService} onOpenLegal={openLegal} />
      </main>
    </>
  );
}

export default App;
