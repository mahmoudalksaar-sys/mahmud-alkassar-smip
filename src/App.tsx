import { useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { ThemeProvider } from './theme/ThemeContext';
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
import { AdminInvitePage } from './components/AdminInvitePage';

function hasSeenIntro(): boolean {
  try {
    return window.sessionStorage.getItem('mahmud-smip-intro-seen') === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [introDone, setIntroDone] = useState<boolean>(() => hasSeenIntro());

  // Dedicated private VIP Google Meet Invitation panel route (/invite)
  const isInviteRoute =
    typeof window !== 'undefined' &&
    (window.location.pathname === '/invite' || window.location.pathname === '/invite/');

  if (isInviteRoute) {
    return <AdminInvitePage />;
  }

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="site-root relative min-h-screen bg-[#03130E] text-[#F6F2E9]">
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
          {/* Elevated Velvet Content Sheet: glides smoothly UP over the receding cinema video,
              and peels smoothly back DOWN when scrolling up so the video emerges cleanly in reverse! */}
          <div
            id="main-content-sheet"
            className="relative z-30 -mt-[100dvh] overflow-hidden rounded-t-[28px] border-t border-[#DFB963]/32 bg-[#03130E] shadow-[0_-32px_96px_rgba(2,12,9,0.96)] sm:rounded-t-[40px]"
          >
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
          </div>
        </main>

        <FloatingWhatsApp />
        <ScrollToTopRing />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
