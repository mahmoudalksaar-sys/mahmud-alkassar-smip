import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent, useTransform } from 'framer-motion';
import { ArrowDownLeft, ArrowDownRight, Sparkles, ChevronsDown } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { MagneticButton } from './MagneticButton';

const TOTAL_FRAMES = 120;

function padFrame(n: number) {
  return String(n).padStart(3, '0');
}

export function ScrollytellingStage() {
  const { t, isRtl } = useLanguage();
  const stages = t.hero.stages;

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);

  const framesRef = useRef<(HTMLImageElement | null)[]>(Array(TOTAL_FRAMES).fill(null));
  const targetFrameRef = useRef(0);
  const displayedFrameRef = useRef(0);
  const lastDrawnIdxRef = useRef(-1);
  const canvasSizeRef = useRef({ w: 0, h: 0 });
  const rafRef = useRef<number | null>(null);
  const activeStageIdxRef = useRef(-1);

  // Only updates at stage/zone boundaries (zero per-pixel React re-renders!)
  const [activeStageIdx, setActiveStageIdx] = useState<number>(-1);
  const [lastStageIdx, setLastStageIdx] = useState<number>(0);
  const [scrollZone, setScrollZone] = useState<'hero' | 'stages' | 'exiting'>('hero');
  const scrollZoneRef = useRef<'hero' | 'stages' | 'exiting'>('hero');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Hero fades out cleanly before Stage 1 begins at 0.12
  const heroOpacity = useTransform(scrollYProgress, [0, 0.07, 0.112], [1, 0.86, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.112], [0, -32]);
  const heroScale = useTransform(scrollYProgress, [0, 0.112], [1, 0.97]);

  // Silky reversible cinema curtain-recede exit (0.80 -> 0.98)
  // As the lower content sheet glides smoothly up over the stage, the video softly
  // scales back into velvet depth, rounds its frame, and dissolves — and reverses
  // seamlessly back to full screen when scrolling UP!
  const cinemaScale = useTransform(scrollYProgress, [0.8, 0.98], [1, 0.88]);
  const cinemaY = useTransform(scrollYProgress, [0.8, 0.98], [0, -36]);
  const cinemaOpacity = useTransform(scrollYProgress, [0.82, 0.98], [1, 0]);
  const cinemaRadius = useTransform(scrollYProgress, [0.8, 0.94], [0, 32]);
  const exitVeilOpacity = useTransform(scrollYProgress, [0.8, 0.96], [0, 0.85]);

  // Smooth fade-out of the 4th narrative stage right before the sheet glides up
  const stageExitOpacity = useTransform(scrollYProgress, [0.77, 0.82], [1, 0]);
  const stageExitY = useTransform(scrollYProgress, [0.77, 0.82], [0, -26]);

  const drawFrameAt = (frameIndex: number, force = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!force && frameIndex === lastDrawnIdxRef.current) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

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

    const { w: targetW, h: targetH } = canvasSizeRef.current;
    if (targetW === 0 || targetH === 0) return;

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
    lastDrawnIdxRef.current = frameIndex;
  };

  // Continuous buttery-smooth 60fps lerp loop (auto-pauses when settled to save battery)
  const ensureSmoothLoop = () => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const diff = targetFrameRef.current - displayedFrameRef.current;
      if (Math.abs(diff) < 0.08) {
        displayedFrameRef.current = targetFrameRef.current;
        drawFrameAt(Math.round(displayedFrameRef.current));
        rafRef.current = null;
        return;
      }

      displayedFrameRef.current += diff * 0.24;
      const idx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(displayedFrameRef.current)),
      );
      drawFrameAt(idx);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  // Size canvas cleanly on mount + resize (never thrash layout during scroll)
  useEffect(() => {
    const syncCanvasSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (w > 0 && h > 0) {
        canvas.width = w;
        canvas.height = h;
        canvasSizeRef.current = { w, h };
        drawFrameAt(Math.round(displayedFrameRef.current), true);
      }
    };

    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize, { passive: true });
    return () => window.removeEventListener('resize', syncCanvasSize);
  }, []);

  // Preload & pre-decode all 120 crisp WebP frames:
  // Portrait phones load native 720x1080 vertical Full HD WebP (3x sharper, zero vertical upscale!)
  // Landscape phones, tablets, laptops & 4K load crisp 1600x900 widescreen HD WebP.
  useEffect(() => {
    const isPortraitMobile = window.innerHeight > window.innerWidth && window.innerWidth < 900;
    const basePath = isPortraitMobile ? '/frames-mobile' : '/frames';
    let cancelled = false;

    const loadSingle = (idx: number, priority: 'high' | 'low' | 'auto' = 'auto') => {
      const img = new Image();
      img.decoding = 'async';
      if ('fetchPriority' in img) {
        (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = priority;
      }
      img.src = `${basePath}/frame_${padFrame(idx + 1)}.webp?v=2`;
      img.onload = () => {
        if (cancelled) return;
        const commit = () => {
          if (cancelled) return;
          framesRef.current[idx] = img;
          if (idx === Math.round(displayedFrameRef.current) || idx === 0) {
            drawFrameAt(Math.round(displayedFrameRef.current), true);
          }
        };
        if (typeof img.decode === 'function') {
          img.decode().then(commit).catch(commit);
        } else {
          commit();
        }
      };
    };

    // Priority 1: Instant first frame + progressive keyframes every 4 frames (30 smooth anchors across full scroll)
    loadSingle(0, 'high');
    for (let i = 4; i < TOTAL_FRAMES; i += 4) {
      loadSingle(i, 'auto');
    }

    // Priority 2: Fill remaining in-between frames during idle cycles without blocking scroll or UI thread
    let cursor = 1;
    let idleHandle: number | null = null;
    const winWithIdle = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const scheduleNext = (fn: () => void, delayMs: number) => {
      if (typeof winWithIdle.requestIdleCallback === 'function') {
        idleHandle = winWithIdle.requestIdleCallback(fn, { timeout: delayMs + 80 });
      } else {
        idleHandle = window.setTimeout(fn, delayMs);
      }
    };

    const loadNextBatch = () => {
      if (cancelled) return;
      let count = 0;
      while (cursor < TOTAL_FRAMES && count < 8) {
        if (cursor % 4 !== 0) {
          loadSingle(cursor, 'low');
          count++;
        }
        cursor++;
      }
      if (cursor < TOTAL_FRAMES) {
        scheduleNext(loadNextBatch, 32);
      }
    };
    const batchTimer = window.setTimeout(() => scheduleNext(loadNextBatch, 40), 120);

    return () => {
      cancelled = true;
      window.clearTimeout(batchTimer);
      if (idleHandle !== null) {
        if (typeof winWithIdle.cancelIdleCallback === 'function') {
          winWithIdle.cancelIdleCallback(idleHandle);
        } else {
          window.clearTimeout(idleHandle);
        }
      }
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.min(1, Math.max(0, latest));
    // Complete all 120 video frames smoothly across 0.00 -> 0.84 so the video completes
    // its full arc before receding, and reverses immediately when scrolling back up!
    const videoProgress = Math.min(1, clamped / 0.84);
    targetFrameRef.current = videoProgress * (TOTAL_FRAMES - 1);
    ensureSmoothLoop();

    if (clamped < 0.12) {
      if (scrollZoneRef.current !== 'hero') {
        scrollZoneRef.current = 'hero';
        setScrollZone('hero');
      }
      if (activeStageIdxRef.current !== -1) {
        activeStageIdxRef.current = -1;
        setActiveStageIdx(-1);
      }
      return;
    }

    if (clamped >= 0.83) {
      if (scrollZoneRef.current !== 'exiting') {
        scrollZoneRef.current = 'exiting';
        setScrollZone('exiting');
      }
      if (activeStageIdxRef.current !== -1) {
        activeStageIdxRef.current = -1;
        setActiveStageIdx(-1);
      }
      return;
    }

    if (scrollZoneRef.current !== 'stages') {
      scrollZoneRef.current = 'stages';
      setScrollZone('stages');
    }

    const idx = stages.findIndex((s, i) =>
      i === stages.length - 1
        ? clamped >= s.start && clamped < 0.83
        : clamped >= s.start && clamped < s.end,
    );

    if (idx !== -1) {
      const s = stages[idx];
      const local = Math.min(1, Math.max(0.04, (clamped - s.start) / (s.end - s.start)));
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${local})`;
      }
      if (activeStageIdxRef.current !== idx) {
        activeStageIdxRef.current = idx;
        setActiveStageIdx(idx);
        setLastStageIdx(idx);
      }
    }
  });

  const displayStage = stages[activeStageIdx >= 0 ? activeStageIdx : lastStageIdx];
  const isStageVisible = scrollZone === 'stages' && activeStageIdx >= 0;
  const isHeroZone = scrollZone === 'hero';
  const CtaArrow = isRtl ? ArrowDownLeft : ArrowDownRight;

  return (
    <section
      id="hero-scrollytelling"
      ref={containerRef}
      className="cinema-dark-zone relative z-10 h-[620vh] w-full bg-[#03130E]"
    >
      {/* 100dvh Anti-Jitter Sticky Viewport */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#03130E]">
        {/* Reversible Cinema Frame: smoothly scales back & dissolves on exit, emerges smoothly on scroll-up */}
        <motion.div
          style={{
            scale: cinemaScale,
            y: cinemaY,
            opacity: cinemaOpacity,
            borderRadius: cinemaRadius,
          }}
          className="relative h-full w-full overflow-hidden will-change-[transform,opacity]"
        >
          {/* 60fps Smoothly Interpolated Canvas */}
          <canvas
            ref={canvasRef}
            aria-label={t.hero.canvasAria}
            className="h-full w-full object-cover will-change-transform"
          />

          {/* Lighter Editorial Scrim so Drone Luxury Video Details Shine Clearly */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
              !isStageVisible
                ? 'bg-gradient-to-b from-[#03130E]/54 via-[#03130E]/12 to-[#03130E]/64'
                : 'bg-gradient-to-b from-[#03130E]/32 via-transparent to-[#03130E]/42'
            }`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(3,19,14,0.28)_100%)]"
          />

          {/* Velvet Emerald Exit Veil synced with recede */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: exitVeilOpacity }}
            className="pointer-events-none absolute inset-0 bg-[#03130E]"
          />

          {/* OPENING HERO OVERLAY (0% - 12%) — strictly hidden once Stage 1 begins */}
          <motion.div
            style={{
              opacity: heroOpacity,
              y: heroY,
              scale: heroScale,
              pointerEvents: isHeroZone && !isStageVisible ? 'auto' : 'none',
              visibility: isHeroZone && !isStageVisible ? 'visible' : 'hidden',
            }}
            aria-hidden={!isHeroZone || isStageVisible}
            className="hero-overlay-shell safe-px absolute inset-0 z-20 flex flex-col justify-between px-4 pb-6 pt-22 sm:px-6 sm:pb-10 sm:pt-28"
          >
          <div className="relative mx-auto flex w-full max-w-5xl 2xl:max-w-6xl flex-1 flex-col items-center justify-center text-center">
            {/* Soft invisible radial cushion scoped strictly behind text so bright video details never compete with reading */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[340px] w-[112%] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(3,19,14,0.68)_0%,rgba(3,19,14,0.34)_52%,transparent_78%)] sm:h-[400px]"
            />

            <div className="hero-top-badge mb-4 inline-flex items-center gap-2 rounded-full border border-[#DFB963]/38 bg-[#062018]/82 px-4 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#DFB963]" />
              <span className="font-ui text-[11px] font-semibold text-[#F4DC96] sm:text-xs">
                {t.hero.badge}
              </span>
            </div>

            <h1
              className={`hero-main-h1 max-w-4xl font-display text-[30px] font-bold text-[#F6F2E9] drop-shadow-[0_6px_28px_rgba(3,19,14,0.92)] sm:text-5xl md:text-6xl lg:text-[64px] ${
                isRtl ? 'leading-[1.38] sm:leading-[1.28]' : 'leading-[1.16]'
              }`}
            >
              {t.hero.headlinePrefix}{' '}
              <span className="text-gold-gradient">{t.hero.headlineHighlight}</span>
            </h1>

            <p className="hero-subcopy mt-4 max-w-2xl font-body text-[15.5px] leading-[1.85] text-[#F4F8F6] [text-shadow:0_2px_18px_rgba(3,19,14,0.96),0_1px_4px_rgba(3,19,14,0.9)] sm:mt-5 sm:text-[18px]">
              {t.hero.subheadlineBeforeOwner}{' '}
              <strong className="font-bold text-[#F4DC96]">{t.meta.ownerName}</strong>{' '}
              {t.hero.subheadlineAfterOwner}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-cta-row mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-8 sm:gap-3">
              <MagneticButton
                href="#apply-gateway"
                className="hero-cta-btn btn-royal-gold gold-shimmer-sweep inline-flex min-w-[215px] items-center justify-center gap-2.5 rounded-full px-6 py-3 font-display text-[15px] font-bold sm:min-w-0 sm:px-8 sm:py-3.5 sm:text-base"
              >
                <span className="relative z-10">{t.hero.ctaPrimary}</span>
                <CtaArrow className="relative z-10 h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href="#earnings"
                className="hero-cta-btn btn-royal-glass-emerald inline-flex min-w-[215px] items-center justify-center gap-2 rounded-full px-5 py-2.5 font-display text-[15px] font-bold backdrop-blur-md sm:min-w-0 sm:px-7 sm:py-3.5 sm:text-base"
              >
                <span>{t.hero.ctaSecondary}</span>
              </MagneticButton>
            </div>
          </div>

          {/* 3 Real Numbers Bar */}
          <div className="mx-auto w-full max-w-4xl">
            <div className="hero-stats-bar glass-emerald-strong grid grid-cols-3 divide-x divide-[#DFB963]/18 rounded-2xl px-2 py-3.5 rtl:divide-x-reverse sm:px-6 sm:py-5">
              <div className="px-2 text-center">
                <p className="hero-stats-num font-ui text-xl font-extrabold text-gold-gradient sm:text-3xl" dir="ltr">
                  0$
                </p>
                <p className="mt-1 font-ui text-[11px] font-medium text-[#C8DBD2] sm:text-xs">
                  {t.hero.stats.zeroLabel}
                </p>
              </div>
              <div className="px-2 text-center">
                <p className="hero-stats-num font-ui text-xl font-extrabold text-[#28D49E] sm:text-3xl" dir="ltr">
                  80%
                </p>
                <p className="mt-1 font-ui text-[11px] font-medium text-[#C8DBD2] sm:text-xs">
                  {t.hero.stats.commissionLabel}
                </p>
              </div>
              <div className="px-2 text-center">
                <p className="hero-stats-num font-ui text-xl font-extrabold text-[#F6F2E9] sm:text-3xl">
                  {t.hero.stats.minutesValue}
                </p>
                <p className="mt-1 font-ui text-[11px] font-medium text-[#C8DBD2] sm:text-xs">
                  {t.hero.stats.minutesLabel}
                </p>
              </div>
            </div>

            {/* Prominent Animated Scroll-Down Guide Pill (Crystal-Clear on Mobile & Desktop) */}
            <div className="hero-scroll-hint mt-3.5 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  window.scrollBy({ top: window.innerHeight * 0.95, behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#DFB963]/55 bg-[#041A13]/85 px-4 py-2 text-[#F7E5AE] shadow-[0_8px_28px_rgba(3,19,14,0.65),0_0_20px_rgba(223,185,99,0.2)] backdrop-blur-md transition-all hover:border-[#F4DC96] hover:bg-[#082B20] cursor-pointer sm:px-5 sm:py-2"
              >
                {/* Animated Scroll Wheel / Touch Capsule */}
                <span
                  aria-hidden="true"
                  className="flex h-5 w-3.5 items-start justify-center rounded-full border border-[#F4DC96]/80 p-0.5"
                >
                  <motion.span
                    animate={{ y: [0, 7, 0], opacity: [1, 0.35, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-1.5 w-1 rounded-full bg-[#28D49E]"
                  />
                </span>
                <span className="font-ui text-xs font-bold tracking-normal text-[#F7E5AE] sm:text-[13px]">
                  {t.hero.scrollHint}
                </span>
                <motion.span
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex text-[#28D49E]"
                >
                  <ChevronsDown className="h-4 w-4" />
                </motion.span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* 4 EQUAL-DURATION NARRATIVE STAGES
            Kept permanently mounted in GPU compositor so backdrop-blur is 100% INSTANT from frame 0,
            and dissolves smoothly before the lower content sheet glides up! */}
        <motion.div
          style={{
            opacity: stageExitOpacity,
            y: stageExitY,
          }}
          className="pointer-events-none absolute inset-0 z-20"
        >
        <div
          aria-hidden={!isStageVisible}
          style={{
            opacity: isStageVisible ? 1 : 0,
            transform: isStageVisible
              ? 'translate3d(0, 0px, 0) scale(1)'
              : 'translate3d(0, 14px, 0) scale(0.985)',
            transition: 'opacity 260ms cubic-bezier(0.22, 1, 0.36, 1), transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
            visibility: isStageVisible ? 'visible' : 'hidden',
          }}
          className="stage-overlay-shell safe-px pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 pb-8 pt-20 will-change-[opacity,transform] sm:px-8"
        >
          <div className="stage-layout-stack flex w-full max-w-3xl flex-col items-center text-center">
            {/* Permanently Blurred Frosted Glass Word Frame — Instant Blur, ZERO Delay, ZERO text-stroke */}
            <div
              style={{
                backdropFilter: 'blur(18px) saturate(135%)',
                WebkitBackdropFilter: 'blur(18px) saturate(135%)',
                transform: 'translateZ(0)',
              }}
              className="stage-word-pill rounded-3xl border border-[#F6F2E9]/20 bg-[#051B14]/42 px-8 py-3.5 shadow-[0_20px_54px_rgba(3,19,14,0.48)] sm:px-14 sm:py-4.5"
            >
              <motion.h2
                key={displayStage.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="stage-word-title scrolly-frosted-word font-display text-5xl font-bold leading-tight sm:text-7xl md:text-8xl"
              >
                {displayStage.word}
              </motion.h2>
            </div>

            {/* Visual Connector Line Linking Display Word to Explanation Card */}
            <div className="stage-connector flex flex-col items-center">
              <span className="h-2.5 w-2.5 rounded-full border border-[#F4DC96] bg-[#1BC48E] shadow-[0_0_14px_#1BC48E]" />
              <div className="h-7 w-[1.5px] bg-gradient-to-b from-[#1BC48E] via-[#DFB963] to-[#DFB963]/30 sm:h-9" />
            </div>

            {/* Permanently Blurred Explanation Card — Instant Blur, GPU Progress Bar */}
            <div
              style={{
                backdropFilter: 'blur(22px) saturate(140%)',
                WebkitBackdropFilter: 'blur(22px) saturate(140%)',
                transform: 'translateZ(0)',
              }}
              className={`stage-card-box w-full max-w-xl rounded-2xl border border-[#DFB963]/28 bg-[#041812]/74 p-5 shadow-[0_24px_64px_rgba(0,0,0,0.48)] sm:p-6 ${
                isRtl ? 'text-right' : 'text-left'
              }`}
            >
              <motion.div
                key={`card-${displayStage.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-2.5 flex items-center justify-between gap-3">
                  <span className="font-ui text-xs font-bold text-[#F4DC96] sm:text-sm">
                    {displayStage.subtitle}
                  </span>
                  <span
                    className="rounded-full border border-[#DFB963]/30 bg-[#03130E]/75 px-2.5 py-0.5 font-ui text-[11px] font-semibold text-[#28D49E] tabular-nums"
                    dir="ltr"
                  >
                    {displayStage.indexLabel}
                  </span>
                </div>

                <p className="stage-card-desc font-body text-[15.5px] leading-[1.85] text-[#E3ECE8] sm:text-[17px]">
                  {displayStage.description}
                </p>
              </motion.div>

              {/* Thin Stage Progress Bar — Direct GPU scaleX (zero React re-renders!) */}
              <div className="mt-4">
                <div className="h-1 w-full overflow-hidden rounded-full bg-[#F6F2E9]/14">
                  <div
                    ref={progressFillRef}
                    style={{
                      transform: 'scaleX(0.06)',
                      transformOrigin: isRtl ? '100% 50%' : '0% 50%',
                    }}
                    className="h-full w-full rounded-full bg-gradient-to-l from-[#1BC48E] via-[#DFB963] to-[#F7E5AE] will-change-transform"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[11px] font-ui">
                  {stages.map((st, i) => (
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

            {/* Clear Persistent Keep-Scrolling Indicator + Direct Jump Option During the 4 Video Stages */}
            <div className="stage-scroll-cue pointer-events-auto mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DFB963]/45 bg-[#041A13]/82 px-4 py-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-md">
                <motion.span
                  animate={{ y: [0, 3.5, 0] }}
                  transition={{ duration: 1.25, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex text-[#28D49E]"
                >
                  <ChevronsDown className="h-4 w-4" />
                </motion.span>
                <span className="font-ui text-[11.5px] font-bold text-[#F4DC96] sm:text-xs">
                  {t.hero.keepScrollingHint}
                </span>
              </div>

              <a
                href="#main-content-sheet"
                className="inline-flex items-center gap-1 rounded-full border border-[#F6F2E9]/22 bg-[#03130E]/75 px-3.5 py-1.5 font-ui text-[11px] font-semibold text-[#C8DBD2] backdrop-blur-md transition-colors hover:border-[#28D49E]/60 hover:text-[#F6F2E9]"
              >
                <span>{t.hero.jumpToContent}</span>
                <ChevronsDown className="h-3.5 w-3.5 text-[#DFB963]" />
              </a>
            </div>
          </div>
        </div>
        </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
