import { useRef, useState } from 'react';
import {
  Rocket,
  Clapperboard,
  Trophy,
  ShieldCheck,
  ExternalLink,
  Award,
  Globe2,
  FileText,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config';
import { useLanguage } from '../i18n/LanguageContext';
import { AnimatedCounter } from './AnimatedCounter';
import { DxnOfficialLogo } from './DxnOfficialLogo';
import { TiltCard } from './TiltCard';
import { Reveal } from './Reveal';
import { triggerHaptic } from '../utils/haptics';

const PHASE_ICONS = [Rocket, Clapperboard, Trophy];

export function RoadmapAboutSection() {
  const { t, isRtl } = useLanguage();
  const rm = t.roadmap;
  const roadmapCarouselRef = useRef<HTMLDivElement>(null);
  const [activePhase, setActivePhase] = useState(0);

  const handleRoadmapScroll = () => {
    const el = roadmapCarouselRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth || 300;
    const idx = Math.round(Math.abs(el.scrollLeft) / (cardWidth + 16));
    setActivePhase(Math.min(rm.phases.length - 1, Math.max(0, idx)));
  };

  const scrollToPhase = (idx: number) => {
    const el = roadmapCarouselRef.current;
    if (!el) return;
    const targetCard = el.children[idx] as HTMLElement | undefined;
    targetCard?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    setActivePhase(idx);
    triggerHaptic(10);
  };

  return (
    <section
      id="roadmap"
      className="relative overflow-x-clip border-t border-[#DFB963]/14 bg-[#03130E] py-14 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 h-96 w-96 rounded-full bg-[#1BC48E]/8 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl 2xl:max-w-[1380px] px-4 sm:px-6">
        <Reveal className="mb-9">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DFB963]/28 bg-[#062018]/80 px-3.5 py-1">
            <span className="font-ui text-[11px] font-bold text-[#DFB963]" dir="ltr">
              05
            </span>
            <span className="h-3 w-[1px] bg-[#DFB963]/30" />
            <span className="font-ui text-xs font-medium text-[#C8DBD2]">{rm.sectionLabel}</span>
          </div>
          <h2 className="font-display text-2xl font-bold leading-tight text-[#F6F2E9] sm:text-4xl lg:text-[42px]">
            {rm.titlePrefix}{' '}
            <span className="text-gold-gradient whitespace-nowrap">{rm.titleHighlight}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mb-12">
          <div
            ref={roadmapCarouselRef}
            onScroll={handleRoadmapScroll}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0"
          >
            {rm.phases.map((phase, idx) => {
              const Icon = PHASE_ICONS[idx % PHASE_ICONS.length];
              return (
                <div
                  key={phase.days}
                  className="w-[85vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink"
                >
                  <TiltCard className="glass-emerald rounded-3xl p-6">
                    <div className="mb-5 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#DFB963]/35 bg-[#DFB963]/14 px-3.5 py-1 font-ui text-xs font-bold text-[#F4DC96]">
                        {phase.days}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E7C5B]/25 text-[#28D49E]">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <p className="font-ui text-xs font-semibold text-[#28D49E]">{phase.tag}</p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#F6F2E9]">
                      {phase.title}
                    </h3>

                    <ul className="mt-4 space-y-2.5 border-t border-[#DFB963]/14 pt-4">
                      {phase.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 font-body text-[14.5px] leading-[1.8] text-[#DCE7E1] sm:text-[15.5px]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DFB963]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </TiltCard>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 md:hidden">
            {rm.phases.map((phase, idx) => (
              <button
                key={phase.days}
                type="button"
                aria-label={phase.days}
                onClick={() => scrollToPhase(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activePhase === idx
                    ? 'w-7 bg-gradient-to-l from-[#1BC48E] to-[#DFB963]'
                    : 'w-2 bg-[#DFB963]/30'
                }`}
              />
            ))}
          </div>
        </Reveal>

        {/* Part 2: About DXN */}
        <Reveal
          delay={0.1}
          className="glass-emerald-strong overflow-hidden rounded-3xl p-6 sm:p-8 md:p-10"
        >
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#DFB963]/16 pb-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 font-ui text-xs font-semibold text-[#28D49E]">
                  <Globe2 className="h-4 w-4" />
                  {rm.aboutBadge}
                </span>
                <span className="bento-sub-pill rounded-full px-3 py-0.5 font-ui text-[11px] font-bold text-[#F4DC96]">
                  {rm.aboutMotto}
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-[#F6F2E9] sm:text-3xl md:text-4xl">
                {rm.aboutHeadlinePrefix}{' '}
                <span className="text-gold-gradient">{rm.aboutHeadlineHighlight}</span>
              </h3>
            </div>
            <DxnOfficialLogo className="h-11 w-auto sm:h-12" />
          </div>

          <div className="space-y-7">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
              <div className="space-y-4 font-body text-[15.5px] leading-[1.9] text-[#E1EAE5] sm:text-[17px] lg:col-span-8">
                {isRtl ? (
                  <p>
                    {rm.aboutP1BeforeDxn} <strong className="text-[#F4DC96]">DXN</strong>{' '}
                    {rm.aboutP1Between} <strong className="text-[#F6F2E9]">1993</strong>{' '}
                    {rm.aboutP1AfterYear}{' '}
                    <strong className="text-[#28D49E]">{rm.aboutP1Reishi}</strong> {rm.aboutP1Rest}
                  </p>
                ) : (
                  <p>
                    {rm.aboutP1BeforeDxn} <strong className="text-[#F6F2E9]">1993</strong>
                    {rm.aboutP1AfterYear}{' '}
                    <strong className="text-[#28D49E]">{rm.aboutP1Reishi}</strong> {rm.aboutP1Rest}
                  </p>
                )}

                <p>
                  {rm.aboutP2BeforePhil}{' '}
                  <strong className="text-[#F4DC96]">{rm.aboutP2Phil}</strong> {rm.aboutP2Between}{' '}
                  <strong className="text-[#F6F2E9]">{rm.aboutP2Program}</strong> {rm.aboutP2Rest}
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={BRAND_CONFIG.certificatesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-royal-glass-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-[13.5px] font-bold"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>{rm.certificatesBtn}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={BRAND_CONFIG.awardsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-royal-glass-emerald inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-[13.5px] font-bold"
                  >
                    <Award className="h-4 w-4" />
                    <span>{rm.awardsBtn}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Quiet Luxury #5: Embossed Metallic ISO Quality Seals */}
              <div className="grid gap-3 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
                {rm.isoCerts.map((cert) => (
                  <div
                    key={cert.code}
                    className="metallic-iso-seal group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border border-[#DFB963]/32 px-4 py-3.5 transition-all hover:border-[#F4DC96]/60"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFB963]/45 bg-gradient-to-br from-[#DFB963]/22 via-[#0A3024] to-[#03130E] shadow-[inset_0_1px_4px_rgba(244,220,150,0.3)]">
                      <ShieldCheck className="h-5 w-5 text-[#F4DC96]" />
                    </div>
                    <div className={isRtl ? 'text-right' : 'text-left'}>
                      <span
                        className="block font-ui text-xs font-extrabold text-gold-gradient"
                        dir="ltr"
                      >
                        {cert.code}
                      </span>
                      <span className="mt-0.5 block font-body text-[12px] text-[#C8DBD2]">
                        {cert.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Unified Compact Horizontal Stat Strip (Avoids Visual Box Duplication with Store Showcase) */}
            <div className="grid grid-cols-2 divide-y divide-[#DFB963]/14 overflow-hidden rounded-2xl border border-[#DFB963]/22 bg-[#03130E]/78 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:rtl:divide-x-reverse">
              <div className="px-4 py-4 text-center">
                <p className="font-ui text-2xl font-extrabold text-gold-gradient sm:text-3xl">
                  <AnimatedCounter value={180} prefix="+" />
                </p>
                <p className="mt-1 font-ui text-[11px] font-semibold text-[#C8DBD2]">
                  {rm.counters.countriesLabel}
                </p>
              </div>
              <div className="px-4 py-4 text-center">
                <p className="font-ui text-2xl font-extrabold text-[#28D49E] sm:text-3xl">
                  <AnimatedCounter value={23} prefix="+" suffix="M" />
                </p>
                <p className="mt-1 font-ui text-[11px] font-semibold text-[#C8DBD2]">
                  {rm.counters.membersLabel}
                </p>
              </div>
              <div className="px-4 py-4 text-center">
                <p className="font-ui text-2xl font-extrabold text-[#F6F2E9] sm:text-3xl">
                  <AnimatedCounter value={743} />
                </p>
                <p className="mt-1 font-ui text-[11px] font-semibold text-[#C8DBD2]">
                  {rm.counters.globalSkusLabel}
                </p>
              </div>
              <div className="px-4 py-4 text-center">
                <p className="font-ui text-2xl font-extrabold text-gold-gradient sm:text-3xl">
                  <AnimatedCounter value={192} />
                </p>
                <p className="mt-1 font-ui text-[11px] font-semibold text-[#C8DBD2]">
                  {rm.counters.healthSkusLabel}
                </p>
              </div>
            </div>

            <div className="flex justify-center">
              <a
                href={BRAND_CONFIG.investorPresentationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#DFB963]/24 bg-[#03130E]/70 px-3.5 py-1.5 text-center font-body text-[11px] text-[#C8DBD2] transition-all hover:border-[#DFB963]/55 hover:text-[#F4DC96]"
              >
                <FileText className="h-3.5 w-3.5 shrink-0 text-[#DFB963]" />
                <span>{t.store.investorNote}</span>
                <span className="inline-flex items-center gap-1 font-ui font-bold text-[#F4DC96] underline decoration-[#DFB963]/50 underline-offset-4 group-hover:text-[#F7E5AE]">
                  <span>{t.store.investorSourceLinkLabel}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
