import {
  Sparkles,
  Sun,
  HeartPulse,
  Wand2,
  BookOpen,
  Film,
  Briefcase,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

const PROFILE_ICONS = [Sun, HeartPulse, Wand2, BookOpen, Film, Briefcase];

export function CreatorFitSection() {
  const { t } = useLanguage();

  return (
    <section
      id="creator-fit"
      className="relative overflow-hidden border-t border-[#DFB963]/14 bg-[#041711] py-12 sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-[#DFB963]/7 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl 2xl:max-w-[1380px] px-4 sm:px-6">
        <Reveal className="mb-7 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#1BC48E]/32 bg-[#062018]/85 px-3.5 py-1">
              <Sparkles className="h-3.5 w-3.5 text-[#28D49E]" />
              <span className="font-ui text-xs font-semibold text-[#F4DC96]">
                {t.creatorFit.badge}
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold leading-tight text-[#F6F2E9] sm:text-3xl md:text-4xl">
              {t.creatorFit.titlePrefix}{' '}
              <span className="text-gold-gradient">{t.creatorFit.titleHighlight}</span>
              {t.creatorFit.titleSuffix}
            </h2>
          </div>

          <p className="max-w-md font-body text-[14.5px] leading-[1.8] text-[#C8DBD2] sm:text-[15.5px]">
            {t.creatorFit.lead}
          </p>
        </Reveal>

        {/* Sleek Compact 2x3 / 3x2 Creator Archetypes Grid */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {t.creatorFit.profiles.map((item, idx) => {
            const Icon = PROFILE_ICONS[idx % PROFILE_ICONS.length];
            return (
              <Reveal key={item.title} delay={idx * 0.04}>
                <div className="glass-emerald flex h-full items-start gap-3.5 rounded-2xl p-4 transition-colors hover:border-[#DFB963]/38">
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
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
