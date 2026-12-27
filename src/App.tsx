import { useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { IntroCurtain } from './components/IntroCurtain';
import { BrandCursor } from './components/BrandCursor';
import { Navbar } from './components/Navbar';
import { ScrollytellingStage } from './components/ScrollytellingStage';
import { LuxuryMarquee } from './components/LuxuryMarquee';
import { LuxuryDivider } from './components/LuxuryDivider';
import { CreatorFitSection } from './components/CreatorFitSection';
import { TransformationProductsSection } from './components/TransformationProductsSection';
import { SmipProgramSection } from './components/SmipProgramSection';
import { StoreShowcaseSection } from './components/StoreShowcaseSection';
import { EarningsSimulatorSection } from './components/EarningsSimulatorSection';
import { RoadmapAboutSection } from './components/RoadmapAboutSection';
import { FaqApplySection } from './components/FaqApplySection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollToTopRing } from './components/ScrollToTopRing';

function hasSeenIntro(): boolean {
  try {
    return window.sessionStorage.getItem('mahmud-smip-intro-seen') === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [introDone, setIntroDone] = useState<boolean>(() => hasSeenIntro());

  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-[#03130E] text-[#F6F2E9]">
        {/* Quiet Luxury #1: Ultra-subtle tactile Velvet Film Grain Overlay */}
        <div
          aria-hidden="true"
          className="velvet-film-grain pointer-events-none fixed inset-0 z-[70] opacity-[0.028] mix-blend-overlay"
        />

        {!introDone && <IntroCurtain onComplete={() => setIntroDone(true)} />}

        <BrandCursor />
        <Navbar />

        <main>
          <ScrollytellingStage />
          <LuxuryMarquee />
          <CreatorFitSection />
          <LuxuryDivider />
          <TransformationProductsSection />
          <LuxuryDivider />
          <SmipProgramSection />
          <LuxuryDivider />
          <StoreShowcaseSection />
          <LuxuryDivider />
          <EarningsSimulatorSection />
          <LuxuryDivider />
          <RoadmapAboutSection />
          <LuxuryDivider />
          <FaqApplySection />
        </main>

        <FloatingWhatsApp />
        <ScrollToTopRing />
      </div>
    </LanguageProvider>
  );
}
