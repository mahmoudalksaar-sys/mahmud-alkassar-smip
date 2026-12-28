import { useState } from 'react';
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

        {/* Centered Signature Horizontal 37% Commission Feature Card */}
        <Reveal delay={0.05} className="mx-auto max-w-3xl">
          <div className="luxury-border-glow">
            <div className="luxury-border-inner bento-gold-card gold-shimmer-sweep overflow-hidden p-5 sm:p-7">
              <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:gap-7 sm:text-start">
                {/* Sculpted 37% Metric Jewel Tile */}
                <div className="earnings-jewel-box flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl shadow-[0_12px_28px_rgba(0,0,0,0.28)] sm:h-28 sm:w-28">
                  <span
                    className="font-ui text-3xl font-black leading-none text-gold-gradient sm:text-[34px]"
                    dir="ltr"
                  >
                    37%
                  </span>
                  <span className="mt-1.5 font-ui text-[11px] font-bold text-[#28D49E]">
                    {er.commissionUpTo}
                  </span>
                </div>

                {/* Official DXN Commission Copy */}
                <div className="min-w-0 flex-1">
                  <div className="inline-flex items-center gap-1.5 font-ui text-xs font-bold text-[#28D49E]">
                    <TrendingUp className="h-3.5 w-3.5 shrink-0" />
                    <span>{er.commissionSub}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-extrabold text-[#F6F2E9] sm:text-2xl">
                    {er.commissionLabel}
                  </h3>
                  <p className="mt-1.5 font-body text-[14px] leading-[1.8] text-[#D7E5DE] sm:text-[15px]">
                    {er.commissionDesc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Centered Architectural Dual-Branch Connector: "مصدران للأرباح بشروط مختلفة" */}
        <Reveal delay={0.08} className="my-6 flex flex-col items-center">
          <div className="bento-sub-pill inline-flex items-center gap-2 rounded-full px-5 py-1.5 shadow-[0_6px_20px_rgba(0,0,0,0.2)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DFB963]" />
            <span className="font-ui text-xs font-bold text-[#F4DC96] sm:text-[13px]">
              {er.twoStreamsBadge}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#28D49E]" />
          </div>

          {/* Sculpted Gold-to-Emerald Dual Branching Connector SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 260 40"
            className="mt-1 h-9 w-56 sm:h-10 sm:w-64"
            fill="none"
          >
            <defs>
              <linearGradient id="branchRightGold" x1="130" y1="0" x2="245" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#DFB963" />
                <stop offset="100%" stopColor="#F4DC96" stopOpacity="0.6" />
              </linearGradient>
              <linearGradient id="branchLeftEmerald" x1="130" y1="0" x2="15" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#DFB963" />
                <stop offset="100%" stopColor="#28D49E" stopOpacity="0.7" />
              </linearGradient>
            </defs>
            {/* Central vertical stem */}
            <path d="M 130 0 L 130 14" stroke="#DFB963" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.75" />
            {/* Right curve */}
            <path
              d="M 130 14 C 130 28, 180 26, 244 37"
              stroke="url(#branchRightGold)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Left curve */}
            <path
              d="M 130 14 C 130 28, 80 26, 16 37"
              stroke="url(#branchLeftEmerald)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Glowing Center Jewel Node */}
            <circle cx="130" cy="14" r="3.8" fill="#F4DC96" />
            <circle cx="130" cy="14" r="7" fill="#DFB963" fillOpacity="0.22" />
          </svg>
        </Reveal>

        {/* Symmetrical 2x2 Editorial Pillar Grid (Spacious, Readable & 3D Spotlight Tilt) */}
        <div className="mb-12 grid gap-5 md:grid-cols-2">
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

        {/* Interactive USD ($) Income Simulator with GPU-Safe Breathing Ambient Aura & Rolling Digits */}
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
