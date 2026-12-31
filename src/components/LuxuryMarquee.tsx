import { useLanguage } from '../i18n/LanguageContext';

export function LuxuryMarquee() {
  const { t, isRtl } = useLanguage();

  return (
    <div
      dir="ltr"
      aria-label={t.marquee.ariaLabel}
      className="marquee-wrapper relative overflow-hidden rounded-t-[28px] border-y border-[#DFB963]/20 bg-gradient-to-r from-[#03130E] via-[#07261C] to-[#03130E] py-3.5 sm:rounded-t-[40px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[#03130E] to-transparent sm:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#03130E] to-transparent sm:w-24"
      />

      <div className="marquee-track items-center">
        {[0, 1].map((loopIdx) => (
          <div key={loopIdx} className="flex shrink-0 items-center">
            {t.marquee.items.map((item) => (
              <div
                key={`${loopIdx}-${item}`}
                dir={isRtl ? 'rtl' : 'ltr'}
                className="flex items-center gap-4 px-4 sm:gap-5 sm:px-6"
              >
                <span className="whitespace-nowrap font-ui text-xs font-semibold text-[#E8E2D4] sm:text-sm">
                  {item}
                </span>
                <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-[#DFB963]/70" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
