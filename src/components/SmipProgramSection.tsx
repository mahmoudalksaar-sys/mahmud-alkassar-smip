import {
  Gift,
  Store,
  BarChart3,
  Globe2,
  Award,
  UserCheck,
  ShieldCheck,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { TiltCard } from './TiltCard';
import { Reveal } from './Reveal';

const BENEFIT_ICONS = [Gift, Store, BarChart3, Award, UserCheck];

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
        <Reveal className="mb-9">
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

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 font-ui text-sm font-bold text-[#28D49E]">
              <Sparkles className="h-4 w-4" />
              <span>{s.whatYouGetLabel}</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {s.whatYouGet.map((item, idx) => {
                const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
                const isWide = idx === s.whatYouGet.length - 1;
                return (
                  <div key={item.title} className={isWide ? 'sm:col-span-2' : ''}>
                    <TiltCard className="glass-emerald rounded-2xl p-5">
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFB963]/25 bg-[#03130E]/80 text-[#F4DC96]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-ui text-base font-bold text-[#F6F2E9]">{item.title}</h3>
                      <p className="mt-2 font-body text-[14.5px] leading-[1.8] text-[#D7E5DE] sm:text-[15.5px]">
                        {item.desc}
                      </p>
                    </TiltCard>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.14} className="flex flex-col gap-6 lg:col-span-5">
            <div className="glass-emerald-strong rounded-3xl p-6">
              <div className="mb-4 flex items-center gap-2 font-ui text-sm font-bold text-[#F4DC96]">
                <ShieldCheck className="h-4 w-4 text-[#DFB963]" />
                <span>{s.valuesLabel}</span>
              </div>
              <div className="space-y-3.5">
                {s.values.map((val, i) => (
                  <div
                    key={val.title}
                    className="flex items-start gap-3 rounded-2xl border border-[#DFB963]/14 bg-[#03130E]/65 p-3.5"
                  >
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#DFB963]/15 font-ui text-xs font-bold text-[#F4DC96]"
                      dir="ltr"
                    >
                      0{i + 1}
                    </span>
                    <div>
                      <h4 className="font-ui text-sm font-bold text-[#F6F2E9]">{val.title}</h4>
                      <p className="mt-1 font-body text-[14px] leading-[1.8] text-[#C8DBD2]">
                        {val.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-emerald rounded-3xl p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-ui text-sm font-bold text-[#F6F2E9]">
                  <Globe2 className="h-4 w-4 text-[#28D49E]" />
                  <span>{s.marketsLabel}</span>
                </div>
                <span className="rounded-full border border-[#DFB963]/35 bg-[#DFB963]/12 px-3 py-0.5 font-ui text-[11px] font-bold text-[#F4DC96]">
                  {s.comingSoonBadge}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {s.markets.map((country) => (
                  <span
                    key={country}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#1BC48E]/28 bg-[#03130E]/75 px-3.5 py-1.5 font-ui text-xs font-medium text-[#E3ECE8]"
                  >
                    <MapPin className="h-3 w-3 text-[#28D49E]" />
                    {country}
                  </span>
                ))}
              </div>

              {/* Track 1: Official SMIP 50,000+ Followers Condition */}
              <div className="mt-5 rounded-2xl border border-[#DFB963]/35 bg-[#DFB963]/10 p-4">
                <p className="font-ui text-xs font-bold text-[#F4DC96]">{s.eligibilityTitle}</p>
                <p className="mt-1.5 font-body text-[14px] leading-[1.8] text-[#E3ECE8]">
                  {s.eligibilityDesc}
                </p>
              </div>

              {/* Track 2: Dedicated Specialized Training Track for Under 50K Creators */}
              <div className="mt-3 rounded-2xl border border-[#1BC48E]/28 bg-gradient-to-l from-[#0E7C5B]/22 to-[#03130E]/65 p-4">
                <p className="font-ui text-xs font-bold text-[#28D49E]">{s.activeAccountsTitle}</p>
                <p className="mt-1.5 font-body text-[14px] leading-[1.8] text-[#D7E5DE]">
                  {s.activeAccountsDesc}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
