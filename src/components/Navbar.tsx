import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BRAND_CONFIG } from '../config';

const NAV_LINKS = [
  { href: '#transformation', label: 'التحول والمنتجات' },
  { href: '#smip-program', label: 'المبادرة' },
  { href: '#store-showcase', label: 'المتجر' },
  { href: '#earnings', label: 'الأرباح' },
  { href: '#roadmap', label: 'الخارطة و DXN' },
  { href: '#faq', label: 'الأسئلة الشائعة' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <nav
        aria-label="التنقل الرئيسي"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'glass-emerald-strong shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
            : 'border border-[#DFB963]/14 bg-[#03130E]/55 backdrop-blur-md'
        }`}
      >
        {/* Brand Identity — Completely Unobstructed (NO "انضم الآن" button in navbar) */}
        <a href="#hero-scrollytelling" className="flex min-w-0 items-center gap-3">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-[#DFB963]/55 bg-[#051F17] shadow-[0_0_20px_rgba(223,185,99,0.2)] sm:h-11 sm:w-11">
            <img
              src={BRAND_CONFIG.logoPath}
              alt={BRAND_CONFIG.ownerNameAr}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0 text-right">
            <p className="truncate font-display text-base font-bold leading-tight text-[#F6F2E9] sm:text-lg">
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

        {/* Minimal Status Pill on Desktop/Tablet (not a CTA button) */}
        <div className="hidden items-center gap-2 rounded-full border border-[#1BC48E]/25 bg-[#0A3024]/70 px-3 py-1 sm:flex">
          <span className="h-2 w-2 rounded-full bg-[#1BC48E] shadow-[0_0_10px_#1BC48E]" />
          <span className="font-ui text-[11px] font-medium text-[#F6F2E9]/90">
            مبادرة المؤثرين الرسمية
          </span>
        </div>
      </nav>
    </motion.header>
  );
}
