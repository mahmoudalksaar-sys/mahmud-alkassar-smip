import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Share2,
  MousePointerClick,
  ShoppingBag,
  Wallet,
  ZoomIn,
  X,
  Lock,
} from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';
import { Reveal } from './Reveal';

const STORE_STEPS = [
  {
    num: '01',
    icon: Share2,
    title: 'مشاركة الرابط',
    desc: 'تضع رابط متجرك الشخصي في البايو أو الستوري أو وصف الفيديو.',
  },
  {
    num: '02',
    icon: MousePointerClick,
    title: 'زيارة المتجر',
    desc: 'يتصفّح متابعك منتجاتك المختارة بواجهة رسمية موثوقة باسمك.',
  },
  {
    num: '03',
    icon: ShoppingBag,
    title: 'شراء أو تسجيل',
    desc: 'يُتم الطلب أو التسجيل مباشرة، وتتولى DXN التغليف والشحن بالكامل.',
  },
  {
    num: '04',
    icon: Wallet,
    title: 'استحقاق العمولات',
    desc: 'تُحتسب أرباحك وعمولاتك تلقائياً في لوحة التحكم الفورية الخاصة بك.',
  },
];

export function StoreShowcaseSection() {
  const [zoomed, setZoomed] = useState(false);

  return (
    <section
      id="store-showcase"
      className="relative overflow-hidden border-t border-[#DFB963]/14 bg-[#03130E] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-96 w-96 rounded-full bg-[#DFB963]/8 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Animated Counters */}
        <Reveal className="mb-12 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DFB963]/28 bg-[#062018]/80 px-3.5 py-1">
              <span className="font-ui text-[11px] font-bold text-[#DFB963]" dir="ltr">
                03
              </span>
              <span className="h-3 w-[1px] bg-[#DFB963]/30" />
              <span className="font-ui text-xs font-medium text-[#C8DBD2]">
                متجرك الإلكتروني الجاهز
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold leading-tight text-[#F6F2E9] sm:text-4xl md:text-5xl">
              واجهة تجارية باسمك مدعومة بـ{' '}
              <span className="text-gold-gradient">منظومة عالمية</span>
            </h2>
            <p className="mt-3 font-body text-[15.5px] leading-[1.85] text-[#C8DBD2] sm:text-[17px]">
              لا حاجة لبرمجة متجر أو التعاقد مع شركات شحن — تحصل على متجر إلكتروني جاهز ومربوط مباشرة ببنية DXN العالمية.
            </p>
          </div>

          {/* 743 & 192 Animated Counters */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            <div className="glass-emerald-strong rounded-2xl p-5 text-center">
              <p className="font-ui text-3xl font-extrabold text-gold-gradient sm:text-4xl">
                <AnimatedCounter value={743} />
              </p>
              <p className="mt-1.5 font-ui text-xs font-bold text-[#F6F2E9]">صنفاً عالمياً</p>
              <p className="mt-1 font-body text-[11px] text-[#A4BCB2]">
                متنوعة بين المشروبات والعناية والغذاء
              </p>
            </div>

            <div className="glass-emerald-strong rounded-2xl p-5 text-center">
              <p className="font-ui text-3xl font-extrabold text-[#28D49E] sm:text-4xl">
                <AnimatedCounter value={192} />
              </p>
              <p className="mt-1.5 font-ui text-xs font-bold text-[#F6F2E9]">
                صنفاً صحياً ومكملاً
              </p>
              <p className="mt-1 font-body text-[11px] text-[#A4BCB2]">
                منتجات صحية ومكملات غذائية معتمدة
              </p>
            </div>
            <p className="col-span-2 text-center font-body text-[11px] text-[#A4BCB2]/80">
              * الأرقام وفق عرض شركة DXN للمستثمرين للربع الثاني من السنة المالية 2027.
            </p>
          </div>
        </Reveal>

        {/* Real Store Preview Inside Zoomable Luxury Browser Frame */}
        <Reveal delay={0.08} className="glass-emerald-strong mb-14 overflow-hidden rounded-3xl p-3 sm:p-5">
          {/* Browser Chrome Header */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DFB963]/14 bg-[#03130E]/85 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            </div>

            <div
              className="flex items-center gap-2 rounded-full border border-[#DFB963]/18 bg-[#062018] px-3.5 py-1 font-ui text-[11px] text-[#C8DBD2]"
              dir="ltr"
            >
              <Lock className="h-3 w-3 text-[#28D49E]" />
              <span>eworld.dxn2u.com / your-personal-store</span>
            </div>

            <button
              type="button"
              onClick={() => setZoomed(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DFB963]/35 bg-[#DFB963]/14 px-3 py-1 font-ui text-[11px] font-bold text-[#F4DC96] transition-colors hover:bg-[#DFB963]/25 cursor-pointer"
            >
              <ZoomIn className="h-3.5 w-3.5" />
              <span>تكبير المعاينة</span>
            </button>
          </div>

          {/* Clickable Store Image */}
          <div
            onClick={() => setZoomed(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setZoomed(true)}
            className="group relative cursor-pointer overflow-hidden rounded-2xl border border-[#DFB963]/16 bg-[#03130E]"
          >
            <img
              src="/products/store-preview.jpg"
              alt="نموذج حقيقي لمتجر المؤثر الإلكتروني في DXN"
              className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#03130E]/65 via-transparent to-transparent p-4 opacity-90 transition-opacity group-hover:opacity-100">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F2E9]/25 bg-[#03130E]/80 px-3.5 py-1.5 font-ui text-xs font-semibold text-[#F6F2E9] backdrop-blur-md">
                <ZoomIn className="h-3.5 w-3.5 text-[#F4DC96]" />
                اضغط لتكبير لقطة المتجر الحقيقية
              </span>
            </div>
          </div>

          <p className="mt-3 text-center font-body text-xs text-[#A4BCB2]">
            لقطة من سوق تركيا؛ قد تختلف الأسعار والمنتجات المتاحة حسب الدولة والوقت.
          </p>
        </Reveal>

        {/* 4-Step Editorial Flow */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STORE_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.num} delay={idx * 0.06}>
                <div className="glass-emerald relative h-full rounded-2xl p-5 transition-colors hover:border-[#1BC48E]/40">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E7C5B]/22 text-[#28D49E]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-ui text-xs font-extrabold text-[#DFB963]/75" dir="ltr">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-ui text-base font-bold text-[#F6F2E9]">{step.title}</h3>
                  <p className="mt-2 font-body text-[14.5px] leading-[1.8] text-[#C8DBD2] sm:text-[15px]">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Zoom Modal */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-[#03130E]/92 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              aria-label="إغلاق التكبير"
              onClick={() => setZoomed(false)}
              className="fixed left-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#DFB963]/40 bg-[#062018] text-[#F6F2E9] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              src="/products/store-preview.jpg"
              alt="معاينة مكبّرة لمتجر DXN"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[95vw] rounded-2xl border border-[#DFB963]/30 object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
