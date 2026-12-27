import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent, useTransform } from 'framer-motion';
import { ArrowDownLeft, Sparkles, ChevronDown } from 'lucide-react';
import { BRAND_CONFIG } from '../config';
import { MagneticButton } from './MagneticButton';

const TOTAL_FRAMES = 120;

interface NarrativeStage {
  id: string;
  indexLabel: string;
  word: string;
  subtitle: string;
  description: string;
  start: number;
  end: number;
}

// Equal 21% scroll duration for each of the 4 narrative stages:
// Hero: 0.00 -> 0.16
// Stage 1: 0.16 -> 0.37 (21%)
// Stage 2: 0.37 -> 0.58 (21%)
// Stage 3: 0.58 -> 0.79 (21%)
// Stage 4: 0.79 -> 1.00 (21%)
const NARRATIVE_STAGES: NarrativeStage[] = [
  {
    id: 'influence',
    indexLabel: '01 / 04',
    word: 'تأثيرك',
    subtitle: 'ثقة جمهورك أصلٌ حقيقي',
    description:
      'بدلاً من استهلاك مصداقيتك في إعلانات عابرة تنتهي خلال ساعات، حوّل علاقتك بجمهورك إلى قيمة تجارية طويلة الأمد باسمك.',
    start: 0.16,
    end: 0.37,
  },
  {
    id: 'routine',
    indexLabel: '02 / 04',
    word: 'الروتين',
    subtitle: 'منتجات استهلاكية يومية طبيعية',
    description:
      'قهوة صحية، مشروبات يومية، عناية شخصية، ومكملات طبيعية تندمج بعفوية تامة في محتواك اليومي دون تصنّع أو تكلّف إعلاني.',
    start: 0.37,
    end: 0.58,
  },
  {
    id: 'global',
    indexLabel: '03 / 04',
    word: 'العالمية',
    subtitle: 'منظومة ممتدة في +180 دولة',
    description:
      'بنية لوجستية وشحن دولي ومتجر إلكتروني جاهز باسمك يربط محتواك بشركة عالمية راسخة منذ عام 1993 دون أي أعباء تشغيلية.',
    start: 0.58,
    end: 0.79,
  },
  {
    id: 'sustainability',
    indexLabel: '04 / 04',
    word: 'استدامة',
    subtitle: 'دخل متراكم ينمو معك',
    description:
      'نموذج عمولات متكرر ينمو مع إعادة الطلب وتوسّع شبكتك، ليمنحك استقراراً مهنياً يتجاوز أجر الإعلان الواحد.',
    start: 0.79,
    end: 1.0,
  },
];

function padFrame(n: number) {
  return String(n).padStart(3, '0');
}

export function ScrollytellingStage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(Array(TOTAL_FRAMES).fill(null));
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const [activeStageIdx, setActiveStageIdx] = useState<number>(-1);
  const [stageLocalProgress, setStageLocalProgress] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Hero fades out completely before Stage 1 starts at 0.16
  const heroOpacity = useTransform(scrollYProgress, [0, 0.08, 0.135], [1, 0.88, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.135], [0, -34]);
  const heroScale = useTransform(scrollYProgress, [0, 0.135], [1, 0.97]);

  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // Pick requested frame or nearest loaded frame
    let img = framesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const back = framesRef.current[frameIndex - offset];
        if (back && back.complete && back.naturalWidth > 0) {
          img = back;
          break;
        }
        const fwd = framesRef.current[frameIndex + offset];
        if (fwd && fwd.complete && fwd.naturalWidth > 0) {
          img = fwd;
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    // Object-cover center crop math
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = targetW / targetH;

    let drawW = targetW;
    let drawH = targetH;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawH = targetW / imgRatio;
      offsetY = (targetH - drawH) / 2;
    } else {
      drawW = targetH * imgRatio;
      offsetX = (targetW - drawW) / 2;
    }

    ctx.fillStyle = '#03130E';
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  // Preload 120 frames (desktop HD vs mobile 640px)
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const basePath = isMobile ? '/frames-mobile' : '/frames';
    let cancelled = false;

    const loadSingle = (idx: number) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = `${basePath}/frame_${padFrame(idx + 1)}.jpg`;
      img.onload = () => {
        if (cancelled) return;
        framesRef.current[idx] = img;
        if (idx === currentFrameRef.current || idx === 0) {
          drawFrame(currentFrameRef.current);
        }
      };
    };

    // Immediate first frame + keyframes every 10 frames for instant scrubbing
    loadSingle(0);
    for (let i = 10; i < TOTAL_FRAMES; i += 10) {
      loadSingle(i);
    }

    // Load remaining frames in light batches
    let cursor = 1;
    const loadNextBatch = () => {
      if (cancelled) return;
      let count = 0;
      while (cursor < TOTAL_FRAMES && count < 8) {
        if (cursor % 10 !== 0) {
          loadSingle(cursor);
          count++;
        }
        cursor++;
      }
      if (cursor < TOTAL_FRAMES) {
        window.setTimeout(loadNextBatch, 35);
      }
    };
    const batchTimer = window.setTimeout(loadNextBatch, 60);

    const onResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelled = true;
      window.clearTimeout(batchTimer);
      window.removeEventListener('resize', onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.min(1, Math.max(0, latest));
    const frameIdx = Math.min(TOTAL_FRAMES - 1, Math.floor(clamped * (TOTAL_FRAMES - 1)));

    if (frameIdx !== currentFrameRef.current) {
      currentFrameRef.current = frameIdx;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => drawFrame(frameIdx));
    }

    if (clamped < 0.16) {
      if (activeStageIdx !== -1) setActiveStageIdx(-1);
    } else {
      const idx = NARRATIVE_STAGES.findIndex((s, i) =>
        i === NARRATIVE_STAGES.length - 1
          ? clamped >= s.start && clamped <= s.end
          : clamped >= s.start && clamped < s.end,
      );
      if (idx !== -1) {
        const s = NARRATIVE_STAGES[idx];
        const local = Math.min(1, Math.max(0, (clamped - s.start) / (s.end - s.start)));
        setActiveStageIdx(idx);
        setStageLocalProgress(local);
      }
    }
  });

  const activeStage = activeStageIdx >= 0 ? NARRATIVE_STAGES[activeStageIdx] : null;

  return (
    <section
      id="hero-scrollytelling"
      ref={containerRef}
      className="relative h-[560vh] w-full bg-[#03130E]"
    >
      {/* 100dvh Anti-Jitter Sticky Viewport */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        {/* 60fps Canvas */}
        <canvas
          ref={canvasRef}
          aria-label="عرض سينمائي تفاعلي لمنتجات DXN"
          className="h-full w-full object-cover"
        />

        {/* Lighter Editorial Scrim so Drone Luxury Video Details Shine Clearly */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
            activeStageIdx === -1
              ? 'bg-gradient-to-b from-[#03130E]/54 via-[#03130E]/12 to-[#03130E]/64'
              : 'bg-gradient-to-b from-[#03130E]/32 via-transparent to-[#03130E]/42'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(3,19,14,0.28)_100%)]"
        />

        {/* OPENING HERO OVERLAY (0% - 16%) — strictly hidden once Stage 1 begins */}
        <motion.div
          style={{
            opacity: heroOpacity,
            y: heroY,
            scale: heroScale,
            pointerEvents: activeStageIdx === -1 ? 'auto' : 'none',
            visibility: activeStageIdx === -1 ? 'visible' : 'hidden',
          }}
          aria-hidden={activeStageIdx !== -1}
          className="absolute inset-0 z-20 flex flex-col justify-between px-4 pb-6 pt-22 sm:px-6 sm:pb-10 sm:pt-28"
        >
          <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DFB963]/35 bg-[#062018]/75 px-4 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#DFB963]" />
              <span className="font-ui text-[11px] font-semibold text-[#F4DC96] sm:text-xs">
                {BRAND_CONFIG.programNameAr}
              </span>
            </div>

            <h1 className="max-w-4xl font-display text-3xl font-bold leading-[1.22] text-[#F6F2E9] drop-shadow-[0_6px_28px_rgba(3,19,14,0.88)] sm:text-5xl md:text-6xl lg:text-[64px]">
              حوّل تأثيرك الرقمي إلى{' '}
              <span className="text-gold-gradient">أصلٍ تجاري عالمي</span>
            </h1>

            <p className="mt-4 max-w-2xl font-body text-[15.5px] leading-[1.85] text-[#F0F5F2] drop-shadow-[0_4px_18px_rgba(3,19,14,0.9)] sm:mt-5 sm:text-[18px]">
              بإشراف <strong className="font-bold text-[#F4DC96]">{BRAND_CONFIG.ownerNameAr}</strong> —
              امتلك متجرك الشخصي الجاهز المرتبط بشركة DXN في أكثر من 180 دولة، دون رأس مال أو مخزون أو شحن.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
              <MagneticButton
                href="#apply-gateway"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-l from-[#DFB963] via-[#F4DC96] to-[#C89B3C] px-6 py-3 font-ui text-sm font-bold text-[#03130E] shadow-[0_12px_32px_rgba(223,185,99,0.35)] transition-transform hover:brightness-105 sm:px-8 sm:py-3.5"
              >
                <span>قدّم طلب الانضمام</span>
                <ArrowDownLeft className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href="#earnings"
                className="inline-flex items-center gap-2 rounded-full border border-[#F6F2E9]/25 bg-[#062018]/70 px-5 py-3 font-ui text-sm font-semibold text-[#F6F2E9] backdrop-blur-md transition-colors hover:border-[#1BC48E]/60 hover:bg-[#0A3024]/85 sm:px-7 sm:py-3.5"
              >
                <span>احسب عائدك المتوقع</span>
              </MagneticButton>
            </div>
          </div>

          {/* 3 Real Numbers Bar (Clean, Non-Overlapping) */}
          <div className="mx-auto w-full max-w-4xl">
            <div className="glass-emerald-strong grid grid-cols-3 divide-x divide-x-reverse divide-[#DFB963]/18 rounded-2xl px-2 py-3.5 sm:px-6 sm:py-5">
              <div className="px-2 text-center">
                <p className="font-ui text-xl font-extrabold text-gold-gradient sm:text-3xl" dir="ltr">
                  0$
                </p>
                <p className="mt-1 font-ui text-[11px] font-medium text-[#C8DBD2] sm:text-xs">
                  شراء إجباري
                </p>
              </div>
              <div className="px-2 text-center">
                <p className="font-ui text-xl font-extrabold text-[#28D49E] sm:text-3xl" dir="ltr">
                  37%
                </p>
                <p className="mt-1 font-ui text-[11px] font-medium text-[#C8DBD2] sm:text-xs">
                  عمولة تصل إلى 37%
                </p>
              </div>
              <div className="px-2 text-center">
                <p className="font-ui text-xl font-extrabold text-[#F6F2E9] sm:text-3xl">
                  3 دقائق
                </p>
                <p className="mt-1 font-ui text-[11px] font-medium text-[#C8DBD2] sm:text-xs">
                  للتسجيل والتقديم
                </p>
              </div>
            </div>

            {/* Subtle Scroll Hint */}
            <div className="mt-3 flex items-center justify-center gap-1.5 text-[#A4BCB2]">
              <span className="font-ui text-[11px]">مرّر لاكتشاف الرحلة</span>
              <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[#DFB963]" />
            </div>
          </div>
        </motion.div>

        {/* 4 EQUAL-DURATION NARRATIVE STAGES (21% each: تأثيرك → الروتين → العالمية → استدامة) */}
        {activeStage && (
          <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-4 pb-8 pt-20 sm:px-8">
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full max-w-3xl flex-col items-center text-center"
            >
              {/* Pure Translucent Frosted-Blur Arabic Display Word (ZERO -webkit-text-stroke) */}
              <div className="rounded-3xl border border-[#F6F2E9]/16 bg-[#062018]/22 px-7 py-3 shadow-[0_20px_50px_rgba(3,19,14,0.42)] backdrop-blur-sm sm:px-12 sm:py-4">
                <h2 className="scrolly-frosted-word font-display text-5xl font-bold leading-tight sm:text-7xl md:text-8xl">
                  {activeStage.word}
                </h2>
              </div>

              {/* Visual Connector Line Linking Display Word to Explanation Card */}
              <div className="flex flex-col items-center">
                <span className="h-2.5 w-2.5 rounded-full border border-[#F4DC96] bg-[#1BC48E] shadow-[0_0_14px_#1BC48E]" />
                <div className="h-8 w-[1.5px] bg-gradient-to-b from-[#1BC48E] via-[#DFB963] to-[#DFB963]/30 sm:h-10" />
              </div>

              {/* Concise Explanation Card with Thin Live Stage Progress Bar */}
              <div className="w-full max-w-xl rounded-2xl border border-[#DFB963]/26 bg-[#041812]/72 p-5 text-right shadow-[0_24px_64px_rgba(0,0,0,0.48)] backdrop-blur-xl sm:p-6">
                <div className="mb-2.5 flex items-center justify-between gap-3">
                  <span className="font-ui text-xs font-bold text-[#F4DC96] sm:text-sm">
                    {activeStage.subtitle}
                  </span>
                  <span className="rounded-full border border-[#DFB963]/30 bg-[#03130E]/70 px-2.5 py-0.5 font-ui text-[11px] font-semibold text-[#28D49E] tabular-nums" dir="ltr">
                    {activeStage.indexLabel}
                  </span>
                </div>

                <p className="font-body text-[15.5px] leading-[1.85] text-[#E3ECE8] sm:text-[17px]">
                  {activeStage.description}
                </p>

                {/* Thin Stage Progress Bar */}
                <div className="mt-4">
                  <div className="h-1 w-full overflow-hidden rounded-full bg-[#F6F2E9]/12">
                    <div
                      className="h-full rounded-full bg-gradient-to-l from-[#1BC48E] via-[#DFB963] to-[#F7E5AE] transition-[width] duration-75"
                      style={{ width: `${Math.max(4, Math.round(stageLocalProgress * 100))}%` }}
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] font-ui">
                    {NARRATIVE_STAGES.map((st, i) => (
                      <span
                        key={st.id}
                        className={
                          i === activeStageIdx
                            ? 'font-bold text-[#F4DC96]'
                            : i < activeStageIdx
                              ? 'text-[#1BC48E]'
                              : 'text-[#A4BCB2]/55'
                        }
                      >
                        {st.word}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
