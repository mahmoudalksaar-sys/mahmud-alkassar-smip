import { useEffect, useState, type MouseEvent } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Globe, Sun, Moon } from 'lucide-react';
import { BRAND_CONFIG } from '../config';
import { useLanguage } from '../i18n/LanguageContext';
import { useTheme } from '../theme/ThemeContext';
import { triggerHaptic } from '../utils/haptics';

export function Navbar() {
  const { t, isRtl, toggleLang } = useLanguage();
  const { isLight, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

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
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleToggleLang = () => {
    triggerHaptic(10);
    toggleLang();
  };

  const handleToggleTheme = (e: MouseEvent<HTMLButtonElement>) => {
    triggerHaptic(10);
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  const useLightNavbar = isLight;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="luxury-navbar-wrap safe-px fixed inset-x-0 top-0 z-50 px-2.5 pt-2.5 sm:px-6 sm:pt-4"
    >
      <nav
        aria-label={t.nav.ariaLabel}
        className={`luxury-navbar-bar relative mx-auto flex max-w-6xl 2xl:max-w-[1380px] items-center justify-between gap-2 overflow-hidden rounded-2xl px-2.5 py-2 transition-all duration-300 sm:px-5 sm:py-2.5 ${
          useLightNavbar
            ? 'border border-[#9A7222]/25 bg-[#FAF6EE]/92 shadow-[0_14px_38px_rgba(8,36,27,0.12)] backdrop-blur-xl'
            : scrolled
              ? 'glass-emerald-strong backdrop-blur-xl shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
              : 'border border-[#DFB963]/14 bg-[#03130E]/55 backdrop-blur-md'
        }`}
      >
        {/* Brand Identity — Completely Unobstructed (NO CTA button in navbar) */}
        <a href="#hero-scrollytelling" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-[#DFB963]/55 bg-[#051F17] shadow-[0_0_20px_rgba(223,185,99,0.2)] sm:h-11 sm:w-11">
            <img
              src={BRAND_CONFIG.logoPath}
              alt={t.meta.ownerName}
              className="h-full w-full object-cover"
            />
          </div>
          <div className={`min-w-0 ${isRtl ? 'text-right' : 'text-left'}`}>
            <p
              className={`whitespace-nowrap font-display text-[13.5px] font-bold leading-tight sm:text-lg ${
                useLightNavbar ? 'text-[#08241B]' : 'text-[#F6F2E9]'
              }`}
            >
              {t.meta.ownerName}
            </p>
            <p
              dir="ltr"
              className={`whitespace-nowrap font-ui text-[9px] font-medium tracking-tight sm:text-[11px] sm:tracking-normal ${
                isRtl ? 'text-right' : 'text-left'
              } ${useLightNavbar ? 'text-[#8E6312]' : 'text-[#DFB963]'}`}
            >
              {t.meta.ownerSubtitle}
            </p>
          </div>
        </a>

        {/* Clean Editorial Navigation Links (Desktop & Tablet Landscape) */}
        <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1.5">
          {t.nav.links.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`whitespace-nowrap rounded-xl px-2.5 py-1.5 font-ui text-xs font-medium transition-colors xl:px-3 ${
                  useLightNavbar
                    ? 'text-[#2D4C40] hover:bg-[#0A6B4D]/10 hover:text-[#08241B]'
                    : 'text-[#A4BCB2] hover:bg-[#1BC48E]/10 hover:text-[#F6F2E9]'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Quiet-Luxury Minimal Controls: Day/Night Toggle + AR/EN Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleToggleTheme}
            title={isLight ? t.nav.switchToDarkAria : t.nav.switchToLightAria}
            aria-label={isLight ? t.nav.switchToDarkAria : t.nav.switchToLightAria}
            className={`inline-flex h-8 w-8 items-center justify-center gap-1.5 rounded-full border font-ui text-[11px] font-bold transition-all cursor-pointer sm:h-auto sm:w-auto sm:px-3 sm:py-1.5 ${
              useLightNavbar
                ? 'border-[#8A5F10]/45 bg-[#08241B] text-[#F4DC96] shadow-[0_4px_14px_rgba(8,36,27,0.2)] hover:bg-[#0D3628]'
                : 'border-[#DFB963]/55 bg-[#DFB963]/16 text-[#F7E5AE] shadow-[0_0_16px_rgba(223,185,99,0.22)] hover:border-[#F4DC96] hover:bg-[#DFB963]/28'
            }`}
          >
            {isLight ? (
              <Moon className="h-3.5 w-3.5 shrink-0 text-[#F4DC96]" />
            ) : (
              <Sun className="h-3.5 w-3.5 shrink-0 text-[#F4DC96]" />
            )}
            <span className="hidden sm:inline">
              {isLight ? t.nav.nightModeLabel : t.nav.dayModeLabel}
            </span>
          </button>

          <button
            type="button"
            onClick={handleToggleLang}
            aria-label={t.nav.langSwitchAria}
            className={`inline-flex h-8 items-center justify-center gap-1 rounded-full border px-2.5 font-ui text-[11px] font-bold transition-colors cursor-pointer sm:h-auto sm:gap-1.5 sm:px-3 sm:py-1.5 ${
              useLightNavbar
                ? 'border-[#0A6B4D]/35 bg-[#0A6B4D]/10 text-[#08241B] hover:bg-[#0A6B4D]/20'
                : 'border-[#1BC48E]/38 bg-[#0A3024]/85 text-[#F6F2E9] hover:border-[#DFB963]/65 hover:bg-[#0E7C5B]/40'
            }`}
          >
            <Globe
              className={`hidden h-3.5 w-3.5 sm:block ${
                useLightNavbar ? 'text-[#0A6B4D]' : 'text-[#28D49E]'
              }`}
            />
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
