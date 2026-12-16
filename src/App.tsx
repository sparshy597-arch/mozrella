import { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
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
import { SERVICE_DETAILS, CASE_STUDY_DETAILS } from './data/servicesData';

type RouteState =
  | { kind: 'home' }
  | { kind: 'service'; slug: string }
  | { kind: 'work'; slug: string };

function parseHash(): RouteState {
  const hash = window.location.hash;
  if (hash.startsWith('#/services/')) {
    return { kind: 'service', slug: hash.replace('#/services/', '') };
  }
  if (hash.startsWith('#/work/')) {
    return { kind: 'work', slug: hash.replace('#/work/', '') };
  }
  return { kind: 'home' };
}

export function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [route, setRoute] = useState<RouteState>(parseHash);
  const [preselectedService, setPreselectedService] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const activeService =
    route.kind === 'service' ? SERVICE_DETAILS.find((s) => s.slug === route.slug) : undefined;
  const activeProject =
    route.kind === 'work' ? CASE_STUDY_DETAILS.find((p) => p.slug === route.slug) : undefined;

  useEffect(() => {
    if (activeService) {
      document.title = activeService.seoTitle;
    } else if (activeProject) {
      document.title = `${activeProject.name} Case Study | MOZRELLA®`;
    } else {
      document.title = 'MOZRELLA® | Web Development & Digital Growth Agency';
    }
  }, [activeService, activeProject]);

  const navigateHome = () => {
    window.location.hash = '#top';
    setRoute({ kind: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openService = (slug: string) => {
    window.location.hash = `#/services/${slug}`;
    setRoute({ kind: 'service', slug });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const openCaseStudy = (slug: string) => {
    window.location.hash = `#/work/${slug}`;
    setRoute({ kind: 'work', slug });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleStartProject = (contactChip: string) => {
    setPreselectedService(contactChip);
    window.location.hash = '#contact';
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
