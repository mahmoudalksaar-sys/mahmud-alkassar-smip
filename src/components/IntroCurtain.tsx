import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND_CONFIG } from '../config';

const SEQUENCE: { text: string; isArabic: boolean; isFinal?: boolean; duration: number }[] = [
  { text: 'مرحباً', isArabic: true, duration: 360 },
  { text: 'Hello', isArabic: false, duration: 170 },
  { text: 'Merhaba', isArabic: false, duration: 170 },
  { text: 'Bonjour', isArabic: false, duration: 170 },
  { text: 'Hola', isArabic: false, duration: 170 },
  { text: 'Ciao', isArabic: false, duration: 170 },
  { text: 'Hallo', isArabic: false, duration: 170 },
  { text: 'こんにちは', isArabic: false, duration: 190 },
  { text: 'أهلاً بك', isArabic: true, isFinal: true, duration: 640 },
];

export function IntroCurtain({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);
  const [exiting, setExiting] = useState(false);

  const finishIntro = () => {
    if (exiting) return;
    setExiting(true);
    try {
      window.sessionStorage.setItem('mahmud-smip-intro-seen', '1');
    } catch {
      // Ignore storage errors
    }
    window.setTimeout(() => {
      document.body.style.overflow = '';
      onComplete();
    }, 680);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    if (exiting) return;
    const current = SEQUENCE[index];
    const timer = window.setTimeout(() => {
      if (index < SEQUENCE.length - 1) {
        setIndex((i) => i + 1);
      } else {
        finishIntro();
      }
    }, current.duration);

    return () => window.clearTimeout(timer);
  }, [index, exiting]);

  const current = SEQUENCE[index];
  const pct = ((index + 1) / SEQUENCE.length) * 100;

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="intro-curtain"
          initial={{ clipPath: 'circle(150% at 50% 50%)', opacity: 1 }}
          exit={{
            clipPath: 'circle(0% at 50% 50%)',
            opacity: 0.92,
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#03130E] px-6"
        >
          {/* Ambient Emerald & Gold Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(27,196,142,0.16),rgba(223,185,99,0.08)_36%,transparent_70%)]"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-55" />

          {/* Top Brand Crest */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 mb-8 flex items-center gap-3 rounded-full border border-[#DFB963]/25 bg-[#062018]/80 px-4 py-2 backdrop-blur-md"
          >
            <img
              src={BRAND_CONFIG.logoPath}
              alt={BRAND_CONFIG.ownerNameAr}
              className="h-8 w-8 rounded-full border border-[#DFB963]/50 object-cover"
            />
            <div className="text-right">
              <p className="font-ui text-xs font-bold text-[#F6F2E9]">{BRAND_CONFIG.ownerNameAr}</p>
              <p className="latin-tracking font-ui text-[9px] uppercase text-[#DFB963]">
                {BRAND_CONFIG.ownerNameEn}
              </p>
            </div>
          </motion.div>

          {/* Animated Word Sequence */}
          <div className="relative z-10 flex h-32 items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.text}
                initial={{ opacity: 0, y: 18, scale: 0.94, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -14, scale: 1.03, filter: 'blur(4px)' }}
                transition={{ duration: current.isFinal ? 0.32 : 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <span
                  dir={current.isArabic ? 'rtl' : 'ltr'}
                  className={
                    current.isFinal
                      ? 'block font-display text-5xl font-bold text-gold-gradient sm:text-7xl md:text-8xl'
                      : current.isArabic
                        ? 'block font-display text-5xl font-bold text-[#F6F2E9] sm:text-7xl'
                        : 'block font-ui text-4xl font-semibold text-[#F6F2E9]/90 sm:text-6xl'
                  }
                >
                  {current.text}
                </span>
                {current.isFinal && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.14, duration: 0.28 }}
                    className="mt-3 font-ui text-xs font-medium text-[#A4BCB2] sm:text-sm"
                  >
                    بوابة صناع المحتوى والمؤثرين • DXN SMIP
                  </motion.p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slim Gold-Emerald Progress Bar + Subtle Skip Option */}
          <div className="relative z-10 mt-10 flex flex-col items-center gap-4">
            <div className="w-48 overflow-hidden rounded-full bg-[#F6F2E9]/10 p-[1px]">
              <motion.div
                className="h-1 rounded-full bg-gradient-to-l from-[#1BC48E] via-[#DFB963] to-[#F7E5AE]"
                initial={{ width: '0%' }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
              />
            </div>

            <button
              type="button"
              onClick={finishIntro}
              className="rounded-full border border-[#DFB963]/20 bg-[#062018]/65 px-3.5 py-1 font-ui text-[11px] font-medium text-[#A4BCB2] transition-colors hover:border-[#DFB963]/45 hover:text-[#F6F2E9] cursor-pointer"
            >
              تخطي المقدمة
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
