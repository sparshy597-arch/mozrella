import { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { IntroOverlay } from './components/IntroOverlay';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IntroductionSection } from './components/IntroductionSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { LiveDemosSection } from './components/LiveDemosSection';
import { ServicesSection } from './components/ServicesSection';
import { CaseStudySection } from './components/CaseStudySection';
import { TrustDecisionSection } from './components/TrustDecisionSection';
import { ProcessSection } from './components/ProcessSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { ContactFooter } from './components/ContactFooter';
import { ServiceDetailView } from './components/ServiceDetailView';
import { CaseStudyDetailView } from './components/CaseStudyDetailView';
import { AtelierNorDemo } from './components/demos/AtelierNorDemo';
import { SundayTheoryDemo } from './components/demos/SundayTheoryDemo';
import { MaisonEtoileDemo } from './components/demos/MaisonEtoileDemo';
import { CasaVerdeDemo } from './components/demos/CasaVerdeDemo';
import { SERVICE_DETAILS, CASE_STUDY_DETAILS } from './data/servicesData';

type RouteState =
  | { kind: 'home' }
  | { kind: 'service'; slug: string }
  | { kind: 'work'; slug: string }
  | { kind: 'demo'; slug: string };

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
  if (clean.startsWith('demos/')) {
    return { kind: 'demo', slug: clean.replace('demos/', '') };
  }
  return { kind: 'home' };
}

export function App() {
  const [route, setRoute] = useState<RouteState>(parsePath);
  const [showIntro, setShowIntro] = useState(() => parsePath().kind === 'home');
  const [preselectedService, setPreselectedService] = useState<string | null>(null);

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
  const activeDemo = route.kind === 'demo' ? route.slug : undefined;

  useEffect(() => {
    if (activeService) {
      document.title = activeService.seoTitle;
    } else if (activeProject) {
      document.title = `${activeProject.name} Case Study | MOZRELLA®`;
    } else if (activeDemo === 'atelier-nor') {
      document.title = 'ATELIER NØR — Fashion Demo | MOZRELLA®';
    } else if (activeDemo === 'sunday-theory') {
      document.title = 'Sunday Theory — Specialty Café Demo | MOZRELLA®';
    } else if (activeDemo === 'maison-etoile') {
      document.title = 'MAISON ÉTOILE — Fine Dining Demo | MOZRELLA®';
    } else if (activeDemo === 'casa-verde') {
      document.title = 'Casa Verde Estates — Real Estate Demo | MOZRELLA®';
    } else {
      document.title = 'MOZRELLA® | Web Development & Digital Growth Agency';
    }
  }, [activeService, activeProject, activeDemo]);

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

  const openDemo = (slug: string) => {
    window.history.pushState({}, '', `${import.meta.env.BASE_URL}demos/${slug}/`);
    setRoute({ kind: 'demo', slug });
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

  if (activeDemo === 'atelier-nor') {
    return <AtelierNorDemo onBack={navigateHome} onBuildSimilar={handleStartProject} />;
  }
  if (activeDemo === 'sunday-theory') {
    return <SundayTheoryDemo onBack={navigateHome} onBuildSimilar={handleStartProject} />;
  }
  if (activeDemo === 'maison-etoile') {
    return <MaisonEtoileDemo onBack={navigateHome} onBuildSimilar={handleStartProject} />;
  }
  if (activeDemo === 'casa-verde') {
    return <CasaVerdeDemo onBack={navigateHome} onBuildSimilar={handleStartProject} />;
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {showIntro && <IntroOverlay onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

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
        ) : (
          <>
            <Hero ready={!showIntro} />
            <IntroductionSection />
            <SelectedWorkSection onOpenCaseStudy={openCaseStudy} />
            <LiveDemosSection onOpenDemo={openDemo} onBuildSimilar={handleStartProject} />
            <ServicesSection onOpenService={openService} />
            <CaseStudySection />
            <TrustDecisionSection />
            <ProcessSection />
            <PricingSection />
            <FaqSection />
          </>
        )}

        <ContactFooter preselectedService={preselectedService} />
      </main>
    </>
  );
}

export default App;
