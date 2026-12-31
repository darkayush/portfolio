import React, { useCallback, useEffect, useState } from 'react';
import type Lenis from 'lenis';
import { LenisProvider } from './components/LenisProvider';
import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { SkyStory } from './sections/SkyStory';
import { Projects } from './sections/Projects';
import { DesignSection } from './sections/DesignSection';
import { Work } from './sections/Work';
import { Capabilities } from './sections/Capabilities';
import { Milestones } from './sections/Milestones';
import { Contact } from './sections/Contact';
import { CaseStudyPage } from './sections/CaseStudyPage';
import { NexVaultCaseStudyPage } from './sections/NexVaultCaseStudyPage';
import { Loader } from './components/Loader';
import { getCaseStudyById } from './data/designData';
import { scrollToId } from './sections/scroll';

const parseCaseStudyHash = (): string | null => {
  const match = window.location.hash.match(/^#\/design\/([^/?#]+)/);
  return match ? match[1] : null;
};

const scrollTopImmediate = () => {
  const lenis = (window as unknown as { lenis?: Lenis }).lenis;
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo({ top: 0, behavior: 'auto' });
};

const App: React.FC = () => {
  const [caseStudyId, setCaseStudyId] = useState<string | null>(() => parseCaseStudyHash());
  const isNexVault = caseStudyId === 'nexvault';
  const activeStudy = caseStudyId && !isNexVault ? getCaseStudyById(caseStudyId) : undefined;
  const showingCaseStudy = isNexVault || Boolean(activeStudy);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseCaseStudyHash();
      setCaseStudyId(next);
      if (next) scrollTopImmediate();
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openCaseStudy = useCallback((id: string) => {
    window.location.hash = `#/design/${id}`;
    setCaseStudyId(id);
    requestAnimationFrame(scrollTopImmediate);
  }, []);

  const exitToSection = useCallback((sectionId: string) => {
    if (window.location.hash.startsWith('#/design/')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setCaseStudyId(null);
    // Wait for main sections to mount before scrolling to the target section
    window.setTimeout(() => scrollToId(sectionId), 60);
  }, []);

  return (
    <LenisProvider>
      <Loader />
      <Navbar
        isCaseStudy={showingCaseStudy}
        onNavigate={showingCaseStudy ? exitToSection : scrollToId}
      />
      <main className="w-full overflow-x-clip bg-white text-ink">
        {isNexVault ? (
          <NexVaultCaseStudyPage
            onBack={() => exitToSection('design')}
            onOpenCaseStudy={openCaseStudy}
          />
        ) : activeStudy ? (
          <CaseStudyPage
            study={activeStudy}
            onBack={() => exitToSection('design')}
            onOpenCaseStudy={openCaseStudy}
          />
        ) : (
          <>
            <Hero />
            <About />
            {/* Scroll-driven dusk -> night -> dawn scene */}
            <SkyStory />
            <Projects />
            <DesignSection onOpenCaseStudy={openCaseStudy} />
            <Work />
            <Capabilities />
            <Milestones />
            <Contact />
          </>
        )}
      </main>
    </LenisProvider>
  );
};

export default App;
