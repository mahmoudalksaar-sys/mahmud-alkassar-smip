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
import { BRAND_CONFIG } from '../config';
import { TiltCard } from './TiltCard';
import { Reveal } from './Reveal';

const WHAT_YOU_GET = [
  {
    icon: Gift,
    title: 'انضمام مجاني بالكامل',
    desc: '0$ رسوم تأسيس، و0 شراء شخصي إجباري للبدء في البرنامج وبناء حضورك التجاري.',
  },
  {
    icon: Store,
    title: 'موقعك الشخصي الجاهز',
    desc: 'متجر إلكتروني باسمك يتيح إبراز حتى 12 منتجاً مختاراً، مع 0 مخزون و0 شحن.',
  },
  {
    icon: BarChart3,
    title: 'لوحة تحكم فورية',
    desc: 'متابعة شفافة ومباشرة للطلبات والمبيعات والعمولات ونمو الشبكة في أي وقت.',
  },
  {
    icon: Award,
    title: 'الرحلات الدولية والرتب',
    desc: 'فرص الترقيات القيادية والرحلات التحفيزية العالمية وصولاً إلى رتبة السفير الملكي (Royal Ambassador).',
  },
  {
    icon: UserCheck,
    title: `توجيه مباشر مع ${BRAND_CONFIG.ownerNameAr}`,
    desc: 'إشراف عملي ومرافقة خطوة بخطوة لبناء خطة المحتوى وترتيب متجرك بأعلى احترافية.',
  },
];

const YOUR_VALUES = [
  {
    title: 'الصدق والمصداقية',
    desc: 'مشاركة تجربة حقيقية بعيداً عن المبالغة أو الوعود الوهمية.',
  },
  {
    title: 'الشفافية الكاملة',
    desc: 'توضيح طبيعة المنتجات وآلية الشراء والفرصة بوضوح أمام جمهورك.',
  },
  {
    title: 'المسؤولية المهنية',
    desc: 'تقديم محتوى راقٍ يليق بهويتك الرقمية وبقيمة علامة DXN العالمية.',
  },
];

const AVAILABLE_MARKETS = [
  'الإمارات',
  'السعودية',
  'الكويت',
  'قطر',
  'البحرين',
  'عُمان',
  'الأردن',
];

export function SmipProgramSection() {
  return (
    <section
      id="smip-program"
      className="relative overflow-hidden border-t border-[#DFB963]/14 bg-[#051C14] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <Reveal className="mb-12 max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DFB963]/28 bg-[#03130E]/75 px-3.5 py-1">
            <span className="font-ui text-[11px] font-bold text-[#DFB963]" dir="ltr">
              02
            </span>
            <span className="h-3 w-[1px] bg-[#DFB963]/30" />
            <span className="font-ui text-xs font-medium text-[#C8DBD2]">
              مبادرة دعم المؤثرين من DXN (SMIP)
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold leading-tight text-[#F6F2E9] sm:text-4xl md:text-5xl">
            شراكة واضحة المعالم: <span className="text-gold-gradient">ما لك وما عليك</span>
          </h2>
          <p className="mt-3 font-body text-[15.5px] leading-[1.85] text-[#C8DBD2] sm:text-[17px]">
            منظومة رسمية صُمّمت خصيصاً لصناع المحتوى والمؤثرين لتمكينهم من بناء أصل تجاري حقيقي دون أعباء تشغيلية.
          </p>
        </Reveal>

        {/* Editorial Split Grid: What You Get vs Values & Markets */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Right Column (7 cols): ما لك */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 font-ui text-sm font-bold text-[#28D49E]">
              <Sparkles className="h-4 w-4" />
              <span>ما لك في المبادرة</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {WHAT_YOU_GET.map((item, idx) => {
                const Icon = item.icon;
                const isWide = idx === WHAT_YOU_GET.length - 1;
                return (
                  <TiltCard
                    key={item.title}
                    className={`glass-emerald rounded-2xl p-5 ${isWide ? 'sm:col-span-2' : ''}`}
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFB963]/25 bg-[#03130E]/80 text-[#F4DC96]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-ui text-base font-bold text-[#F6F2E9]">{item.title}</h3>
                    <p className="mt-2 font-body text-[14.5px] leading-[1.8] text-[#D7E5DE] sm:text-[15.5px]">
                      {item.desc}
                    </p>
                  </TiltCard>
                );
              })}
            </div>
          </Reveal>

          {/* Left Column (5 cols): ما عليك + الأسواق المتاحة */}
          <Reveal delay={0.14} className="flex flex-col gap-6 lg:col-span-5">
            {/* Values Card */}
            <div className="glass-emerald-strong rounded-3xl p-6">
              <div className="mb-4 flex items-center gap-2 font-ui text-sm font-bold text-[#F4DC96]">
                <ShieldCheck className="h-4 w-4 text-[#DFB963]" />
                <span>ما عليك — قيم الشراكة</span>
              </div>
              <div className="space-y-3.5">
                {YOUR_VALUES.map((val, i) => (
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

            {/* Available Markets Card */}
            <div className="glass-emerald rounded-3xl p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-ui text-sm font-bold text-[#F6F2E9]">
                  <Globe2 className="h-4 w-4 text-[#28D49E]" />
                  <span>الأسواق المتاحة حالياً</span>
                </div>
                <span className="rounded-full border border-[#DFB963]/35 bg-[#DFB963]/12 px-3 py-0.5 font-ui text-[11px] font-bold text-[#F4DC96]">
                  «باقي الدول قريباً»
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {AVAILABLE_MARKETS.map((country) => (
                  <span
                    key={country}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#1BC48E]/28 bg-[#03130E]/75 px-3.5 py-1.5 font-ui text-xs font-medium text-[#E3ECE8]"
                  >
                    <MapPin className="h-3 w-3 text-[#28D49E]" />
                    {country}
                  </span>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-[#1BC48E]/25 bg-gradient-to-l from-[#0E7C5B]/22 to-[#03130E]/65 p-4">
                <p className="font-ui text-xs font-bold text-[#28D49E]">
                  مسار خاص لأصحاب الحسابات المتفاعلة
                </p>
                <p className="mt-1 font-body text-xs leading-relaxed text-[#D7E5DE]">
                  حتى لو كان عدد متابعيك متوسطاً لكن تفاعلك حقيقي ومحتواك نوعي، يتم تقييم الحساب وفق جودة التفاعل والمصداقية.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
