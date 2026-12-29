import {
  Sparkles,
  Sun,
  HeartPulse,
  Wand2,
  BookOpen,
  Film,
  Briefcase,
  FileText,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';
import { triggerHaptic } from '../utils/haptics';

const PROFILE_ICONS = [Sun, HeartPulse, Wand2, BookOpen, Film, Briefcase];

interface CreatorFitSectionProps {
  onOpenBrief: () => void;
}

export function CreatorFitSection({ onOpenBrief }: CreatorFitSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="creator-fit"
      className="relative overflow-x-clip border-t border-[#DFB963]/14 bg-[#041711] py-12 sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-[#DFB963]/7 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl 2xl:max-w-[1380px] px-4 sm:px-6">
        <Reveal className="mb-7 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1BC48E]/32 bg-[#062018]/85 px-3.5 py-1">
              <Sparkles className="h-3.5 w-3.5 text-[#28D49E]" />
              <span className="font-ui text-xs font-semibold text-[#F4DC96]">
                {t.creatorFit.badge}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(10);
                onOpenBrief();
              }}
              className="bento-sub-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-ui text-xs font-bold text-[#F4DC96] transition-all hover:border-[#DFB963]/60 hover:brightness-110 cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5 text-[#28D49E]" />
              <span>{t.floating.briefTriggerBtn}</span>
            </button>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold leading-tight text-[#F6F2E9] sm:text-3xl lg:text-[40px]">
              {t.creatorFit.titlePrefix}{' '}
              <span className="text-gold-gradient">{t.creatorFit.titleHighlight}</span>
              {t.creatorFit.titleSuffix}
            </h2>
          </div>

          <p className="max-w-3xl font-body text-[14.5px] leading-[1.8] text-[#C8DBD2] sm:text-[16px]">
            {t.creatorFit.lead}
          </p>
        </Reveal>

        {/* Sleek Compact 2x3 / 3x2 Creator Archetypes 3D TiltCards Grid */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {t.creatorFit.profiles.map((item, idx) => {
            const Icon = PROFILE_ICONS[idx % PROFILE_ICONS.length];
            return (
              <Reveal key={item.title} delay={idx * 0.04}>
                <TiltCard className="glass-emerald h-full rounded-2xl p-4 sm:p-5">
                  <div className="flex h-full items-start gap-3.5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#DFB963]/24 bg-[#03130E]/85 text-[#F4DC96]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-ui text-sm font-bold text-[#F6F2E9] sm:text-[15px]">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-body text-[13.5px] leading-[1.7] text-[#C8DBD2]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
