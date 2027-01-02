import { lazy, Suspense, useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { ThemeProvider } from './theme/ThemeContext';
import { IntroCurtain } from './components/IntroCurtain';
import { BrandCursor } from './components/BrandCursor';
import { Navbar } from './components/Navbar';
import { ScrollytellingStage } from './components/ScrollytellingStage';
import { LuxuryMarquee } from './components/LuxuryMarquee';
import { LuxuryDivider } from './components/LuxuryDivider';
import { CreatorFitSection } from './components/CreatorFitSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollToTopRing } from './components/ScrollToTopRing';
import { FloatingChapterRail } from './components/FloatingChapterRail';
import { MobileBottomDock } from './components/MobileBottomDock';

// Code-split below-the-fold sections & modals for faster First Contentful Paint
const TransformationProductsSection = lazy(() =>
  import('./components/TransformationProductsSection').then((m) => ({
    default: m.TransformationProductsSection,
  })),
);
const SmipProgramSection = lazy(() =>
  import('./components/SmipProgramSection').then((m) => ({
    default: m.SmipProgramSection,
  })),
);
const StoreShowcaseSection = lazy(() =>
  import('./components/StoreShowcaseSection').then((m) => ({
    default: m.StoreShowcaseSection,
  })),
);
const EarningsSimulatorSection = lazy(() =>
  import('./components/EarningsSimulatorSection').then((m) => ({
    default: m.EarningsSimulatorSection,
  })),
);
const RoadmapAboutSection = lazy(() =>
  import('./components/RoadmapAboutSection').then((m) => ({
    default: m.RoadmapAboutSection,
  })),
);
const FaqApplySection = lazy(() =>
  import('./components/FaqApplySection').then((m) => ({
    default: m.FaqApplySection,
  })),
);
const ExecutiveBriefModal = lazy(() =>
  import('./components/ExecutiveBriefModal').then((m) => ({
    default: m.ExecutiveBriefModal,
  })),
);
const AdminInvitePage = lazy(() =>
  import('./components/AdminInvitePage').then((m) => ({
    default: m.AdminInvitePage,
  })),
);
const VipMeetPage = lazy(() =>
  import('./components/VipMeetPage').then((m) => ({
    default: m.VipMeetPage,
  })),
);

function SectionPlaceholder() {
  return <div className="min-h-[320px] w-full" aria-hidden="true" />;
}

function hasSeenIntro(): boolean {
  try {
    return window.sessionStorage.getItem('mahmud-smip-intro-seen') === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [introDone, setIntroDone] = useState<boolean>(() => hasSeenIntro());
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefRequested, setBriefRequested] = useState(false);

  const openBrief = () => {
    setBriefRequested(true);
    setBriefOpen(true);
  };

  // Dedicated private VIP Google Meet Invitation panel route (/invite)
  const isInviteRoute =
    typeof window !== 'undefined' &&
    (window.location.pathname === '/invite' || window.location.pathname === '/invite/');

  if (isInviteRoute) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#03130E]" />}>
        <AdminInvitePage />
      </Suspense>
    );
  }

  // Dedicated private ad & celebrity video + Google Meet booking funnel (/vip)
  const isVipRoute =
    typeof window !== 'undefined' &&
    (window.location.pathname === '/vip' || window.location.pathname === '/vip/');

  if (isVipRoute) {
    return (
      <ThemeProvider>
        <LanguageProvider>
          <Suspense fallback={<div className="min-h-screen bg-[#03130E]" />}>
            <VipMeetPage />
          </Suspense>
        </LanguageProvider>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="site-root relative min-h-screen bg-[#03130E] text-[#F6F2E9]">
          {!introDone && <IntroCurtain onComplete={() => setIntroDone(true)} />}

          <BrandCursor />
          <Navbar />
          <FloatingChapterRail onOpenBrief={openBrief} />

          <main className="main-site-flow">
            <ScrollytellingStage ready={introDone} />
            {/* Elevated Velvet Content Sheet: glides smoothly UP over the receding cinema video,
                and peels smoothly back DOWN when scrolling up so the video emerges cleanly in reverse! */}
            <div
              id="main-content-sheet"
              className="relative z-30 -mt-[100dvh] overflow-x-clip rounded-t-[28px] border-t border-[#DFB963]/32 bg-[#03130E] shadow-[0_-32px_96px_rgba(2,12,9,0.96)] sm:rounded-t-[40px]"
            >
              <LuxuryMarquee />
              <CreatorFitSection onOpenBrief={openBrief} />
              <LuxuryDivider />
              <Suspense fallback={<SectionPlaceholder />}>
                <div className="cv-section">
                  <TransformationProductsSection />
                </div>
                <LuxuryDivider />
                <div className="cv-section">
                  <SmipProgramSection />
                </div>
                <LuxuryDivider />
                <div className="cv-section">
                  <StoreShowcaseSection />
                </div>
                <LuxuryDivider />
                <div className="cv-section">
                  <EarningsSimulatorSection />
                </div>
                <LuxuryDivider />
                <div className="cv-section">
                  <RoadmapAboutSection />
                </div>
                <LuxuryDivider />
                <div className="cv-section">
                  <FaqApplySection onOpenBrief={openBrief} />
                </div>
              </Suspense>
            </div>
          </main>

          <FloatingWhatsApp />
          <ScrollToTopRing />
          <MobileBottomDock />
          {briefRequested && (
            <Suspense fallback={null}>
              <ExecutiveBriefModal open={briefOpen} onClose={() => setBriefOpen(false)} />
            </Suspense>
          )}
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
