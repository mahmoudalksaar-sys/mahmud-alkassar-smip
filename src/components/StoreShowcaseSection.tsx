import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Share2,
  MousePointerClick,
  ShoppingBag,
  Wallet,
  ZoomIn,
  X,
  Lock,
  Sparkles,
  BadgeCheck,
  RotateCcw,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { AnimatedCounter } from './AnimatedCounter';
import { Reveal } from './Reveal';
import { SmoothImage } from './SmoothImage';
import { triggerHaptic } from '../utils/haptics';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

const STEP_ICONS = [Share2, MousePointerClick, ShoppingBag, Wallet];

function toCleanStoreSlug(raw: string, fallback: string): string {
  const cleaned = raw
    .trim()
    .replace(/^@+/, '')
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9\u0600-\u06FF._-]/g, '');
  return cleaned || fallback;
}

export function StoreShowcaseSection() {
  const { t, isRtl } = useLanguage();
  const st = t.store;
  const [zoomed, setZoomed] = useState(false);
  const [creatorInput, setCreatorInput] = useState('');

  useLockBodyScroll(zoomed);

  const displayName = creatorInput.trim().replace(/^@+/, '');
  const slug = toCleanStoreSlug(creatorInput, st.previewDefaultSlug);
  const isPersonalized = displayName.length > 0;

  return (
    <section
      id="store-showcase"
      className="relative overflow-x-clip border-t border-[#DFB963]/14 bg-[#03130E] py-14 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-96 w-96 rounded-full bg-[#DFB963]/8 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl 2xl:max-w-[1380px] px-4 sm:px-6">
        <Reveal className="mb-9 grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DFB963]/28 bg-[#062018]/80 px-3.5 py-1">
              <span className="font-ui text-[11px] font-bold text-[#DFB963]" dir="ltr">
                03
              </span>
              <span className="h-3 w-[1px] bg-[#DFB963]/30" />
              <span className="font-ui text-xs font-medium text-[#C8DBD2]">{st.sectionLabel}</span>
            </div>
            <h2 className="font-display text-2xl font-bold leading-tight text-[#F6F2E9] sm:text-4xl lg:text-[40px]">
              {st.titlePrefix} <span className="text-gold-gradient">{st.titleHighlight}</span>
            </h2>
            <p className="mt-3 font-body text-[15.5px] leading-[1.85] text-[#C8DBD2] sm:text-[17px]">
              {st.lead}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            <div className="glass-emerald-strong rounded-2xl p-5 text-center">
              <p className="font-ui text-3xl font-extrabold text-gold-gradient sm:text-4xl">
                <AnimatedCounter value={743} />
              </p>
              <p className="mt-1.5 font-ui text-xs font-bold text-[#F6F2E9]">
                {st.globalSkusLabel}
              </p>
              <p className="mt-1 font-body text-[11px] text-[#A4BCB2]">{st.globalSkusSub}</p>
            </div>

            <div className="glass-emerald-strong rounded-2xl p-5 text-center">
              <p className="font-ui text-3xl font-extrabold text-[#28D49E] sm:text-4xl">
                <AnimatedCounter value={192} />
              </p>
              <p className="mt-1.5 font-ui text-xs font-bold text-[#F6F2E9]">
                {st.healthSkusLabel}
              </p>
              <p className="mt-1 font-body text-[11px] text-[#A4BCB2]">{st.healthSkusSub}</p>
            </div>
            <p className="col-span-2 text-center font-body text-[11px] text-[#A4BCB2]/80">
              {st.investorNote}
            </p>
          </div>
        </Reveal>

        <Reveal
          delay={0.08}
          className="glass-emerald-strong mb-10 overflow-hidden rounded-3xl p-3 sm:p-5"
        >
          {/* Feature #5: Interactive Personal Storefront Name Preview Bar */}
          <div className="store-personalize-bar mb-3.5 flex flex-col gap-3 rounded-2xl p-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#DFB963]/35 bg-[#DFB963]/14 text-[#F4DC96]">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <label
                  htmlFor="storePreviewHandle"
                  className="block font-ui text-xs font-bold text-[#F6F2E9] sm:text-[13px]"
                >
                  {st.previewLabel}
                </label>
                <span className="font-ui text-[11px] text-[#28D49E]">{st.previewBadge}</span>
              </div>
            </div>

            <div className="relative flex w-full items-center sm:w-72 md:w-80">
              <input
                id="storePreviewHandle"
                type="text"
                maxLength={28}
                value={creatorInput}
                onChange={(e) => setCreatorInput(e.target.value)}
                placeholder={st.previewPlaceholder}
                className="gateway-field w-full rounded-xl py-2.5 pl-9 pr-3.5 font-ui text-[13.5px] font-medium outline-none transition-all"
              />
              {isPersonalized && (
                <button
                  type="button"
                  aria-label={st.previewResetAria}
                  onClick={() => {
                    triggerHaptic(8);
                    setCreatorInput('');
                  }}
                  className="absolute left-2.5 flex h-6 w-6 items-center justify-center rounded-full text-[#A4BCB2] transition-colors hover:bg-[#DFB963]/15 hover:text-[#F4DC96] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Browser Chrome with Live Dynamic URL */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DFB963]/14 bg-[#03130E]/85 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            </div>

            <div
              className={`flex max-w-full items-center gap-2 overflow-hidden rounded-full border px-3.5 py-1 font-ui text-[11px] transition-colors ${
                isPersonalized
                  ? 'border-[#1BC48E]/50 bg-[#0A3024]/90 text-[#F6F2E9] shadow-[0_0_18px_rgba(27,196,142,0.18)]'
                  : 'border-[#DFB963]/18 bg-[#062018] text-[#C8DBD2]'
              }`}
              dir="ltr"
            >
              <Lock className="h-3 w-3 shrink-0 text-[#28D49E]" />
              <span className="truncate">
                eworld.dxn2u.com /{' '}
                <strong className={isPersonalized ? 'text-[#F4DC96]' : 'font-medium'}>
                  {slug}
                </strong>
              </span>
            </div>

            <button
              type="button"
              onClick={() => setZoomed(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DFB963]/35 bg-[#DFB963]/14 px-3 py-1 font-ui text-[11px] font-bold text-[#F4DC96] transition-colors hover:bg-[#DFB963]/25 cursor-pointer"
            >
              <ZoomIn className="h-3.5 w-3.5" />
              <span>{st.zoomBtn}</span>
            </button>
          </div>

          {/* Live Personalized Storefront Header Banner when Creator Types Their Name */}
          <AnimatePresence initial={false}>
            {isPersonalized && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="store-preview-ribbon mb-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#DFB963] to-[#0E7C5B] font-display text-sm font-extrabold text-[#03130E]">
                      {displayName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="flex items-center gap-1.5 font-display text-sm font-bold text-[#F6F2E9] sm:text-base">
                        <span>
                          {st.previewRibbonPrefix}{' '}
                          <span className="text-gold-gradient">{displayName}</span>{' '}
                          {st.previewRibbonSuffix}
                        </span>
                        <BadgeCheck className="h-4 w-4 shrink-0 text-[#28D49E]" />
                      </p>
                      <p className="font-ui text-[11.5px] text-[#C8DBD2]">{st.previewRibbonSub}</p>
                    </div>
                  </div>
                  <span
                    dir="ltr"
                    className="rounded-full border border-[#1BC48E]/35 bg-[#1BC48E]/14 px-3 py-1 font-ui text-[11px] font-bold text-[#28D49E]"
                  >
                    @{slug}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div
            onClick={() => setZoomed(true)}
            role="button"
            tabIndex={0}
            data-cursor-label={isRtl ? 'تكبير' : 'Zoom'}
            onKeyDown={(e) => e.key === 'Enter' && setZoomed(true)}
            className="group relative cursor-pointer overflow-hidden rounded-2xl border border-[#DFB963]/16 bg-[#03130E]"
          >
            <SmoothImage
              src="/products/store-preview.webp"
              alt={st.storeImgAlt}
              wrapperClassName="w-full"
              className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#03130E]/65 via-transparent to-transparent p-4 opacity-90 transition-opacity group-hover:opacity-100">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F2E9]/25 bg-[#03130E]/80 px-3.5 py-1.5 font-ui text-xs font-semibold text-[#F6F2E9] backdrop-blur-md">
                <ZoomIn className="h-3.5 w-3.5 text-[#F4DC96]" />
                {st.zoomHint}
              </span>
            </div>
          </div>

          <p className="mt-3 text-center font-body text-xs text-[#A4BCB2]">{st.turkeyNote}</p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {st.steps.map((step, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length];
            return (
              <Reveal key={step.num} delay={idx * 0.06}>
                <div className="glass-emerald relative h-full rounded-2xl p-5 transition-colors hover:border-[#1BC48E]/40">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E7C5B]/22 text-[#28D49E]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-ui text-xs font-extrabold text-[#DFB963]/75" dir="ltr">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-ui text-base font-bold text-[#F6F2E9]">{step.title}</h3>
                  <p className="mt-2 font-body text-[14.5px] leading-[1.8] text-[#C8DBD2] sm:text-[15px]">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-[#03130E]/92 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              aria-label={st.closeZoomAria}
              onClick={() => setZoomed(false)}
              className={`fixed top-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#DFB963]/40 bg-[#062018] text-[#F6F2E9] cursor-pointer ${
                isRtl ? 'left-5' : 'right-5'
              }`}
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              src="/products/store-preview.webp"
              alt={st.storeZoomAlt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[95vw] rounded-2xl border border-[#DFB963]/30 object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
