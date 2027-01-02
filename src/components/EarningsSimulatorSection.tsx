import { useEffect, useState } from 'react';
import {
  Check,
  Coins,
  Calculator,
  Info,
  TrendingUp,
  X,
  ZoomIn,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { TiltCard } from './TiltCard';
import { Reveal } from './Reveal';
import { RollingNumber } from './RollingNumber';
import { SmoothImage } from './SmoothImage';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import { triggerHaptic } from '../utils/haptics';

const PRESET_FOLLOWERS = [10000, 100000, 250000, 500000];
const PRESET_RATES = [0.5, 1.0, 2.0, 3.0];

export function EarningsSimulatorSection() {
  const { t, isRtl } = useLanguage();
  const er = t.earnings;
  const [followers, setFollowers] = useState(50000);
  const [buyerRatePct, setBuyerRatePct] = useState(0.5);
  const [productIdx, setProductIdx] = useState(0);
  const [planZoomOpen, setPlanZoomOpen] = useState(false);

  useLockBodyScroll(planZoomOpen);

  useEffect(() => {
    if (!planZoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPlanZoomOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [planZoomOpen]);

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
        {/* Top Editorial 2-Column Split: Header + 37% Callout (Start) | 4 Official Pillars (End) */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Start Column (Right in RTL, Left in LTR): Header + 37% Commission Callout */}
          <Reveal className="lg:col-span-5">
            <div className="mb-3 inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[1px] w-6 bg-[#DFB963]/70" />
              <span className="font-ui text-xs font-semibold text-[#DFB963]">
                {er.sectionLabel}
              </span>
            </div>

            <h2 className="font-display text-3xl font-extrabold leading-[1.22] text-[#F6F2E9] sm:text-4xl lg:text-[42px]">
              <span className="block">{er.titlePrefix}</span>
              <span className="mt-1 block text-[#E5C375]">{er.titleHighlight}</span>
            </h2>

            <p className="mt-4 font-body text-[15px] leading-[1.88] text-[#C8DBD2] sm:text-[16.5px]">
              {er.leadParagraph}
            </p>

            {/* Signature 37% Commission Callout Box in Royal Emerald & Gold */}
            <TiltCard className="mt-7 rounded-[1.55rem]">
              <div className="luxury-border-glow">
                <div className="luxury-border-inner bento-gold-card gold-shimmer-sweep p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-lg font-extrabold leading-snug text-[#F6F2E9] sm:text-xl">
                        {er.commissionLabel}
                      </h3>
                      <p className="mt-1.5 font-body text-[13.5px] leading-[1.78] text-[#C8DBD2]">
                        {er.commissionDesc}
                      </p>
                    </div>

                    <div className="earnings-jewel-box flex h-[86px] w-[104px] shrink-0 flex-col items-center justify-center rounded-2xl px-2.5 sm:h-[94px] sm:w-[114px]">
                      <span
                        className="font-ui text-3xl font-black leading-none text-gold-gradient sm:text-[36px]"
                        dir="ltr"
                      >
                        71%
                      </span>
                      <span className="mt-1 font-ui text-[10px] font-bold text-[#28D49E]">
                        {er.commissionUpTo}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          {/* End Column (Left in RTL, Right in LTR): 4 Separate 3D TiltCard Official Pillars */}
          <div className="grid grid-cols-1 gap-4 lg:col-span-7">
            {er.pillars.map((pillar, idx) => {
              const isEmeraldCheck = idx % 2 === 0;
              return (
                <Reveal key={pillar.title} delay={0.05 + idx * 0.05}>
                  <TiltCard
                    className={`rounded-2xl p-5 sm:p-6 ${
                      isEmeraldCheck ? 'glass-emerald-strong' : 'bento-gold-card'
                    }`}
                  >
                    <div className="flex items-start gap-3.5 sm:gap-4">
                      <div
                        aria-hidden="true"
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                          isEmeraldCheck
                            ? 'border-[#1BC48E]/42 bg-[#1BC48E]/14 text-[#28D49E]'
                            : 'border-[#DFB963]/42 bg-[#DFB963]/14 text-[#F4DC96]'
                        }`}
                      >
                        <Check className="h-4 w-4" strokeWidth={2.6} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display text-lg font-extrabold leading-snug text-[#F6F2E9] sm:text-[19px]">
                            {pillar.title}
                          </h3>
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-ui text-[10.5px] font-bold ${
                              idx === 0
                                ? 'border-[#1BC48E]/36 bg-[#1BC48E]/12 text-[#28D49E]'
                                : idx === 1
                                  ? 'border-[#DFB963]/36 bg-[#DFB963]/12 text-[#F4DC96]'
                                  : 'bento-sub-pill text-[#C8DBD2]'
                            }`}
                          >
                            {pillar.badge}
                          </span>
                        </div>

                        <p className="mt-2 font-body text-[14.5px] leading-[1.85] text-[#D7E5DE] sm:text-[15px]">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Dedicated 2-Card Stream Comparison: "مصدران للأرباح بشروط مختلفة" */}
        <Reveal delay={0.1} className="mt-12 sm:mt-14">
          <div className="mb-6 text-center">
            <h3 className="font-display text-xl font-extrabold text-[#F6F2E9] sm:text-2xl lg:text-[26px]">
              {er.twoStreamsHeading}
            </h3>
            <div
              aria-hidden="true"
              className="mx-auto mt-2.5 flex items-center justify-center gap-2"
            >
              <span className="h-[1.5px] w-10 rounded-full bg-gradient-to-l from-[#DFB963] to-transparent" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#DFB963]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#28D49E]" />
              <span className="h-[1.5px] w-10 rounded-full bg-gradient-to-r from-[#28D49E] to-transparent" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Stream Card 1 (Start): Retail Profit via Personal Link — دون شرط 100 PV */}
            <TiltCard className="earnings-stream-light-card h-full rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="font-ui text-xs font-bold text-[#28D49E] sm:text-[13px]">
                  {er.streamCards.retail.label}
                </span>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1BC48E]/34 bg-[#1BC48E]/14 text-[#28D49E]">
                  <Coins className="h-5 w-5" />
                </div>
              </div>

              <p className="mt-4 font-display text-2xl font-extrabold leading-tight text-[#F6F2E9] sm:text-3xl">
                {er.streamCards.retail.headline}
              </p>

              <p className="mt-3 font-body text-[14.5px] leading-[1.85] text-[#D7E5DE] sm:text-[15.5px]">
                {er.streamCards.retail.desc}
              </p>
            </TiltCard>

            {/* Stream Card 2 (End): Regular Marketing Plan Commissions — 100 PV شهرياً */}
            <TiltCard className="earnings-stream-rich-card h-full rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="earnings-rich-label font-ui text-xs font-bold sm:text-[13px]">
                  {er.streamCards.plan.label}
                </span>
                <div className="earnings-rich-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DFB963]/42 bg-[#DFB963]/16 text-[#F4DC96]">
                  <TrendingUp className="h-5 w-5" />
                </div>
              </div>

              <p className="earnings-rich-headline mt-4 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                {er.streamCards.plan.headline}
              </p>

              <p className="earnings-rich-desc mt-3 font-body text-[14.5px] leading-[1.85] sm:text-[15.5px]">
                {er.streamCards.plan.desc}
              </p>
            </TiltCard>
          </div>
        </Reveal>

        {/* Official DXN Financial & Compensation Plan Visual Breakdown (up to 71% at Crown Ambassador) */}
        <Reveal delay={0.11} className="mt-12 sm:mt-14">
          <div className="luxury-border-glow rounded-[1.85rem]">
            <div className="luxury-border-inner glass-emerald-strong rounded-[1.8rem] p-4 sm:p-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-ui text-xs font-bold text-[#28D49E]">
                    {isRtl
                      ? 'توضيح رسمي • الخطة المالية لشركة DXN'
                      : 'Official Breakdown • DXN Financial Plan'}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-extrabold text-[#F6F2E9] sm:text-2xl">
                    {isRtl
                      ? 'تفاصيل العلاوات والحوافز حتى 71% عند رتبة السفير الملكي (Crown Ambassador)'
                      : 'Bonuses & Incentives Breakdown — Up to 71% at Crown Ambassador'}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(8);
                    setPlanZoomOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DFB963]/45 bg-[#041A13]/85 px-3.5 py-1.5 font-ui text-xs font-bold text-[#F4DC96] transition hover:border-[#F4DC96] hover:bg-[#082B20] cursor-pointer"
                >
                  <ZoomIn className="h-3.5 w-3.5 text-[#28D49E]" />
                  <span>{isRtl ? 'تكبير الصورة' : 'Zoom Chart'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  triggerHaptic(8);
                  setPlanZoomOpen(true);
                }}
                aria-label={isRtl ? 'تكبير صورة الخطة المالية لشركة DXN' : 'Enlarge DXN Financial Plan chart'}
                className="group relative block w-full overflow-hidden rounded-2xl border border-[#DFB963]/32 bg-white p-2 shadow-[0_18px_46px_rgba(3,19,14,0.45)] transition-transform duration-300 hover:scale-[1.005] cursor-zoom-in sm:p-3"
              >
                <SmoothImage
                  src="/products/dxn-marketing-plan.webp"
                  alt={
                    isRtl
                      ? 'مقدمة عن المكافأة والخطة التسويقية والمالية لشركة DXN — حتى 71% عند رتبة السفير الملكي Crown Ambassador'
                      : 'Official DXN Marketing & Compensation Plan — up to 71% upon reaching Crown Ambassador'
                  }
                  className="h-auto w-full rounded-xl object-contain"
                />
                <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#DFB963]/55 bg-[#03130E]/88 px-3 py-1 font-ui text-[11px] font-bold text-[#F4DC96] opacity-90 shadow-lg backdrop-blur-md transition group-hover:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5 text-[#28D49E]" />
                  <span>{isRtl ? 'اضغط للتكبير' : 'Tap to zoom'}</span>
                </span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Interactive USD ($) Illustrative Retail Profit Simulator */}
        <Reveal delay={0.12} className="relative mt-12">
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

                {/* 3 Official Product Presets */}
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

      {/* Fullscreen Lightbox Modal for Official DXN Financial Plan Chart */}
      {planZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isRtl ? 'عرض الخطة المالية لشركة DXN' : 'DXN Financial Plan Full View'}
          onClick={() => setPlanZoomOpen(false)}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#020B08]/92 p-3 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92dvh] w-full max-w-5xl overflow-auto rounded-2xl border border-[#DFB963]/45 bg-white p-2 shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:p-3"
          >
            <button
              type="button"
              onClick={() => setPlanZoomOpen(false)}
              aria-label={isRtl ? 'إغلاق' : 'Close'}
              className="fixed right-4 top-4 z-[130] flex h-10 w-10 items-center justify-center rounded-full border border-[#DFB963]/55 bg-[#041A13]/92 text-[#F4DC96] shadow-xl transition hover:border-[#F4DC96] hover:bg-[#082B20] cursor-pointer sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src="/products/dxn-marketing-plan.webp"
              alt={
                isRtl
                  ? 'الخطة التسويقية والمالية الرسمية لشركة DXN — حتى 71% عند رتبة السفير الملكي Crown Ambassador'
                  : 'Official DXN Financial Plan — up to 71% at Crown Ambassador'
              }
              className="h-auto w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
