import {
  Sparkles,
  Sun,
  HeartPulse,
  Wand2,
  BookOpen,
  Flame,
  Briefcase,
  CheckCircle2,
  ArrowDownLeft,
} from 'lucide-react';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';

const CREATOR_PROFILES = [
  {
    icon: Sun,
    title: 'لايف ستايل ويوميات',
    desc: 'مشاركة روتين الصباح والقهوة واللحظات اليومية بعفوية حقيقية.',
  },
  {
    icon: HeartPulse,
    title: 'صحة وتغذية ورياضة',
    desc: 'محتوى اللياقة، التغذية الواعية، والطاقة اليومية المتوازنة.',
  },
  {
    icon: Wand2,
    title: 'عناية بالبشرة والجمال',
    desc: 'روتين العناية اليومية والمستحضرات اللطيفة ذات المكونات الطبيعية.',
  },
  {
    icon: BookOpen,
    title: 'محتوى تعليمي (حتى بدون ظهور وجه)',
    desc: 'صوت، تصوير منتجات، إنفوجرافيك، أو شرح معرفي قيّم دون اشتراط الظهور الشخصي.',
  },
  {
    icon: Flame,
    title: 'حسابات صاعدة بتفاعل حقيقي',
    desc: 'التركيز على جودة الثقة والتفاعل الفعلي مع الجمهور، وليس فقط الأرقام الضخمة.',
  },
  {
    icon: Briefcase,
    title: 'ريادة أعمال وتطوير ذاتي',
    desc: 'صناع المحتوى المهني الباحثون عن نموذج دخل مستدام وموثوق بجانب عملهم.',
  },
];

export function CreatorFitSection() {
  return (
    <section
      id="creator-fit"
      className="relative overflow-hidden border-t border-[#DFB963]/14 bg-[#041711] py-16 sm:py-22"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-[#DFB963]/7 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#1BC48E]/32 bg-[#062018]/85 px-3.5 py-1">
              <Sparkles className="h-3.5 w-3.5 text-[#28D49E]" />
              <span className="font-ui text-xs font-semibold text-[#F4DC96]">
                لمن صُمّم هذا البرنامج؟
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold leading-tight text-[#F6F2E9] sm:text-4xl">
              هل حسابي يناسب{' '}
              <span className="text-gold-gradient">برنامج المؤثرين SMIP</span>؟
            </h2>
          </div>

          <p className="max-w-md font-body text-[15px] leading-[1.85] text-[#C8DBD2] sm:text-[16.5px]">
            لا يُشترط أن يكون لديك مئات الآلاف من المتابعين أو أن تظهر بوجهك — المهم هو المصداقية، جودة المحتوى، وتفاعل حقيقي مع جمهورك.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CREATOR_PROFILES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.06}>
                <TiltCard className="glass-emerald h-full rounded-2xl p-5 transition-colors hover:border-[#DFB963]/38">
                  <div className="mb-3.5 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DFB963]/24 bg-[#03130E]/85 text-[#F4DC96]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-ui text-base font-bold text-[#F6F2E9]">{item.title}</h3>
                  </div>
                  <p className="font-body text-[14.5px] leading-[1.8] text-[#C8DBD2] sm:text-[15px]">
                    {item.desc}
                  </p>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        {/* Reassurance Strip */}
        <Reveal delay={0.18} className="mt-7">
          <div className="glass-emerald-strong flex flex-col items-start justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#28D49E]" />
              <p className="font-body text-[14.5px] leading-[1.8] text-[#E3ECE8] sm:text-[15.5px]">
                <strong className="text-[#F4DC96]">تُدرَس كل حالة بمرونة:</strong> في لقاء Google Meet التعريفي نراجع معك طبيعة حسابك ونوضّح لك المسار الأنسب قبل رفع الطلب للإدارة العليا.
              </p>
            </div>
            <a
              href="#apply-gateway"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#DFB963]/45 bg-[#DFB963]/14 px-5 py-2.5 font-ui text-xs font-bold text-[#F4DC96] transition-colors hover:bg-[#DFB963]/25"
            >
              <span>احجز لقاءك التعريفي</span>
              <ArrowDownLeft className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
