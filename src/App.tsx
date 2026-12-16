import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { IntroOverlay } from './components/IntroOverlay';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IntroductionSection } from './components/IntroductionSection';
import { ServicesSection } from './components/ServicesSection';
import { CaseStudySection } from './components/CaseStudySection';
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
        <ServicesSection />
        <CaseStudySection />
        <PricingSection />
        <FaqSection />
        <ContactFooter />
      </main>
    </>
  );
}

export default App;
