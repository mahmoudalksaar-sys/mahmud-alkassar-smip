import { Sparkles } from 'lucide-react';

const MARQUEE_ITEMS = [
  'تأسيس شركة DXN عام 1993',
  'أكثر من 180 دولة حول العالم',
  '+23 مليون عضو عالمياً',
  '743 صنفاً عالمياً',
  '192 صنفاً صحياً ومكملاً',
  'شهادات ISO 9001 • 14001 • 22716',
  '0$ رسوم تأسيس وشراء إجباري',
  'عمولة تصل إلى 37%',
];

export function LuxuryMarquee() {
  return (
    <div
      dir="ltr"
      aria-label="أبرز أرقام وشهادات منظومة DXN"
      className="marquee-wrapper relative overflow-hidden border-y border-[#DFB963]/20 bg-gradient-to-r from-[#03130E] via-[#07261C] to-[#03130E] py-3.5"
    >
      {/* Edge Fade Masks */}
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
            {MARQUEE_ITEMS.map((item) => (
              <div
                key={`${loopIdx}-${item}`}
                dir="rtl"
                className="flex items-center gap-4 px-4 sm:gap-5 sm:px-6"
              >
                <span className="whitespace-nowrap font-ui text-xs font-semibold text-[#E8E2D4] sm:text-sm">
                  {item}
                </span>
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#DFB963]/80" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
