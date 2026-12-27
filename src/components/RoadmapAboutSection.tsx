import { useRef, useState } from 'react';
import {
  Rocket,
  Clapperboard,
  Trophy,
  ShieldCheck,
  ExternalLink,
  Award,
  Globe2,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config';
import { AnimatedCounter } from './AnimatedCounter';
import { DxnOfficialLogo } from './DxnOfficialLogo';
import { TiltCard } from './TiltCard';
import { Reveal } from './Reveal';
import { triggerHaptic } from '../utils/haptics';

const ROADMAP_PHASES = [
  {
    days: 'اليوم 1 — 30',
    tag: 'التأسيس والانطلاقة',
    icon: Rocket,
    title: 'تجهيز المتجر والهوية',
    points: [
      'اللقاء التعريفي ومراجعة الحساب وتفعيل عضويتك ومتجرك المجاني.',
      'اختيار حتى 12 منتجاً يومياً تلائم محتواك وطبيعة جمهورك.',
      'إعداد خطة الإطلاق الأولى بإشراف وتوجيه مباشر من محمود الكسار.',
    ],
  },
  {
    days: 'اليوم 31 — 60',
    tag: 'الدمج والمحتوى',
    icon: Clapperboard,
    title: 'حضور عفوي ومتابعة فورية',
    points: [
      'دمج المنتجات بسلاسة في الريلز والستوريات اليومية دون أسلوب إعلاني جامد.',
      'متابعة الزيارات والمبيعات والعمولات لحظياً عبر لوحة التحكم.',
      'تحسين الرسائل والأفكار بناءً على تفاعل جمهورك الفعلي.',
    ],
  },
  {
    days: 'اليوم 61 — 90',
    tag: 'التوسع والاستدامة',
    icon: Trophy,
    title: 'بناء الأصل التراكمي',
    points: [
      'الاستفادة من إعادة الطلب المتكررة للمنتجات الاستهلاكية اليومية.',
      'توسيع شبكة العمل والتأهل للرتب القيادية والرحلات الدولية المعتمدة.',
      'تحويل نشاطك إلى مسار تجاري مستقر يتجاوز دخل الإعلانات المتقطعة.',
    ],
  },
];

const ISO_CERTS = [
  { code: 'ISO 9001', label: 'إدارة الجودة' },
  { code: 'ISO 14001', label: 'الإدارة البيئية' },
  { code: 'ISO 22716', label: 'ممارسات التصنيع الجيد' },
];

export function RoadmapAboutSection() {
  const roadmapCarouselRef = useRef<HTMLDivElement>(null);
  const [activePhase, setActivePhase] = useState(0);

  const handleRoadmapScroll = () => {
    const el = roadmapCarouselRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth || 300;
    const idx = Math.round(Math.abs(el.scrollLeft) / (cardWidth + 16));
    setActivePhase(Math.min(ROADMAP_PHASES.length - 1, Math.max(0, idx)));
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
      className="relative overflow-hidden border-t border-[#DFB963]/14 bg-[#03130E] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 h-96 w-96 rounded-full bg-[#1BC48E]/8 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Part 1: 90-Day Roadmap */}
        <Reveal className="mb-12 max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DFB963]/28 bg-[#062018]/80 px-3.5 py-1">
            <span className="font-ui text-[11px] font-bold text-[#DFB963]" dir="ltr">
              05
            </span>
            <span className="h-3 w-[1px] bg-[#DFB963]/30" />
            <span className="font-ui text-xs font-medium text-[#C8DBD2]">
              خارطة أول 90 يوماً
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold leading-tight text-[#F6F2E9] sm:text-4xl md:text-5xl">
            خطة عملية واضحة لأول{' '}
            <span className="text-gold-gradient">30 / 60 / 90 يوماً</span>
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mb-20">
          <div
            ref={roadmapCarouselRef}
            onScroll={handleRoadmapScroll}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:pb-0"
          >
            {ROADMAP_PHASES.map((phase) => {
              const Icon = phase.icon;
              return (
                <TiltCard
                  key={phase.days}
                  className="glass-emerald w-[85vw] max-w-[340px] shrink-0 snap-center rounded-3xl p-6 lg:w-auto lg:max-w-none lg:shrink"
                >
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
              );
            })}
          </div>

          {/* Mobile Roadmap Pagination Indicator Dots */}
          <div className="mt-4 flex items-center justify-center gap-2 lg:hidden">
            {ROADMAP_PHASES.map((phase, idx) => (
              <button
                key={phase.days}
                type="button"
                aria-label={`الانتقال إلى ${phase.days}`}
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

        {/* Part 2: About DXN (Full Official Text + Logo + ISO + Counters + Official Links) */}
        <Reveal delay={0.1} className="glass-emerald-strong overflow-hidden rounded-3xl p-6 sm:p-8 md:p-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#DFB963]/16 pb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 font-ui text-xs font-semibold text-[#28D49E]">
                <Globe2 className="h-4 w-4" />
                عن شركة DXN العالمية
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-[#F6F2E9] sm:text-3xl md:text-4xl">
                «خبرة عالمية ورؤية تصنع{' '}
                <span className="text-gold-gradient">فرصًا للمستقبل.</span>»
              </h3>
            </div>
            <DxnOfficialLogo className="h-11 w-auto sm:h-12" />
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Official Text */}
            <div className="space-y-4 font-body text-[15.5px] leading-[1.9] text-[#E1EAE5] sm:text-[17px] lg:col-span-7">
              <p>
                تأسست شركة <strong className="text-[#F4DC96]">DXN</strong> عام{' '}
                <strong className="text-[#F6F2E9]">1993</strong> لتصبح واحدة من أبرز الشركات العالمية المتكاملة في زراعة وتصنيع وتسويق منتجات{' '}
                <strong className="text-[#28D49E]">الفطر الريشي الأحمر (الجانوديرما)</strong> والمنتجات الاستهلاكية الطبيعية اليومية وفق أعلى معايير الجودة الدولية.
              </p>
              <p>
                انطلاقاً من فلسفة <strong className="text-[#F4DC96]">«الثراء الشامل»</strong> التي تجمع بين جودة الحياة الصحية والاستقلال المالي والرضا الشخصي، أطلقت الشركة{' '}
                <strong className="text-[#F6F2E9]">برنامج دعم المؤثرين من DXN (SMIP)</strong> لتمكين صناع المحتوى من بناء مشروعهم الرقمي الخاص عبر بنية عالمية موثوقة ومتجر إلكتروني جاهز.
              </p>

              {/* ISO Certificates */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                {ISO_CERTS.map((cert) => (
                  <div
                    key={cert.code}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#1BC48E]/28 bg-[#03130E]/75 px-3.5 py-2"
                  >
                    <ShieldCheck className="h-4 w-4 text-[#28D49E]" />
                    <div className="text-right">
                      <span className="block font-ui text-xs font-bold text-[#F6F2E9]" dir="ltr">
                        {cert.code}
                      </span>
                      <span className="block font-body text-[10px] text-[#A4BCB2]">
                        {cert.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Official Certificates & Awards Links */}
              <div className="flex flex-wrap gap-3 pt-3">
                <a
                  href={BRAND_CONFIG.certificatesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DFB963]/40 bg-[#DFB963]/14 px-4 py-2.5 font-ui text-xs font-bold text-[#F4DC96] transition-colors hover:bg-[#DFB963]/24"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>ملف الشهادات الرسمية</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={BRAND_CONFIG.awardsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1BC48E]/38 bg-[#0E7C5B]/20 px-4 py-2.5 font-ui text-xs font-bold text-[#F6F2E9] transition-colors hover:bg-[#0E7C5B]/35"
                >
                  <Award className="h-4 w-4 text-[#28D49E]" />
                  <span>سجل الجوائز العالمية (DXN)</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Global Animated Counters */}
            <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
              <div className="rounded-2xl border border-[#DFB963]/20 bg-[#03130E]/75 p-5 text-center">
                <p className="font-ui text-3xl font-extrabold text-gold-gradient sm:text-4xl">
                  <AnimatedCounter value={180} prefix="+" />
                </p>
                <p className="mt-1.5 font-ui text-xs font-semibold text-[#F6F2E9]">
                  دولة حول العالم
                </p>
              </div>
              <div className="rounded-2xl border border-[#DFB963]/20 bg-[#03130E]/75 p-5 text-center">
                <p className="font-ui text-3xl font-extrabold text-[#28D49E] sm:text-4xl">
                  <AnimatedCounter value={23} prefix="+" suffix="M" />
                </p>
                <p className="mt-1.5 font-ui text-xs font-semibold text-[#F6F2E9]">
                  أكثر من 23 مليون عضو
                </p>
              </div>
              <div className="rounded-2xl border border-[#DFB963]/20 bg-[#03130E]/75 p-5 text-center">
                <p className="font-ui text-3xl font-extrabold text-[#F6F2E9] sm:text-4xl">
                  <AnimatedCounter value={743} />
                </p>
                <p className="mt-1.5 font-ui text-xs font-semibold text-[#C8DBD2]">
                  صنفاً عالمياً
                </p>
              </div>
              <div className="rounded-2xl border border-[#DFB963]/20 bg-[#03130E]/75 p-5 text-center">
                <p className="font-ui text-3xl font-extrabold text-gold-gradient sm:text-4xl">
                  <AnimatedCounter value={192} />
                </p>
                <p className="mt-1.5 font-ui text-xs font-semibold text-[#C8DBD2]">
                  صنفاً صحياً ومكملاً
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
