import { useState } from 'react';
import { IntroCurtain } from './components/IntroCurtain';
import { BrandCursor } from './components/BrandCursor';
import { Navbar } from './components/Navbar';
import { ScrollytellingStage } from './components/ScrollytellingStage';
import { LuxuryMarquee } from './components/LuxuryMarquee';
import { TransformationProductsSection } from './components/TransformationProductsSection';
import { SmipProgramSection } from './components/SmipProgramSection';
import { StoreShowcaseSection } from './components/StoreShowcaseSection';
import { EarningsSimulatorSection } from './components/EarningsSimulatorSection';
import { RoadmapAboutSection } from './components/RoadmapAboutSection';
import { FaqApplySection } from './components/FaqApplySection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollToTopRing } from './components/ScrollToTopRing';

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#03130E] text-[#F6F2E9]">
      {!introDone && <IntroCurtain onComplete={() => setIntroDone(true)} />}

      <BrandCursor />
      <Navbar />

      <main>
        <ScrollytellingStage />
        <LuxuryMarquee />
        <TransformationProductsSection />
        <SmipProgramSection />
        <StoreShowcaseSection />
        <EarningsSimulatorSection />
        <RoadmapAboutSection />
        <FaqApplySection />
      </main>

      <FloatingWhatsApp />
      <ScrollToTopRing />
    </div>
  );
}
