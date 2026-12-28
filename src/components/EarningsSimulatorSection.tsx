import { useState } from 'react';
import {
  ShoppingBag,
  Network,
  Crown,
  Handshake,
  Calculator,
  Info,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { TiltCard } from './TiltCard';
import { Reveal } from './Reveal';
import { RollingNumber } from './RollingNumber';
import { triggerHaptic } from '../utils/haptics';

const PILLAR_ICONS = [ShoppingBag, Network, Crown, Handshake];
const PRESET_FOLLOWERS = [10000, 100000, 250000, 500000];

export function EarningsSimulatorSection() {
  const { t, isRtl } = useLanguage();
  const er = t.earnings;
  const [followers, setFollowers] = useState(50000);

  // Approved formula: 0.5% monthly buyers × $3 average retail profit
  const estimatedBuyers = Math.round(followers * 0.005);
  const monthlyUsd = Math.round(estimatedBuyers * 3);
  const annualUsd = monthlyUsd * 12;
  const sliderPct = ((followers - 10000) / (500000 - 10000)) * 100;
  const fillDir = isRtl ? 'to left' : 'to right';

  return (
    <section
      id="earnings"
      className="relative overflow-x-clip border-t border-[#DFB963]/14 bg-[#051C14] py-14 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-6xl 2xl:max-w-[1380px] px-4 sm:px-6">
        <Reveal className="mb-9 grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DFB963]/28 bg-[#03130E]/80 px-3.5 py-1">
              <span className="font-ui text-[11px] font-bold text-[#DFB963]" dir="ltr">
                04
              </span>
              <span className="h-3 w-[1px] bg-[#DFB963]/30" />
              <span className="font-ui text-xs font-medium text-[#C8DBD2]">{er.sectionLabel}</span>
            </div>
            <h2 className="font-display text-2xl font-bold leading-tight text-[#F6F2E9] sm:text-4xl lg:text-[42px]">
              {er.titlePrefix} <span className="text-gold-gradient">{er.titleHighlight}</span>
            </h2>
            <p className="mt-3 max-w-2xl font-body text-[15.5px] leading-[1.85] text-[#C8DBD2] sm:text-[17px]">
              <strong className="text-[#F6F2E9]">{er.leadStrong}</strong> {er.leadRest}
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="luxury-border-glow">
              <div className="luxury-border-inner gold-shimmer-sweep overflow-hidden bg-gradient-to-bl from-[#0E7C5B]/35 via-[#062018] to-[#03130E] p-6 text-center">
                <Sparkles className="mx-auto mb-2 h-5 w-5 text-[#F4DC96]" />
                <p className="font-ui text-xs font-semibold text-[#C8DBD2]">{er.commissionSub}</p>
                <p
                  className="mt-1 font-ui text-4xl font-extrabold text-gold-gradient sm:text-5xl"
                  dir="ltr"
                >
                  37%
                </p>
                <p className="mt-1.5 font-ui text-sm font-bold text-[#F6F2E9]">
                  {er.commissionLabel}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {er.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <Reveal key={pillar.title} delay={idx * 0.06}>
                <TiltCard className="glass-emerald h-full rounded-2xl p-5">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFB963]/24 bg-[#03130E]/80 text-[#F4DC96]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-[#1BC48E]/30 bg-[#0A3024]/80 px-2.5 py-0.5 font-ui text-[10px] font-semibold text-[#28D49E]">
                      {pillar.badge}
                    </span>
                  </div>
                  <h3 className="font-ui text-base font-bold text-[#F6F2E9]">{pillar.title}</h3>
                  <p className="mt-2 font-body text-[14.5px] leading-[1.8] text-[#D7E5DE] sm:text-[15.5px]">
                    {pillar.desc}
                  </p>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive USD ($) Income Simulator with GPU-Safe Breathing Ambient Aura */}
        <Reveal delay={0.1} className="relative">
          <div
            aria-hidden="true"
            className="animate-luxury-breathe pointer-events-none absolute -inset-5 -z-10 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_center,rgba(27,196,142,0.14),rgba(223,185,99,0.11)_50%,transparent_74%)]"
          />
          <div className="glass-emerald-strong rounded-3xl p-6 sm:p-8 md:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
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
                  0.5%
                </strong>{' '}
                {er.calcDescBetween}{' '}
                <strong className="text-[#F4DC96]" dir="ltr">
                  $3
                </strong>{' '}
                {er.calcDescAfterProfit}
              </p>

              <div className="mt-7 rounded-2xl border border-[#DFB963]/18 bg-[#03130E]/75 p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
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

                {/* Dynamically matched slider direction: RTL in Arabic, LTR in English */}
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
                  className="mt-3 flex items-center justify-between font-ui text-xs text-[#A4BCB2]"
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
