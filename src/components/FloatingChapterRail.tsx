import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { triggerHaptic } from '../utils/haptics';

interface FloatingChapterRailProps {
  onOpenBrief: () => void;
}

/**
 * Luxury Apple/Rolex-style vertical chapter indicator docked discreetly in the desktop margin (xl+).
 * Uses IntersectionObserver for zero-jank active chapter tracking and appears only below the hero stage.
 */
export function FloatingChapterRail({ onOpenBrief }: FloatingChapterRailProps) {
  const { t, isRtl } = useLanguage();
  const chapters = t.floating.chapters;
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState(chapters[0]?.id ?? 'transformation');

  useEffect(() => {
    let rafId: number | null = null;

    const updateState = () => {
      rafId = null;
      const sheet = document.getElementById('main-content-sheet');
      if (sheet) {
        setVisible(sheet.getBoundingClientRect().top <= window.innerHeight * 0.45);
      } else {
        setVisible(window.scrollY > window.innerHeight * 3);
      }

      // Dynamically query live chapter elements (works seamlessly with React.lazy!)
      const anchorY = window.innerHeight * 0.32;
      let currentId = chapters[0]?.id ?? 'transformation';
      for (const ch of chapters) {
        const el = document.getElementById(ch.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          currentId = ch.id;
        }
      }
      // If user is near the very bottom of the page, highlight the last chapter
      if (
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40 &&
        chapters.length > 0
      ) {
        currentId = chapters[chapters.length - 1].id;
      }

      setActiveId((prev) => (prev === currentId ? prev : currentId));
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateState);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateState();
    // Re-sync once lazy sections finish hydrating
    const syncTimer = window.setTimeout(updateState, 600);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.clearTimeout(syncTimer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [chapters]);

  const jumpTo = (id: string) => {
    triggerHaptic(8);
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 82;
      const top = Math.max(0, window.scrollY + el.getBoundingClientRect().top - navOffset);
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label={t.floating.chaptersAria}
          initial={{ opacity: 0, x: isRtl ? -18 : 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: isRtl ? -18 : 18 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={`no-print fixed top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 xl:flex ${
            isRtl ? 'left-3.5' : 'right-3.5'
          }`}
        >
          <div className="chapter-rail-shell flex flex-col items-center gap-2.5 rounded-full px-2 py-3.5 shadow-[0_14px_34px_rgba(0,0,0,0.34)]">
            {chapters.map((chapter) => {
              const isActive = activeId === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => jumpTo(chapter.id)}
                  aria-label={`${chapter.num} ${chapter.label}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="group relative flex h-5 w-5 items-center justify-center cursor-pointer"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
                        ? 'h-5 w-1.5 bg-gradient-to-b from-[#F4DC96] via-[#DFB963] to-[#28D49E] shadow-[0_0_12px_rgba(223,185,99,0.7)]'
                        : 'h-1.5 w-1.5 bg-[#A4BCB2]/45 group-hover:scale-125 group-hover:bg-[#F4DC96]'
                    }`}
                  />

                  {/* Luxury Hover Tooltip Pill */}
                  <span
                    className={`chapter-rail-tooltip pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-3 py-1 font-ui text-[11px] font-bold opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 ${
                      isRtl ? 'left-7 -translate-x-1 group-hover:translate-x-0' : 'right-7 translate-x-1 group-hover:translate-x-0'
                    }`}
                  >
                    <span className="text-[#DFB963]" dir="ltr">
                      {chapter.num}
                    </span>{' '}
                    • {chapter.label}
                  </span>
                </button>
              );
            })}

            <span aria-hidden="true" className="my-0.5 h-[1px] w-3.5 bg-[#DFB963]/28" />

            {/* Quick 30-Second Executive Brief Trigger */}
            <button
              type="button"
              onClick={() => {
                triggerHaptic(10);
                onOpenBrief();
              }}
              aria-label={t.floating.briefTriggerBtn}
              className="group relative flex h-7 w-7 items-center justify-center rounded-full border border-[#DFB963]/35 bg-[#DFB963]/14 text-[#F4DC96] transition-all hover:scale-105 hover:border-[#F4DC96] hover:bg-[#DFB963]/26 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              <span
                className={`chapter-rail-tooltip pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-3 py-1 font-ui text-[11px] font-bold opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 ${
                  isRtl ? 'left-9 -translate-x-1 group-hover:translate-x-0' : 'right-9 translate-x-1 group-hover:translate-x-0'
                }`}
              >
                {t.floating.briefTriggerBtn}
              </span>
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
