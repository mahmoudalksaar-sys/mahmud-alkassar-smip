import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Check,
  X,
  Film,
  Instagram,
  Eye,
  TrendingUp,
  Leaf,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { TiltCard } from './TiltCard';
import { Reveal } from './Reveal';
import { triggerHaptic } from '../utils/haptics';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

export function TransformationProductsSection() {
  const { t, isRtl } = useLanguage();
  const tr = t.transformation;
  const products = tr.products;

  const chartSectionRef = useRef<HTMLDivElement>(null);
  const productsCarouselRef = useRef<HTMLDivElement>(null);
  const quickViewModalRef = useRef<HTMLDivElement>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [activeProductSlide, setActiveProductSlide] = useState(0);

  const selectedProduct = products.find((p) => p.id === selectedProductId) || null;
  useLockBodyScroll(Boolean(selectedProduct), quickViewModalRef);

  const handleProductCarouselScroll = () => {
    const el = productsCarouselRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth || 280;
    const idx = Math.round(Math.abs(el.scrollLeft) / (cardWidth + 16));
    setActiveProductSlide(Math.min(products.length - 1, Math.max(0, idx)));
  };

  const scrollToProductSlide = (idx: number) => {
    const el = productsCarouselRef.current;
    if (!el) return;
    const targetCard = el.children[idx] as HTMLElement | undefined;
    targetCard?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    setActiveProductSlide(idx);
    triggerHaptic(10);
  };

  const { scrollYProgress } = useScroll({
    target: chartSectionRef,
    offset: ['start 92%', 'start 42%'],
  });

  const compoundPathLength = useTransform(scrollYProgress, [0, 1], [0.04, 1]);
  const oneOffPathLength = useTransform(scrollYProgress, [0, 0.9], [0.04, 1]);
  const badgeOpacity = useTransform(scrollYProgress, [0.45, 0.95], [0, 1]);

  return (
    <section
      id="transformation"
      className="relative overflow-x-clip border-t border-[#DFB963]/14 bg-[#03130E] py-14 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#1BC48E]/8 blur-[120px]"
      />

      <div className="mx-auto max-w-6xl 2xl:max-w-[1380px] px-4 sm:px-6">
        {/* Section Header */}
        <Reveal className="mb-9 flex flex-col gap-3">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DFB963]/28 bg-[#062018]/80 px-3.5 py-1">
              <span className="font-ui text-[11px] font-bold text-[#DFB963]" dir="ltr">
                01
              </span>
              <span className="h-3 w-[1px] bg-[#DFB963]/30" />
              <span className="font-ui text-xs font-medium text-[#C8DBD2]">
                {tr.sectionLabel}
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold leading-tight text-[#F6F2E9] sm:text-4xl lg:text-[42px]">
              {tr.titlePrefix}{' '}
              <span className="text-gold-gradient">{tr.titleHighlight}</span>
            </h2>
          </div>
          <p className="max-w-3xl font-body text-[15px] leading-[1.85] text-[#C8DBD2] sm:text-[17px]">
            {tr.lead}
          </p>
        </Reveal>

        {/* Scroll-Linked Comparison Chart */}
        <div
          ref={chartSectionRef}
          className="glass-emerald relative mb-11 rounded-3xl p-5 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1BC48E]/15 text-[#28D49E]">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-ui text-base font-bold text-[#F6F2E9] sm:text-lg">
                  {tr.chartTitle}
                </h3>
                <p className="font-body text-xs text-[#A4BCB2]">{tr.chartSubtitle}</p>
              </div>
            </div>

            <motion.div
              style={{ opacity: badgeOpacity }}
              className="inline-flex items-center gap-2 rounded-full border border-[#1BC48E]/45 bg-[#0A3024]/90 px-4 py-1.5 shadow-[0_0_24px_rgba(27,196,142,0.2)]"
            >
              <span className="h-2 w-2 rounded-full bg-[#28D49E]" />
              <span className="font-ui text-xs font-bold text-[#F4DC96] sm:text-sm">
                {tr.topBadge}
              </span>
            </motion.div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[#DFB963]/14 bg-[#03130E]/75 p-4 sm:p-6">
            <svg
              viewBox="0 0 720 260"
              className="h-52 w-full sm:h-64 md:h-72"
              role="img"
              aria-label={tr.chartAria}
            >
              <defs>
                <linearGradient id="compoundStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1BC48E" />
                  <stop offset="55%" stopColor="#DFB963" />
                  <stop offset="100%" stopColor="#F7E5AE" />
                </linearGradient>
                <linearGradient id="compoundFill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(223, 185, 99, 0.25)" />
                  <stop offset="100%" stopColor="rgba(27, 196, 142, 0)" />
                </linearGradient>
              </defs>

              {[50, 105, 160, 215].map((y) => (
                <line
                  key={y}
                  x1="28"
                  y1={y}
                  x2="692"
                  y2={y}
                  stroke="rgba(246,242,233,0.07)"
                  strokeDasharray="4 6"
                />
              ))}

              <motion.path
                d="M 40 210 C 160 202, 260 180, 380 132 C 495 86, 590 52, 680 28 L 680 225 L 40 225 Z"
                fill="url(#compoundFill)"
                style={{ opacity: badgeOpacity }}
              />

              <motion.path
                d="M 40 212 L 105 148 L 155 208 L 280 212 L 480 214 L 680 215"
                fill="none"
                stroke="rgba(164, 188, 178, 0.45)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="7 7"
                style={{ pathLength: oneOffPathLength }}
              />

              <motion.path
                d="M 40 210 C 160 202, 260 180, 380 132 C 495 86, 590 52, 680 28"
                fill="none"
                stroke="url(#compoundStroke)"
                strokeWidth="4.5"
                strokeLinecap="round"
                style={{ pathLength: compoundPathLength }}
              />

              <motion.circle
                cx="680"
                cy="28"
                r="6.5"
                fill="#F7E5AE"
                stroke="#03130E"
                strokeWidth="2.5"
                style={{ opacity: badgeOpacity }}
              />
            </svg>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#DFB963]/12 pt-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A4BCB2]/25 bg-[#062018]/90 px-3.5 py-1">
                <span className="h-2 w-2 rounded-full bg-[#A4BCB2]/70" />
                <span className="font-ui text-xs font-medium text-[#C8DBD2]">
                  {tr.bottomBadge}
                </span>
              </div>
              <span className="font-ui text-[11px] text-[#A4BCB2]">{tr.timeline}</span>
            </div>
          </div>
        </div>

        {/* Featured Spotlight: Red Reishi (Ganoderma Lucidum) with GPU-Safe Breathing Ambient Aura */}
        <Reveal delay={0.08} className="relative mb-11">
          <div
            aria-hidden="true"
            className="animate-luxury-breathe pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_center,rgba(223,185,99,0.16),rgba(27,196,142,0.09)_46%,transparent_74%)]"
          />
          <div className="luxury-border-glow">
            <div className="luxury-border-inner overflow-hidden bg-gradient-to-bl from-[#082B20] via-[#051F17] to-[#03130E]">
            <div className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#DFB963]/30 bg-[#03130E]">
                  <img
                    src="/products/red-reishi.jpg"
                    alt="Ganoderma Lucidum Red Reishi"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                  <div
                    className={`absolute top-3 inline-flex items-center gap-1.5 rounded-full border border-[#DFB963]/40 bg-[#03130E]/88 px-3 py-1 ${
                      isRtl ? 'right-3' : 'left-3'
                    }`}
                  >
                    <Leaf className="h-3.5 w-3.5 text-[#28D49E]" />
                    <span className="font-ui text-[11px] font-bold text-[#F4DC96]">
                      {tr.reishiBadge}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="latin-tracking font-ui text-xs font-semibold uppercase text-[#28D49E]">
                  GANODERMA LUCIDUM
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#F6F2E9] sm:text-3xl md:text-4xl">
                  {tr.reishiTitlePrefix}{' '}
                  <span className="text-gold-gradient">{tr.reishiTitleHighlight}</span>
                </h3>
                <p className="mt-4 font-body text-[15.5px] leading-[1.85] text-[#DCE7E1] sm:text-[17px]">
                  {tr.reishiDesc}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {tr.reishiFeatures.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-[#DFB963]/16 bg-[#03130E]/65 p-3.5"
                    >
                      <p className="font-ui text-xs font-bold text-[#F4DC96]">{item.title}</p>
                      <p className="mt-1 font-body text-[11px] text-[#A4BCB2]">{item.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          </div>
        </Reveal>

        {/* 4 Clickable DXN Product Cards (Mobile Swipe Snap Carousel + Desktop Grid) */}
        <Reveal delay={0.06} className="mb-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#F6F2E9] sm:text-3xl">
                {tr.productsTitle}
              </h3>
              <p className="mt-1 font-body text-sm text-[#A4BCB2]">{tr.productsSubtitle}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1BC48E]/30 bg-[#062018] px-3.5 py-1 font-ui text-xs text-[#28D49E]">
              <Sparkles className="h-3.5 w-3.5" />
              {tr.productsBadge}
            </span>
          </div>

          <div
            ref={productsCarouselRef}
            onScroll={handleProductCarouselScroll}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-4"
          >
            {products.map((product) => (
              <div
                key={product.id}
                data-cursor-label={isRtl ? 'معاينة' : 'View'}
                className="w-[82vw] max-w-[310px] shrink-0 snap-center sm:w-auto sm:max-w-none sm:shrink"
              >
                <TiltCard
                  onClick={() => {
                    triggerHaptic(10);
                    setSelectedProductId(product.id);
                  }}
                  className="glass-emerald group h-full cursor-pointer rounded-2xl"
                >
                <div className="flex h-full flex-col p-3.5">
                  <div className="relative mb-4 aspect-square overflow-hidden rounded-xl bg-[#03130E]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                    <span
                      className={`absolute top-2.5 rounded-full border border-[#DFB963]/28 bg-[#03130E]/88 px-2.5 py-1 font-ui text-[10px] font-semibold text-[#F4DC96] ${
                        isRtl ? 'right-2.5' : 'left-2.5'
                      }`}
                    >
                      {product.category}
                    </span>
                  </div>

                  <h4 className="font-ui text-base font-bold text-[#F6F2E9]">{product.name}</h4>
                  <p className="mt-0.5 font-ui text-[11px] text-[#28D49E]" dir="ltr">
                    {product.subtitle}
                  </p>
                  <p className="mt-2 line-clamp-2 flex-1 font-body text-[14px] leading-[1.8] text-[#C8DBD2]">
                    {product.summary}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-[#DFB963]/14 pt-3 font-ui text-xs font-semibold text-[#F4DC96]">
                    <span>{tr.quickViewLabel}</span>
                    <Eye className="h-4 w-4 transition-transform group-hover:scale-110" />
                  </div>
                </div>
              </TiltCard>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 sm:hidden">
            {products.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                aria-label={p.name}
                onClick={() => scrollToProductSlide(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeProductSlide === idx
                    ? 'w-7 bg-gradient-to-l from-[#1BC48E] to-[#DFB963]'
                    : 'w-2 bg-[#DFB963]/30'
                }`}
              />
            ))}
          </div>
        </Reveal>

        {/* Responsive Comparison */}
        <Reveal delay={0.06}>
          <h3 className="mb-6 font-display text-2xl font-bold text-[#F6F2E9] sm:text-3xl">
            {tr.comparisonTitlePrefix}{' '}
            <span className="text-gold-gradient">{tr.comparisonTitleHighlight}</span>
            {tr.comparisonTitleSuffix}
          </h3>

          {/* Mobile Stacked Cards */}
          <div className="grid gap-4 md:hidden">
            {tr.comparisonRows.map((row) => (
              <div key={row.axis} className="glass-emerald rounded-2xl p-4">
                <p className="mb-3 font-ui text-sm font-bold text-[#F4DC96]">{row.axis}</p>
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-start gap-2 rounded-xl bg-[#03130E]/65 p-3 text-[#A4BCB2]">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400/80" />
                    <div>
                      <span className="block font-ui font-semibold text-[#C8DBD2]">
                        {tr.colTraditionalShort}
                      </span>
                      <p className="mt-0.5 leading-relaxed">{row.traditional}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 rounded-xl border border-[#1BC48E]/28 bg-[#0A3024]/55 p-3 text-[#F6F2E9]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#28D49E]" />
                    <div>
                      <span className="block font-ui font-semibold text-[#28D49E]">
                        {tr.colSmipShort}
                      </span>
                      <p className="mt-0.5 leading-relaxed">{row.smip}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Editorial Table */}
          <div className="glass-emerald hidden overflow-hidden rounded-3xl md:block">
            <table className={`w-full border-collapse ${isRtl ? 'text-right' : 'text-left'}`}>
              <thead>
                <tr className="border-b border-[#DFB963]/20 bg-[#062018]/90 font-ui text-sm">
                  <th className="w-1/4 px-6 py-4 font-bold text-[#F4DC96]">{tr.colAxis}</th>
                  <th className="w-[37.5%] px-6 py-4 font-semibold text-[#A4BCB2]">
                    {tr.colTraditional}
                  </th>
                  <th className="w-[37.5%] bg-[#0E7C5B]/18 px-6 py-4 font-bold text-[#28D49E]">
                    {tr.colSmip}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFB963]/12 font-body text-[15px]">
                {tr.comparisonRows.map((row) => (
                  <tr key={row.axis} className="transition-colors hover:bg-[#0A3024]/35">
                    <td className="px-6 py-4 font-ui font-bold text-[#F6F2E9]">{row.axis}</td>
                    <td className="px-6 py-4 text-[#A4BCB2]">
                      <span className="inline-flex items-start gap-2">
                        <X className="mt-1 h-4 w-4 shrink-0 text-rose-400/75" />
                        <span>{row.traditional}</span>
                      </span>
                    </td>
                    <td className="bg-[#0E7C5B]/10 px-6 py-4 font-medium text-[#F6F2E9]">
                      <span className="inline-flex items-start gap-2">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#28D49E]" />
                        <span>{row.smip}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>

      {/* Product Quick-View Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProductId(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#03130E]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              ref={quickViewModalRef}
              role="dialog"
              aria-modal="true"
              aria-label={selectedProduct.name}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-emerald-strong relative max-h-[90vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-3xl p-5 sm:p-7"
            >
              <button
                type="button"
                aria-label={tr.closeModalAria}
                onClick={() => setSelectedProductId(null)}
                className={`absolute top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#DFB963]/30 bg-[#03130E]/80 text-[#F6F2E9] transition-colors hover:border-[#DFB963] cursor-pointer ${
                  isRtl ? 'left-4' : 'right-4'
                }`}
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid gap-5 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <div className="aspect-square overflow-hidden rounded-2xl border border-[#DFB963]/25 bg-[#03130E]">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="sm:col-span-7">
                  <span className="inline-block rounded-full border border-[#1BC48E]/35 bg-[#0A3024] px-3 py-0.5 font-ui text-[11px] font-semibold text-[#28D49E]">
                    {selectedProduct.category}
                  </span>
                  <h4 className="mt-2 font-display text-2xl font-bold text-[#F6F2E9]">
                    {selectedProduct.name}
                  </h4>
                  <p className="font-ui text-xs text-[#DFB963]" dir="ltr">
                    {selectedProduct.subtitle}
                  </p>
                  <p className="mt-3 font-body text-sm leading-relaxed text-[#D7E5DE]">
                    {selectedProduct.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {selectedProduct.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 font-body text-xs text-[#C8DBD2]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#28D49E]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#DFB963]/22 bg-[#03130E]/75 p-4">
                  <div className="mb-2 flex items-center gap-2 font-ui text-xs font-bold text-[#F4DC96]">
                    <Film className="h-4 w-4 text-[#DFB963]" />
                    <span>{tr.reelIdeaLabel}</span>
                  </div>
                  <p className="font-body text-xs leading-relaxed text-[#D7E5DE]">
                    {selectedProduct.reelIdea}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#1BC48E]/25 bg-[#03130E]/75 p-4">
                  <div className="mb-2 flex items-center gap-2 font-ui text-xs font-bold text-[#28D49E]">
                    <Instagram className="h-4 w-4 text-[#28D49E]" />
                    <span>{tr.storyIdeaLabel}</span>
                  </div>
                  <p className="font-body text-xs leading-relaxed text-[#D7E5DE]">
                    {selectedProduct.storyIdea}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
