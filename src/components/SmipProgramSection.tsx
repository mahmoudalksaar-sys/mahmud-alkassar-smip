import {
  Gift,
  Globe2,
  Headphones,
  HeartHandshake,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { TiltCard } from './TiltCard';
import { Reveal } from './Reveal';

export function SmipProgramSection() {
  const { t } = useLanguage();
  const s = t.smip;

  return (
    <section
      id="smip-program"
      className="relative overflow-x-clip border-t border-[#DFB963]/14 bg-[#051C14] py-14 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-6xl 2xl:max-w-[1380px] px-4 sm:px-6">
        <Reveal className="mb-10">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DFB963]/28 bg-[#03130E]/75 px-3.5 py-1">
            <span className="font-ui text-[11px] font-bold text-[#DFB963]" dir="ltr">
              02
            </span>
            <span className="h-3 w-[1px] bg-[#DFB963]/30" />
            <span className="font-ui text-xs font-medium text-[#C8DBD2]">{s.sectionLabel}</span>
          </div>
          <h2 className="font-display text-2xl font-bold leading-tight text-[#F6F2E9] sm:text-4xl lg:text-[42px]">
            {s.titlePrefix} <span className="text-gold-gradient">{s.titleHighlight}</span>
          </h2>
          <p className="mt-3 max-w-3xl font-body text-[15.5px] leading-[1.85] text-[#C8DBD2] sm:text-[17px]">
            {s.lead}
          </p>
        </Reveal>

        {/* Staggered 3-Row Editorial Bento Grid (Row 1: 5+7 | Row 2: 7+5 | Row 3: 12) */}
        <div className="space-y-5">
          {/* ROW 1: Free Join (5 cols, Gold Accent) + Ready Personal Storefront (7 cols) */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Card 1: 100% Free to Join */}
            <Reveal delay={0.04} className="lg:col-span-5">
              <TiltCard className="bento-gold-card flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#DFB963]/35 bg-[#DFB963]/14 text-[#F4DC96]">
                      <Gift className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center rounded-full border border-[#1BC48E]/35 bg-[#1BC48E]/14 px-3 py-1 font-ui text-xs font-bold text-[#28D49E]">
                      {s.forYouBadge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[#F6F2E9] sm:text-2xl">
                    {s.freeJoinTitle}
                  </h3>
                  <p className="mt-2.5 font-body text-[15px] leading-[1.85] text-[#D7E5DE]">
                    {s.freeJoinDesc}
                  </p>
                </div>

                <div className="bento-sub-pill mt-6 flex items-center gap-2.5 rounded-xl px-4 py-3">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#28D49E]" />
                  <span className="font-ui text-xs font-bold text-[#F4DC96] sm:text-[13px]">
                    {s.freeJoinPill}
                  </span>
                </div>
              </TiltCard>
            </Reveal>

            {/* Card 2: Your Ready Personal Storefront (Link in Bio) */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <TiltCard className="glass-emerald flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#1BC48E]/28 bg-[#03130E]/75 text-[#F6F2E9]">
                        <Globe2 className="h-5 w-5 text-[#28D49E]" />
                      </div>
                      <span className="inline-flex items-center rounded-full border border-[#1BC48E]/35 bg-[#1BC48E]/14 px-3 py-1 font-ui text-xs font-bold text-[#28D49E]">
                        {s.forYouBadge}
                      </span>
                    </div>

                    <span
                      dir="ltr"
                      className="inline-flex items-center rounded-full border border-[#DFB963]/38 bg-[#DFB963]/12 px-3.5 py-1 font-ui text-[11px] font-bold text-[#F4DC96]"
                    >
                      {s.zeroInventoryTag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[#F6F2E9] sm:text-2xl">
                    {s.storefrontTitle}
                  </h3>
                  <p className="mt-2.5 font-body text-[15px] leading-[1.85] text-[#D7E5DE]">
                    {s.storefrontDesc}
                  </p>
                </div>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
                  {s.storefrontPills.map((pill) => (
                    <div
                      key={pill}
                      className="bento-sub-pill flex items-center justify-center rounded-xl px-3.5 py-2.5 text-center font-ui text-xs font-bold text-[#F6F2E9]"
                    >
                      {pill}
                    </div>
                  ))}
                </div>
              </TiltCard>
            </Reveal>
          </div>

          {/* ROW 2: Full Support & Direct Mentorship (7 cols) + Core Values (5 cols) */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Card 3: Full Support & Direct Mentorship */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <TiltCard className="glass-emerald h-full rounded-3xl p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#1BC48E]/32 bg-[#1BC48E]/14 text-[#28D49E]">
                    <Headphones className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center rounded-full border border-[#1BC48E]/35 bg-[#1BC48E]/14 px-3 py-1 font-ui text-xs font-bold text-[#28D49E]">
                    {s.forYouBadge}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[#F6F2E9] sm:text-2xl">
                  {s.supportTitle}
                </h3>

                <ul className="mt-4 space-y-3">
                  {s.supportPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 font-body text-[14.5px] leading-[1.8] text-[#DCE7E1] sm:text-[15.5px]"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#DFB963]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>

            {/* Card 4: Honesty, Transparency & Responsibility */}
            <Reveal delay={0.14} className="lg:col-span-5">
              <TiltCard className="glass-emerald h-full rounded-3xl p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#DFB963]/32 bg-[#DFB963]/14 text-[#F4DC96]">
                    <HeartHandshake className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center rounded-full border border-[#DFB963]/38 bg-[#DFB963]/14 px-3 py-1 font-ui text-xs font-bold text-[#F4DC96]">
                    {s.valuesBadge}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[#F6F2E9] sm:text-2xl">
                  {s.valuesTitle}
                </h3>

                <ul className="mt-4 space-y-3">
                  {s.values.map((val) => (
                    <li
                      key={val.title}
                      className="flex items-start gap-2.5 font-body text-[14.5px] leading-[1.8] text-[#DCE7E1]"
                    >
                      <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-[#28D49E]" />
                      <span>
                        <strong className="font-ui font-bold text-[#F6F2E9]">
                          {val.title}:
                        </strong>{' '}
                        {val.desc}
                      </span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          </div>

          {/* ROW 3: Full-Width Markets & Eligibility Banner + Inset Special Track Box */}
          <Reveal delay={0.16}>
            <div className="bento-gold-card rounded-3xl p-6 sm:p-8">
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                {/* Markets + Official 50K+ SMIP Condition inside Royal Inner Frame (7 cols) */}
                <div className="lg:col-span-7">
                  <div className="bento-pilot-frame overflow-hidden rounded-2xl p-5 sm:p-6">
                    {/* Subtle Top Royal Gold-Emerald Shimmer Line */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-l from-[#1BC48E]/70 via-[#DFB963] to-transparent"
                    />

                    <div className="inline-flex items-center gap-2 rounded-full border border-[#DFB963]/32 bg-[#DFB963]/12 px-3 py-1 font-ui text-[11.5px] font-bold text-[#F4DC96]">
                      <MapPin className="h-3.5 w-3.5 text-[#DFB963]" />
                      <span>{s.marketsLabel}</span>
                    </div>

                    <h3 className="mt-3.5 text-balance font-display text-xl font-extrabold leading-[1.45] text-gold-gradient sm:text-2xl lg:text-[26px]">
                      {s.pilotHeadline}
                    </h3>

                    <p className="mt-3 font-body text-[14.5px] leading-[1.82] text-[#DCE7E1]">
                      {s.eligibilityNote}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#DFB963]/16 pt-4">
                      {s.markets.map((country) => (
                        <span
                          key={country}
                          className="bento-sub-pill inline-flex items-center rounded-full px-3.5 py-1.5 font-ui text-xs font-semibold text-[#E8E2D4]"
                        >
                          {country}
                        </span>
                      ))}
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1BC48E]/40 bg-[#1BC48E]/16 px-3.5 py-1.5 font-ui text-xs font-bold text-[#28D49E]">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>{s.comingSoonBadge}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Inset Emerald Special Track Box for <50K Creators (5 cols) */}
                <div className="lg:col-span-5">
                  <div className="bento-emerald-inset rounded-2xl p-5 sm:p-6">
                    <div className="inline-flex items-center gap-2 font-ui text-xs font-bold text-[#28D49E] sm:text-[13px]">
                      <Sparkles className="h-4 w-4 shrink-0 text-[#28D49E]" />
                      <span>{s.activeAccountsTitle}</span>
                    </div>
                    <p className="mt-2.5 font-body text-[14.5px] leading-[1.85] text-[#DCE7E1]">
                      {s.activeAccountsDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
