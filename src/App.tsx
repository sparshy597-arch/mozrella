import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { IntroOverlay } from './components/IntroOverlay';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IntroductionSection } from './components/IntroductionSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { ServicesSection } from './components/ServicesSection';
import { CaseStudySection } from './components/CaseStudySection';
import { ProcessSection } from './components/ProcessSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {showIntro && (
          <IntroOverlay onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      <Navbar visible={!showIntro} />

      <main>
        <Hero ready={!showIntro} />
        <IntroductionSection />
        <SelectedWorkSection />
        <ServicesSection />
        <CaseStudySection />
        <ProcessSection />
        <PricingSection />
        <FaqSection />
        <ContactFooter />
      </main>
    </>
  );
}

export default App;
