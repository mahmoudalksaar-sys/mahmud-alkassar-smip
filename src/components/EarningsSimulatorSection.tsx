import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Coins,
  Users,
  Award,
  Handshake,
  Calculator,
  Info,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { TiltCard } from './TiltCard';
import { Reveal } from './Reveal';
import { RollingNumber } from './RollingNumber';
import { triggerHaptic } from '../utils/haptics';

const PILLAR_ICONS = [Coins, Users, Award, Handshake];
const PRESET_FOLLOWERS = [10000, 100000, 250000, 500000];
const PRESET_RATES = [0.5, 1.0, 2.0, 3.0];

export function EarningsSimulatorSection() {
  const { t, isRtl } = useLanguage();
  const er = t.earnings;
  const [followers, setFollowers] = useState(50000);
  const [buyerRatePct, setBuyerRatePct] = useState(0.5);
  const [productIdx, setProductIdx] = useState(0);
  const [mobileStreamIdx, setMobileStreamIdx] = useState<0 | 1>(0);

  const activeProduct = er.calcProducts[productIdx] ?? er.calcProducts[0];
  const estimatedBuyers = Math.round(followers * (buyerRatePct / 100));
  const monthlyUsd = Math.round(estimatedBuyers * activeProduct.profitPerOrder);
  const annualUsd = monthlyUsd * 12;

  const sliderPct = ((followers - 10000) / (500000 - 10000)) * 100;
  const rateSliderPct = ((buyerRatePct - 0.1) / (3.0 - 0.1)) * 100;
  const fillDir = isRtl ? 'to left' : 'to right';

  return (
    <section
      id="earnings"
      className="relative overflow-x-clip border-t border-[#DFB963]/14 bg-[#051C14] py-16 sm:py-22"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-6xl 2xl:max-w-[1380px] px-4 sm:px-6">
        {/* Centered Editorial Header */}
        <Reveal className="mx-auto mb-9 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DFB963]/30 bg-[#03130E]/82 px-4 py-1.5">
            <span className="font-ui text-[11px] font-bold text-[#DFB963]" dir="ltr">
              04
            </span>
            <span className="h-3 w-[1px] bg-[#DFB963]/30" />
            <Sparkles className="h-3.5 w-3.5 text-[#DFB963]" />
            <span className="font-ui text-xs font-semibold text-[#E3ECE8]">{er.sectionLabel}</span>
          </div>

          <h2 className="font-display text-3xl font-extrabold leading-[1.22] text-[#F6F2E9] sm:text-4xl lg:text-[46px]">
            {er.titlePrefix} <span className="text-gold-gradient">{er.titleHighlight}</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl font-body text-[15.5px] leading-[1.85] text-[#C8DBD2] sm:text-[17px]">
            {er.leadParagraph}
          </p>
        </Reveal>

        {/* Centered Signature Dual-Jewel Banner: Headlines & Numbers ONLY (Explanations Live Below) */}
        <Reveal delay={0.05} className="mx-auto max-w-4xl">
          <div className="luxury-border-glow">
            <div className="luxury-border-inner bento-gold-card gold-shimmer-sweep overflow-hidden p-4 sm:p-6">
              <div className="grid grid-cols-1 divide-y divide-[#DFB963]/18 md:grid-cols-2 md:divide-x md:divide-y-0 md:rtl:divide-x-reverse">
                {/* Jewel 1: 80% Retail Profit (Headline Only) */}
                <div className="flex items-center gap-4 pb-4 md:pb-0 md:pe-7">
                  <div className="earnings-jewel-box flex h-[88px] w-[108px] shrink-0 flex-col items-center justify-center rounded-2xl px-2.5 sm:h-[96px] sm:w-[116px]">
                    <span className="font-ui text-[9.5px] font-semibold text-[#A4BCB2]">
                      {isRtl ? 'مباشرة' : 'Direct'}
                    </span>
                    <span
                      className="mt-0.5 font-ui text-2xl font-black leading-none text-[#28D49E] sm:text-3xl"
                      dir="ltr"
                    >
                      80%
                    </span>
                    <span className="mt-1 font-ui text-[10px] font-bold text-[#F4DC96]">
                      {isRtl ? 'ربح التجزئة' : 'Retail Share'}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="inline-flex items-center gap-1.5 font-ui text-[11px] font-bold text-[#28D49E]">
                      <Coins className="h-3.5 w-3.5 shrink-0" />
                      <span>{er.retailJewelSub}</span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-extrabold leading-snug text-[#F6F2E9] sm:text-xl">
                      {er.retailJewelTitle}
                    </h3>
                    <span className="mt-2 inline-flex items-center rounded-full border border-[#1BC48E]/35 bg-[#1BC48E]/12 px-2.5 py-0.5 font-ui text-[10.5px] font-bold text-[#28D49E]">
                      {isRtl ? 'بدون شرط 100 PV' : 'No 100 PV Required'}
                    </span>
                  </div>
                </div>

                {/* Jewel 2: 37% Team Commission -> Up to 71% (Headline Only) */}
                <div className="flex items-center gap-4 pt-4 md:ps-7 md:pt-0">
                  <div className="earnings-jewel-box flex h-[88px] w-[108px] shrink-0 flex-col items-center justify-center rounded-2xl px-2.5 sm:h-[96px] sm:w-[116px]">
                    <span className="font-ui text-[10px] font-semibold text-[#C8DBD2]">
                      {isRtl ? 'من 37% حتى' : 'From 37% to'}
                    </span>
                    <span
                      className="mt-0.5 font-ui text-2xl font-black leading-none text-gold-gradient sm:text-3xl"
                      dir="ltr"
                    >
                      71%
                    </span>
                    <span className="mt-1 font-ui text-[10px] font-bold text-[#28D49E]">
                      {isRtl ? 'مع العلاوات' : 'With Bonuses'}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="inline-flex items-center gap-1.5 font-ui text-[11px] font-bold text-[#DFB963]">
                      <TrendingUp className="h-3.5 w-3.5 shrink-0" />
                      <span>{er.teamJewelSub}</span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-extrabold leading-snug text-[#F6F2E9] sm:text-xl">
                      {er.teamJewelTitle}
                    </h3>
                    <span className="mt-2 inline-flex items-center rounded-full border border-[#DFB963]/35 bg-[#DFB963]/12 px-2.5 py-0.5 font-ui text-[10.5px] font-bold text-[#F4DC96]">
                      {isRtl ? 'تأهيل 100 PV شهرياً' : '100 PV Monthly Qual.'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Centered Architectural Dual-Branch Connector: "مصدران للأرباح بشروط مختلفة" */}
        <Reveal delay={0.08} className="my-5 flex flex-col items-center sm:my-6">
          <div className="bento-sub-pill inline-flex items-center gap-2 rounded-full px-5 py-1.5 shadow-[0_6px_20px_rgba(0,0,0,0.2)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DFB963]" />
            <span className="font-ui text-xs font-bold text-[#F4DC96] sm:text-[13px]">
              {er.twoStreamsBadge}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#28D49E]" />
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 260 40"
            className="mt-1 h-8 w-52 sm:h-10 sm:w-64"
            fill="none"
          >
            <defs>
              <linearGradient id="branchRightGold" x1="130" y1="0" x2="245" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#DFB963" />
                <stop offset="100%" stopColor="#F4DC96" stopOpacity="0.65" />
              </linearGradient>
              <linearGradient id="branchLeftEmerald" x1="130" y1="0" x2="15" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#DFB963" />
                <stop offset="100%" stopColor="#28D49E" stopOpacity="0.75" />
              </linearGradient>
            </defs>
            <path d="M 130 0 L 130 14" stroke="#DFB963" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.75" />
            <path
              d="M 130 14 C 130 28, 180 26, 244 37"
              stroke="url(#branchRightGold)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 130 14 C 130 28, 80 26, 16 37"
              stroke="url(#branchLeftEmerald)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="130" cy="14" r="3.8" fill="#F4DC96" />
            <circle cx="130" cy="14" r="7" fill="#DFB963" fillOpacity="0.22" />
          </svg>
        </Reveal>

        {/* MOBILE-BESPOKE INTERACTIVE EXPERIENCE (< md):
            The two branches connect directly into 2 side-by-side interactive stream tabs! */}
        <div className="mb-10 space-y-4 md:hidden">
          {/* Side-by-Side 2-Stream Selector Tabs directly under the Left & Right Branches */}
          <div className="grid grid-cols-2 gap-2.5">
            {([0, 1] as const).map((idx) => {
              const pillar = er.pillars[idx];
              const Icon = PILLAR_ICONS[idx];
              const active = mobileStreamIdx === idx;
              return (
                <button
                  key={pillar.title}
                  type="button"
                  onClick={() => {
                    triggerHaptic(8);
                    setMobileStreamIdx(idx);
                  }}
                  aria-pressed={active}
                  className={`flex flex-col items-center justify-center rounded-2xl px-3 py-3 text-center transition-all cursor-pointer ${
                    active
                      ? idx === 0
                        ? 'gateway-pill-active-gold'
                        : 'gateway-pill-active-emerald'
                      : 'gateway-pill-idle'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="font-ui text-sm font-black" dir="ltr">
                      {idx === 0 ? '80%' : '37%–71%'}
                    </span>
                  </div>
                  <span className="mt-1 font-display text-[12.5px] font-bold leading-tight">
                    {pillar.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Animated Active Stream Detail Card */}
          <AnimatePresence mode="wait">
            {(() => {
              const activePillar = er.pillars[mobileStreamIdx];
              const ActiveIcon = PILLAR_ICONS[mobileStreamIdx];
              const isRetail = mobileStreamIdx === 0;
              return (
                <motion.div
                  key={mobileStreamIdx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className={`${
                    isRetail ? 'bento-gold-card' : 'glass-emerald'
                  } rounded-3xl p-5`}
                >
                  <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isRetail
                          ? 'border-[#DFB963]/35 bg-[#DFB963]/14 text-[#F4DC96]'
                          : 'border-[#1BC48E]/35 bg-[#1BC48E]/14 text-[#28D49E]'
                      }`}
                    >
                      <ActiveIcon className="h-5 w-5" />
                    </div>
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 font-ui text-[11px] font-bold ${
                        isRetail
                          ? 'border-[#1BC48E]/38 bg-[#1BC48E]/14 text-[#28D49E]'
                          : 'border-[#DFB963]/38 bg-[#DFB963]/14 text-[#F4DC96]'
                      }`}
                    >
                      {activePillar.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#F6F2E9]">
                    {activePillar.title}
                  </h3>
                  <p className="mt-2 font-body text-[14px] leading-[1.85] text-[#D7E5DE]">
                    {activePillar.desc}
                  </p>
                </motion.div>
              );
            })()}
          </AnimatePresence>

          {/* Compact Paired Cards for Incentives & Mutual Benefit on Mobile */}
          <div className="space-y-3 pt-1">
            {er.pillars.slice(2).map((pillar, offsetIdx) => {
              const idx = offsetIdx + 2;
              const Icon = PILLAR_ICONS[idx];
              const isEmerald = idx === 3;
              return (
                <div key={pillar.title} className="glass-emerald rounded-2xl p-4">
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isEmerald
                          ? 'border-[#1BC48E]/30 bg-[#1BC48E]/14 text-[#28D49E]'
                          : 'border-[#DFB963]/34 bg-[#DFB963]/14 text-[#F4DC96]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-[#F6F2E9]">
                          {pillar.title}
                        </h3>
                        <span className="bento-sub-pill rounded-full px-2.5 py-0.5 font-ui text-[10px] font-bold text-[#C8DBD2]">
                          {pillar.badge}
                        </span>
                      </div>
                      <p className="mt-1.5 font-body text-[13.5px] leading-[1.78] text-[#D7E5DE]">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* DESKTOP & TABLET (>= md): Symmetrical 2x2 Editorial Pillar Grid */}
        <div className="mb-12 hidden grid-cols-1 gap-4 sm:gap-5 md:grid md:grid-cols-2">
          {er.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            const isPrimaryGoldCard = idx === 0;
            const isEmeraldAccent = idx === 1 || idx === 3;

            const badgeClass =
              idx === 0
                ? 'border-[#1BC48E]/38 bg-[#1BC48E]/14 text-[#28D49E]'
                : idx === 1
                  ? 'border-[#DFB963]/38 bg-[#DFB963]/14 text-[#F4DC96]'
                  : 'bento-sub-pill text-[#C8DBD2]';

            const iconBoxClass = isEmeraldAccent
              ? 'border-[#1BC48E]/30 bg-[#1BC48E]/14 text-[#28D49E]'
              : 'border-[#DFB963]/34 bg-[#DFB963]/14 text-[#F4DC96]';

            return (
              <Reveal key={pillar.title} delay={idx * 0.06}>
                <TiltCard
                  className={`${
                    isPrimaryGoldCard ? 'bento-gold-card' : 'glass-emerald'
                  } h-full rounded-3xl p-6 sm:p-7`}
                >
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${iconBoxClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`inline-flex items-center rounded-full border px-3.5 py-1 font-ui text-xs font-bold ${badgeClass}`}
                    >
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold leading-snug text-[#F6F2E9] sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 font-body text-[15px] leading-[1.85] text-[#D7E5DE] sm:text-[15.5px]">
                    {pillar.desc}
                  </p>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive USD ($) 80% Retail Profit Simulator with Product Tabs + 2 Sliders + Rolling Digits */}
        <Reveal delay={0.1} className="relative">
          <div
            aria-hidden="true"
            className="animate-luxury-breathe pointer-events-none absolute -inset-5 -z-10 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_center,rgba(27,196,142,0.14),rgba(223,185,99,0.11)_50%,transparent_74%)]"
          />
          <div className="glass-emerald-strong rounded-3xl p-4 sm:p-8 md:p-10">
            <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#1BC48E]/30 bg-[#03130E]/75 px-3.5 py-1 font-ui text-xs font-semibold text-[#28D49E]">
                  <Calculator className="h-3.5 w-3.5" />
                  <span>{er.calcBadge}</span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#F6F2E9] sm:text-3xl">
                  {er.calcTitle}
                </h3>
                <p className="mt-2 font-body text-[14.5px] leading-[1.8] text-[#C8DBD2] sm:text-[15.5px]">
                  {er.calcDescBeforePct}{' '}
                  <strong className="text-[#F6F2E9]" dir="ltr">
                    {buyerRatePct.toFixed(1)}%
                  </strong>{' '}
                  {er.calcDescBetween}{' '}
                  <strong className="text-[#F4DC96]" dir="ltr">
                    ${activeProduct.profitPerOrder}
                  </strong>{' '}
                  {er.calcDescAfterProfit}
                </p>

                {/* 3 Official Product Presets (80% Retail Profit per Order) */}
                <div className="mt-5">
                  <span className="mb-2 block font-ui text-xs font-semibold text-[#A4BCB2]">
                    {er.calcProductLabel}
                  </span>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {er.calcProducts.map((prod, idx) => {
                      const active = productIdx === idx;
                      return (
                        <button
                          key={prod.id}
                          type="button"
                          onClick={() => {
                            triggerHaptic(8);
                            setProductIdx(idx);
                          }}
                          className={`rounded-xl px-3 py-2.5 text-center transition-all cursor-pointer ${
                            active ? 'gateway-pill-active-gold' : 'gateway-pill-idle'
                          }`}
                        >
                          <span className="block font-ui text-xs font-bold">{prod.name}</span>
                          <span
                            className="mt-0.5 block font-ui text-[10.5px] font-semibold opacity-85"
                            dir="ltr"
                          >
                            {prod.profitLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Slider 1: Audience Size + Slider 2: Monthly Buyer Conversion Rate */}
                <div className="mt-5 space-y-5 rounded-2xl border border-[#DFB963]/18 bg-[#03130E]/75 p-5">
                  {/* Audience Slider */}
                  <div>
                    <div className="mb-2.5 flex items-center justify-between gap-3">
                      <span className="font-ui text-sm font-semibold text-[#D7E5DE]">
                        {er.audienceLabel}
                      </span>
                      <div className="flex items-baseline gap-1.5">
                        <RollingNumber
                          value={followers}
                          className="font-ui text-2xl font-extrabold sm:text-3xl"
                          digitClassName="text-gold-gradient"
                        />
                        <span className="font-ui text-xs font-medium text-[#A4BCB2]">
                          {er.followersUnit}
                        </span>
                      </div>
                    </div>

                    <input
                      type="range"
                      dir={isRtl ? 'rtl' : 'ltr'}
                      data-cursor-label={isRtl ? 'اسحب' : 'Slide'}
                      min={10000}
                      max={500000}
                      step={5000}
                      value={followers}
                      aria-label={er.sliderAria}
                      onChange={(e) => {
                        setFollowers(Number(e.target.value));
                        triggerHaptic(6);
                      }}
                      style={{
                        background: `linear-gradient(${fillDir}, #1BC48E 0%, #DFB963 ${sliderPct}%, rgba(246, 242, 233, 0.14) ${sliderPct}%, rgba(246, 242, 233, 0.14) 100%)`,
                      }}
                      className="luxury-slider"
                    />

                    <div
                      dir={isRtl ? 'rtl' : 'ltr'}
                      className="mt-2.5 flex items-center justify-between font-ui text-xs text-[#A4BCB2]"
                    >
                      {PRESET_FOLLOWERS.map((val) => {
                        const isSelected = followers === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => {
                              setFollowers(val);
                              triggerHaptic(8);
                            }}
                            className={`rounded-md px-1.5 py-0.5 tabular-nums transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#DFB963]/20 font-bold text-[#F4DC96]'
                                : 'hover:text-[#F6F2E9]'
                            }`}
                            dir="ltr"
                          >
                            {val.toLocaleString('en-US')}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Buyer Conversion Rate Slider (0.1% - 3.0%) */}
                  <div className="border-t border-[#DFB963]/14 pt-4">
                    <div className="mb-2.5 flex items-center justify-between gap-3">
                      <span className="font-ui text-xs font-semibold text-[#D7E5DE] sm:text-sm">
                        {er.buyerRateLabel}
                      </span>
                      <div className="flex items-baseline gap-1.5">
                        <span
                          className="font-ui text-lg font-extrabold text-[#28D49E] tabular-nums sm:text-xl"
                          dir="ltr"
                        >
                          {buyerRatePct.toFixed(1)}%
                        </span>
                        <span className="font-ui text-[11px] text-[#A4BCB2]">
                          {er.buyerRateUnit}
                        </span>
                      </div>
                    </div>

                    <input
                      type="range"
                      dir={isRtl ? 'rtl' : 'ltr'}
                      data-cursor-label={isRtl ? 'اسحب' : 'Slide'}
                      min={0.1}
                      max={3.0}
                      step={0.1}
                      value={buyerRatePct}
                      aria-label={er.buyerRateLabel}
                      onChange={(e) => {
                        setBuyerRatePct(Number(e.target.value));
                        triggerHaptic(6);
                      }}
                      style={{
                        background: `linear-gradient(${fillDir}, #28D49E 0%, #DFB963 ${rateSliderPct}%, rgba(246, 242, 233, 0.14) ${rateSliderPct}%, rgba(246, 242, 233, 0.14) 100%)`,
                      }}
                      className="luxury-slider"
                    />

                    <div
                      dir={isRtl ? 'rtl' : 'ltr'}
                      className="mt-2.5 flex items-center justify-between font-ui text-xs text-[#A4BCB2]"
                    >
                      {PRESET_RATES.map((rate) => {
                        const isSelected = Math.abs(buyerRatePct - rate) < 0.05;
                        return (
                          <button
                            key={rate}
                            type="button"
                            onClick={() => {
                              setBuyerRatePct(rate);
                              triggerHaptic(8);
                            }}
                            className={`rounded-md px-1.5 py-0.5 tabular-nums transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#1BC48E]/20 font-bold text-[#28D49E]'
                                : 'hover:text-[#F6F2E9]'
                            }`}
                            dir="ltr"
                          >
                            {rate.toFixed(1)}%
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[#DFB963]/28 bg-gradient-to-b from-[#082B20]/90 to-[#03130E]/95 p-6">
                  <div className="border-b border-[#DFB963]/14 pb-4">
                    <p className="font-ui text-xs text-[#A4BCB2]">{er.monthlyEstimateLabel}</p>
                    <div className="mt-1">
                      <RollingNumber
                        value={monthlyUsd}
                        prefix="$"
                        className="font-ui text-4xl font-extrabold sm:text-5xl"
                        digitClassName="text-gold-gradient"
                      />
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-[#DFB963]/14 bg-[#03130E]/75 p-3.5">
                      <p className="font-ui text-[11px] text-[#A4BCB2]">{er.monthlyBuyersLabel}</p>
                      <div className="mt-1">
                        <RollingNumber
                          value={estimatedBuyers}
                          className="font-ui text-lg font-bold"
                          digitClassName="text-[#28D49E]"
                        />
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#DFB963]/14 bg-[#03130E]/75 p-3.5">
                      <p className="font-ui text-[11px] text-[#A4BCB2]">{er.annualEstimateLabel}</p>
                      <div className="mt-1">
                        <RollingNumber
                          value={annualUsd}
                          prefix="$"
                          className="font-ui text-lg font-bold"
                          digitClassName="text-[#F6F2E9]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl border border-[#1BC48E]/25 bg-[#1BC48E]/10 px-3.5 py-2.5 font-body text-[12px] leading-relaxed text-[#DCE7E1]">
                    <span className="font-ui font-bold text-[#28D49E]">+ </span>
                    {er.calcTeamBonusNote}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#DFB963]/14 bg-[#03130E]/65 p-4 text-xs leading-relaxed text-[#A4BCB2]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB963]" />
              <p>
                <strong className="text-[#E3ECE8]">{er.disclaimerStrong}</strong> {er.disclaimerBody}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
