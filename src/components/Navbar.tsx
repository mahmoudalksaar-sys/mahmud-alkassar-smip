import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Type, Globe } from 'lucide-react';
import { BRAND_CONFIG } from '../config';
import { useLanguage } from '../i18n/LanguageContext';
import { triggerHaptic } from '../utils/haptics';

type FontPresetId = 'tech' | 'editorial' | 'royal';

export function Navbar() {
  const { t, isRtl, toggleLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [fontIdx, setFontIdx] = useState(0);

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

    try {
      const saved = window.localStorage.getItem('mahmud-font-preset') as FontPresetId | null;
      const presetIds: FontPresetId[] = ['tech', 'editorial', 'royal'];
      const foundIdx = saved ? presetIds.indexOf(saved) : -1;
      if (foundIdx >= 0) {
        setFontIdx(foundIdx);
        document.documentElement.setAttribute('data-font-preset', presetIds[foundIdx]);
      } else {
        document.documentElement.setAttribute('data-font-preset', 'tech');
      }
    } catch {
      document.documentElement.setAttribute('data-font-preset', 'tech');
    }

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cycleFont = () => {
    const nextIdx = (fontIdx + 1) % t.nav.fontPresets.length;
    setFontIdx(nextIdx);
    const nextPreset = t.nav.fontPresets[nextIdx];
    document.documentElement.setAttribute('data-font-preset', nextPreset.id);
    try {
      window.localStorage.setItem('mahmud-font-preset', nextPreset.id);
    } catch {
      // Ignore storage restrictions
    }
    triggerHaptic(10);
  };

  const handleToggleLang = () => {
    triggerHaptic(10);
    toggleLang();
  };

  const currentPreset = t.nav.fontPresets[fontIdx] || t.nav.fontPresets[0];

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="luxury-navbar-wrap safe-px fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <nav
        aria-label={t.nav.ariaLabel}
        className={`luxury-navbar-bar relative mx-auto flex max-w-6xl 2xl:max-w-[1380px] items-center justify-between gap-2 overflow-hidden rounded-2xl px-3.5 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'glass-emerald-strong shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
            : 'border border-[#DFB963]/14 bg-[#03130E]/55 backdrop-blur-md'
        }`}
      >
        {/* Brand Identity — Completely Unobstructed (NO CTA button in navbar) */}
        <a href="#hero-scrollytelling" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-[#DFB963]/55 bg-[#051F17] shadow-[0_0_20px_rgba(223,185,99,0.2)] sm:h-11 sm:w-11">
            <img
              src={BRAND_CONFIG.logoPath}
              alt={t.meta.ownerName}
              className="h-full w-full object-cover"
            />
          </div>
          <div className={`min-w-0 ${isRtl ? 'text-right' : 'text-left'}`}>
            <p className="truncate font-display text-sm font-bold leading-tight text-[#F6F2E9] sm:text-lg">
              {t.meta.ownerName}
            </p>
            <p className="truncate font-ui text-[10px] font-medium text-[#DFB963] sm:text-[11px]">
              {t.meta.ownerSubtitle}
            </p>
          </div>
        </a>

        {/* Clean Editorial Navigation Links (Desktop & Tablet Landscape) */}
        <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {t.nav.links.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="whitespace-nowrap rounded-xl px-2 py-1.5 font-ui text-xs font-medium text-[#A4BCB2] transition-colors hover:bg-[#1BC48E]/10 hover:text-[#F6F2E9] xl:px-2.5"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Discreet Controls: Font Style Switcher (Desktop/Tablet) + AR/EN Language Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={cycleFont}
            title={t.nav.fontButtonTitle}
            aria-label={`${t.nav.fontButtonTitle}: ${currentPreset.label}`}
            className="hidden items-center gap-1.5 rounded-full border border-[#DFB963]/28 bg-[#062018]/80 px-2.5 py-1.5 font-ui text-[10px] font-semibold text-[#F4DC96] transition-colors hover:border-[#DFB963]/65 hover:bg-[#0A3024] cursor-pointer sm:inline-flex sm:px-3 sm:text-[11px]"
          >
            <Type className="h-3.5 w-3.5 text-[#28D49E]" />
            <span>{currentPreset.label}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleLang}
            aria-label={t.nav.langSwitchAria}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1BC48E]/38 bg-[#0A3024]/85 px-3 py-1.5 font-ui text-[11px] font-bold text-[#F6F2E9] transition-colors hover:border-[#DFB963]/65 hover:bg-[#0E7C5B]/40 cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-[#28D49E]" />
            <span>{t.nav.langSwitchLabel}</span>
          </button>
        </div>

        {/* Subtle Golden Reading Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{
            scaleX: smoothProgress,
            transformOrigin: isRtl ? '100% 50%' : '0% 50%',
          }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-l from-[#1BC48E] via-[#DFB963] to-[#F7E5AE]"
        />
      </nav>
    </motion.header>
  );
}
