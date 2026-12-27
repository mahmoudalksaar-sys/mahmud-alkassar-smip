import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Type } from 'lucide-react';
import { BRAND_CONFIG } from '../config';
import { triggerHaptic } from '../utils/haptics';

const NAV_LINKS = [
  { href: '#transformation', label: 'التحول والمنتجات' },
  { href: '#smip-program', label: 'المبادرة' },
  { href: '#store-showcase', label: 'المتجر' },
  { href: '#earnings', label: 'الأرباح' },
  { href: '#roadmap', label: 'الخارطة و DXN' },
  { href: '#faq', label: 'الأسئلة الشائعة' },
];

type FontPresetId = 'tech' | 'editorial' | 'royal';

const FONT_PRESETS: { id: FontPresetId; label: string }[] = [
  { id: 'tech', label: 'خط تقني فاخر' },
  { id: 'editorial', label: 'خط تحريري راقٍ' },
  { id: 'royal', label: 'خط كوفي ملكي' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [fontIdx, setFontIdx] = useState(0);

  // Smooth golden reading progress hairline under the top bar
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Restore saved font preset if any
    try {
      const saved = window.localStorage.getItem('mahmud-font-preset') as FontPresetId | null;
      const foundIdx = FONT_PRESETS.findIndex((p) => p.id === saved);
      if (foundIdx >= 0) {
        setFontIdx(foundIdx);
        document.documentElement.setAttribute('data-font-preset', FONT_PRESETS[foundIdx].id);
      } else {
        document.documentElement.setAttribute('data-font-preset', 'tech');
      }
    } catch {
      document.documentElement.setAttribute('data-font-preset', 'tech');
    }

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cycleFont = () => {
    const nextIdx = (fontIdx + 1) % FONT_PRESETS.length;
    setFontIdx(nextIdx);
    const nextPreset = FONT_PRESETS[nextIdx];
    document.documentElement.setAttribute('data-font-preset', nextPreset.id);
    try {
      window.localStorage.setItem('mahmud-font-preset', nextPreset.id);
    } catch {
      // Ignore storage restrictions
    }
    triggerHaptic(10);
  };

  const currentPreset = FONT_PRESETS[fontIdx];

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <nav
        aria-label="التنقل الرئيسي"
        className={`relative mx-auto flex max-w-6xl items-center justify-between gap-2 overflow-hidden rounded-2xl px-3.5 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'glass-emerald-strong shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
            : 'border border-[#DFB963]/14 bg-[#03130E]/55 backdrop-blur-md'
        }`}
      >
        {/* Brand Identity — Completely Unobstructed (NO "انضم الآن" button in navbar) */}
        <a href="#hero-scrollytelling" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-[#DFB963]/55 bg-[#051F17] shadow-[0_0_20px_rgba(223,185,99,0.2)] sm:h-11 sm:w-11">
            <img
              src={BRAND_CONFIG.logoPath}
              alt={BRAND_CONFIG.ownerNameAr}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0 text-right">
            <p className="truncate font-display text-sm font-bold leading-tight text-[#F6F2E9] sm:text-lg">
              {BRAND_CONFIG.ownerNameAr}
            </p>
            <p className="truncate font-ui text-[10px] font-medium text-[#DFB963] sm:text-[11px]">
              {BRAND_CONFIG.ownerNameEn} • DXN SMIP
            </p>
          </div>
        </a>

        {/* Clean Editorial Navigation Links (Desktop Only) */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-xl px-3 py-1.5 font-ui text-xs font-medium text-[#A4BCB2] transition-colors hover:bg-[#1BC48E]/10 hover:text-[#F6F2E9]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Discreet Live Luxury Font Switcher (Cycles through all 3 curated web font styles) */}
        <button
          type="button"
          onClick={cycleFont}
          title="تبديل نمط الخط العربي الفاخر"
          aria-label={`تغيير الخط — الحالي: ${currentPreset.label}`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#DFB963]/28 bg-[#062018]/80 px-2.5 py-1.5 font-ui text-[10px] font-semibold text-[#F4DC96] transition-colors hover:border-[#DFB963]/65 hover:bg-[#0A3024] cursor-pointer sm:px-3 sm:text-[11px]"
        >
          <Type className="h-3.5 w-3.5 text-[#28D49E]" />
          <span>{currentPreset.label}</span>
        </button>

        {/* Subtle Golden Reading Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: '100% 50%' }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-l from-[#1BC48E] via-[#DFB963] to-[#F7E5AE]"
        />
      </nav>
    </motion.header>
  );
}
