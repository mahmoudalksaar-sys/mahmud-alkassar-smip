import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarClock, MessageCircle, ArrowUp } from 'lucide-react';
import { buildWhatsAppUrl } from '../config';
import { useLanguage } from '../i18n/LanguageContext';
import { triggerHaptic } from '../utils/haptics';

/**
 * Smart Unified Mobile Glass Dock (visible only on phones < md, below Hero, and automatically
 * hides itself when the user reaches #apply-gateway so it NEVER overlaps form fields or the Submit CTA).
 */
export function MobileBottomDock() {
  const { t } = useLanguage();
  const [pastHero, setPastHero] = useState(false);
  const [inGateway, setInGateway] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const sheet = document.getElementById('main-content-sheet');
      if (sheet) {
        setPastHero(sheet.getBoundingClientRect().top <= window.innerHeight * 0.45);
      } else {
        setPastHero(window.scrollY > window.innerHeight * 3);
      }

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setProgress(pct);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const gatewayEl = document.getElementById('apply-gateway');
    if (!gatewayEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setInGateway(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.08 },
    );

    observer.observe(gatewayEl);
    return () => observer.disconnect();
  }, []);

  const showDock = pastHero && !inGateway;
  const whatsappUrl = buildWhatsAppUrl(t.floating.whatsappDefaultMsg);
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  const handleBookClick = () => {
    triggerHaptic(10);
    const el = document.getElementById('apply-gateway');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <AnimatePresence>
      {showDock && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
          className="no-print pointer-events-none fixed inset-x-3 bottom-3 z-50 flex justify-center md:hidden"
        >
          <div className="mobile-glass-dock pointer-events-auto flex w-full max-w-[390px] items-center gap-2 rounded-full p-1.5 shadow-[0_16px_42px_rgba(0,0,0,0.48)]">
            {/* Primary Gold CTA: Jump to Google Meet Booking */}
            <button
              type="button"
              onClick={handleBookClick}
              className="gold-shimmer-sweep flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#DFB963] via-[#F4DC96] to-[#C89B3C] px-4 py-2.5 font-ui text-xs font-extrabold text-[#03130E] shadow-[0_6px_18px_rgba(223,185,99,0.28)] cursor-pointer"
            >
              <CalendarClock className="h-4 w-4 shrink-0" />
              <span className="truncate">{t.floating.mobileBookBtn}</span>
            </button>

            {/* Direct WhatsApp Emerald Pill */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.floating.whatsappAria}
              onClick={() => triggerHaptic(10)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#28D49E]/45 bg-gradient-to-br from-[#0E7C5B] to-[#084D38] text-[#F4DC96] shadow-[0_4px_14px_rgba(14,124,91,0.4)]"
            >
              <MessageCircle className="h-4 w-4" />
            </a>

            {/* Compact Circular Scroll-to-Top Ring */}
            <button
              type="button"
              aria-label={t.floating.scrollTopAria}
              onClick={() => {
                triggerHaptic(8);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mobile-dock-top-btn relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full cursor-pointer"
            >
              <svg className="absolute inset-0 -rotate-90" viewBox="0 0 40 40">
                <circle
                  cx="20"
                  cy="20"
                  r={radius}
                  fill="none"
                  stroke="rgba(223, 185, 99, 0.22)"
                  strokeWidth="2.2"
                />
                <circle
                  cx="20"
                  cy="20"
                  r={radius}
                  fill="none"
                  stroke="url(#mobileDockRingGold)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                />
                <defs>
                  <linearGradient id="mobileDockRingGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1BC48E" />
                    <stop offset="100%" stopColor="#F4DC96" />
                  </linearGradient>
                </defs>
              </svg>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
