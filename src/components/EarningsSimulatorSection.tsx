import { useState } from 'react';
import {
  ShoppingBag,
  Network,
  Crown,
  Handshake,
  Calculator,
  Info,
  Sparkles,
} from 'lucide-react';
import { TiltCard } from './TiltCard';
import { Reveal } from './Reveal';
import { triggerHaptic } from '../utils/haptics';

const PILLARS = [
  {
    icon: ShoppingBag,
    badge: 'دون شرط 100 PV',
    title: 'الربح بالتجزئة',
    desc: 'تحصل على هامش ربح مباشر من مشتريات الزوار عبر رابط متجرك الشخصي دون اشتراط تحقيق 100 PV شهرياً.',
  },
  {
    icon: Network,
    badge: 'تأهيل 100 PV شهرياً',
    title: 'عمولات شبكة العمل',
    desc: 'عمولات الخطة التسويقية المعتمدة عند تحقيق التأهيل الشهري (100 PV)، والذي يمكن تحقيقه من مشتريات جمهورك المؤهلة عبر رابطك دون شراء شخصي.',
  },
  {
    icon: Crown,
    badge: 'حتى Royal Ambassador',
    title: 'المكافآت والحوافز',
    desc: 'ترقيات قيادية، حوافز نقدية، ورحلات دولية تحفيزية وفق شروط الخطة المعتمدة وصولاً إلى رتبة السفير الملكي.',
  },
  {
    icon: Handshake,
    badge: 'قيمة طويلة الأمد',
    title: 'المنفعة المتبادلة',
    desc: 'يحصل متابعك على منتجات استهلاكية عالمية أصلية، وتبني أنت دخلاً متراكماً مبنياً على الثقة.',
  },
];

export function EarningsSimulatorSection() {
  const [followers, setFollowers] = useState(50000);

  // Approved formula: 0.5% monthly buyers × $3 average retail profit
  const estimatedBuyers = Math.round(followers * 0.005);
  const monthlyUsd = Math.round(estimatedBuyers * 3);
  const annualUsd = monthlyUsd * 12;
  const sliderPct = ((followers - 10000) / (500000 - 10000)) * 100;
  const PRESET_FOLLOWERS = [10000, 100000, 250000, 500000];

  return (
    <section
      id="earnings"
      className="relative overflow-hidden border-t border-[#DFB963]/14 bg-[#051C14] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Highlight Card "عمولة تصل إلى 37%" */}
        <Reveal className="mb-12 grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DFB963]/28 bg-[#03130E]/80 px-3.5 py-1">
              <span className="font-ui text-[11px] font-bold text-[#DFB963]" dir="ltr">
                04
              </span>
              <span className="h-3 w-[1px] bg-[#DFB963]/30" />
              <span className="font-ui text-xs font-medium text-[#C8DBD2]">
                نموذج الأرباح الرسمي
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold leading-tight text-[#F6F2E9] sm:text-4xl md:text-5xl">
              مسارات متعددة.{' '}
              <span className="text-gold-gradient">قيمة تتجاوز الإعلان.</span>
            </h2>
            <p className="mt-3 max-w-2xl font-body text-[15.5px] leading-[1.85] text-[#C8DBD2] sm:text-[17px]">
              <strong className="text-[#F6F2E9]">مصدران للأرباح بشروط مختلفة</strong> — نظام شفاف يفصل بين الربح المباشر من التجزئة وبين عمولات ومكافآت بناء الشبكة وفق الخطة المعتمدة.
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="luxury-border-glow">
              <div className="luxury-border-inner overflow-hidden bg-gradient-to-bl from-[#0E7C5B]/35 via-[#062018] to-[#03130E] p-6 text-center">
                <Sparkles className="mx-auto mb-2 h-5 w-5 text-[#F4DC96]" />
                <p className="font-ui text-xs font-semibold text-[#C8DBD2]">
                  نسبة عمولات الخطة المعتمدة
                </p>
                <p className="mt-1 font-ui text-4xl font-extrabold text-gold-gradient sm:text-5xl" dir="ltr">
                  37%
                </p>
                <p className="mt-1.5 font-ui text-sm font-bold text-[#F6F2E9]">
                  عمولة تصل إلى 37%
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4 Pillars */}
        <div className="mb-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={idx * 0.06}>
                <TiltCard className="glass-emerald h-full rounded-2xl p-5">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFB963]/24 bg-[#03130E]/80 text-[#F4DC96]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-[#1BC48E]/30 bg-[#0A3024]/80 px-2.5 py-0.5 font-ui text-[10px] font-semibold text-[#28D49E]">
                      {pillar.badge}
                    </span>
                  </div>
                  <h3 className="font-ui text-base font-bold text-[#F6F2E9]">{pillar.title}</h3>
                  <p className="mt-2 font-body text-[14.5px] leading-[1.8] text-[#D7E5DE] sm:text-[15.5px]">
                    {pillar.desc}
                  </p>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive USD ($) Income Simulator */}
        <Reveal delay={0.1} className="glass-emerald-strong rounded-3xl p-6 sm:p-8 md:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Slider Side */}
            <div className="lg:col-span-7">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#1BC48E]/30 bg-[#03130E]/75 px-3.5 py-1 font-ui text-xs font-semibold text-[#28D49E]">
                <Calculator className="h-3.5 w-3.5" />
                <span>حاسبة العائد التقديري بالتجزئة (USD)</span>
              </div>

              <h3 className="font-display text-2xl font-bold text-[#F6F2E9] sm:text-3xl">
                حرّك المؤشر لتقدير أثر جمهورك
              </h3>
              <p className="mt-2 font-body text-[14.5px] leading-[1.8] text-[#C8DBD2] sm:text-[15.5px]">
                مثال توضيحي مبني على معدل شراء شهري محافظ بنسبة <strong className="text-[#F6F2E9]" dir="ltr">0.5%</strong> من المتابعين بمتوسط ربح تجزئة <strong className="text-[#F4DC96]" dir="ltr">$3</strong> للطلب الواحد.
              </p>

              <div className="mt-7 rounded-2xl border border-[#DFB963]/18 bg-[#03130E]/75 p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="font-ui text-sm font-semibold text-[#D7E5DE]">
                    حجم الجمهور المتابع
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <span
                      className="font-ui text-2xl font-extrabold text-gold-gradient tabular-nums sm:text-3xl"
                      dir="ltr"
                    >
                      {followers.toLocaleString('en-US')}
                    </span>
                    <span className="font-ui text-xs font-medium text-[#A4BCB2]">متابع</span>
                  </div>
                </div>

                {/* Strictly aligned RTL slider (Right = 10,000 -> Left = 500,000) matching Arabic direction & labels */}
                <input
                  type="range"
                  dir="rtl"
                  min={10000}
                  max={500000}
                  step={5000}
                  value={followers}
                  aria-label="حجم الجمهور المتابع"
                  onChange={(e) => {
                    setFollowers(Number(e.target.value));
                    triggerHaptic(6);
                  }}
                  style={{
                    background: `linear-gradient(to left, #1BC48E 0%, #DFB963 ${sliderPct}%, rgba(246, 242, 233, 0.14) ${sliderPct}%, rgba(246, 242, 233, 0.14) 100%)`,
                  }}
                  className="luxury-slider"
                />

                {/* Clickable RTL-aligned scale markers matching the slider exactly */}
                <div
                  dir="rtl"
                  className="mt-3 flex items-center justify-between font-ui text-xs text-[#A4BCB2]"
                >
                  {PRESET_FOLLOWERS.map((val) => {
                    const isSelected = followers === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => {
                          setFollowers(val);
                          triggerHaptic(8);
                        }}
                        className={`rounded-md px-1.5 py-0.5 tabular-nums transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#DFB963]/20 font-bold text-[#F4DC96]'
                            : 'hover:text-[#F6F2E9]'
                        }`}
                        dir="ltr"
                      >
                        {val.toLocaleString('en-US')}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Results Side */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#DFB963]/28 bg-gradient-to-b from-[#082B20]/90 to-[#03130E]/95 p-6">
                <div className="border-b border-[#DFB963]/14 pb-4">
                  <p className="font-ui text-xs text-[#A4BCB2]">
                    تقدير الربح الشهري بالتجزئة
                  </p>
                  <p
                    className="mt-1 font-ui text-4xl font-extrabold text-gold-gradient tabular-nums sm:text-5xl"
                    dir="ltr"
                  >
                    ${monthlyUsd.toLocaleString('en-US')}
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#DFB963]/14 bg-[#03130E]/75 p-3.5">
                    <p className="font-ui text-[11px] text-[#A4BCB2]">المشترون شهرياً (0.5%)</p>
                    <p
                      className="mt-1 font-ui text-lg font-bold text-[#28D49E] tabular-nums"
                      dir="ltr"
                    >
                      {estimatedBuyers.toLocaleString('en-US')}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#DFB963]/14 bg-[#03130E]/75 p-3.5">
                    <p className="font-ui text-[11px] text-[#A4BCB2]">التقدير السنوي</p>
                    <p
                      className="mt-1 font-ui text-lg font-bold text-[#F6F2E9] tabular-nums"
                      dir="ltr"
                    >
                      ${annualUsd.toLocaleString('en-US')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Official Disclaimer */}
          <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#DFB963]/14 bg-[#03130E]/65 p-4 text-xs leading-relaxed text-[#A4BCB2]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB963]" />
            <p>
              <strong className="text-[#E3ECE8]">تنويه رسمي:</strong> هذه الأرقام تقديرية وتوضيحية للربح بالتجزئة فقط ولا تُعد ضماناً لدخل ثابت. تختلف النتائج الفعلية حسب تفاعل الجمهور، جودة المحتوى، السوق المستهدف، والالتزام بشروط الخطة التسويقية المعتمدة من شركة DXN.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
