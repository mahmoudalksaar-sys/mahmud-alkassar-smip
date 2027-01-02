import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent, useTransform } from 'framer-motion';
import { ArrowDownLeft, ArrowDownRight, ChevronsDown } from 'lucide-react';
import { BRAND_CONFIG } from '../config';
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

  // Opening Hero iOS-Notification Choreography inside the iPhone front screen:
  // 1) 0.00 -> 0.012: Two stacked frosted iOS notifications snug INSIDE the vertical iPhone glass screen
  // 2) 0.012 -> 0.085: As iPhone flips 180deg, Notification #1 glides RIGHT & Notification #2 glides LEFT out of the screen
  // 3) 0.090 -> 0.135: As camera dives into the golden lens, both fade out cleanly (and fly back in on scroll up!)
  const heroSplitOpacity = useTransform(scrollYProgress, [0, 0.09, 0.135], [1, 0.92, 0]);
  const heroGroupRightX = useTransform(scrollYProgress, [0, 0.012, 0.085, 0.135], ['0%', '0%', '126%', '162%']);
  const heroGroupLeftX = useTransform(scrollYProgress, [0, 0.012, 0.085, 0.135], ['0%', '0%', '-126%', '-162%']);
  const heroGroupRightY = useTransform(scrollYProgress, [0, 0.012, 0.085], [0, 0, 34]);
  const heroGroupLeftY = useTransform(scrollYProgress, [0, 0.012, 0.085], [0, 0, -34]);
  const heroNotifScale = useTransform(scrollYProgress, [0, 0.015, 0.085], [1, 1, 1.04]);
  const heroStatsOpacity = useTransform(scrollYProgress, [0, 0.065, 0.118], [1, 0.84, 0]);
  const heroStatsY = useTransform(scrollYProgress, [0, 0.118], [0, 24]);

  // Silky reversible cinema curtain-recede exit (0.85 -> 0.98) after the Earth globe climax
  const cinemaScale = useTransform(scrollYProgress, [0.85, 0.98], [1, 0.88]);
  const cinemaY = useTransform(scrollYProgress, [0.85, 0.98], [0, -36]);
  const cinemaOpacity = useTransform(scrollYProgress, [0.86, 0.98], [1, 0]);
  const cinemaRadius = useTransform(scrollYProgress, [0.85, 0.95], [0, 32]);
  const exitVeilOpacity = useTransform(scrollYProgress, [0.85, 0.97], [0, 0.85]);

  // Smooth fade-out of the 4th narrative stage (Global / Earth) right before the sheet glides up
  const stageExitOpacity = useTransform(scrollYProgress, [0.84, 0.885], [1, 0]);
  const stageExitY = useTransform(scrollYProgress, [0.84, 0.885], [0, -24]);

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
      img.src = `${basePath}/frame_${padFrame(idx + 1)}.webp?v=6`;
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
    // Complete all 120 video frames smoothly across 0.00 -> 0.85 so the glowing Earth globe
    // holds crisply during Stage 4 ("العالمية") before receding!
    const videoProgress = Math.min(1, clamped / 0.85);
    targetFrameRef.current = videoProgress * (TOTAL_FRAMES - 1);
    ensureSmoothLoop();

    if (clamped < 0.14) {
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

    if (clamped >= 0.885) {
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
        ? clamped >= s.start && clamped < 0.885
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
                : 'bg-[linear-gradient(to_top,rgba(3,19,14,0.92)_0%,rgba(3,19,14,0.62)_24%,rgba(3,19,14,0.14)_46%,transparent_66%,rgba(3,19,14,0.28)_100%)]'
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

          {/* OPENING HERO OVERLAY (0% - 14%) — Centered INSIDE iPhone Front Screen,
              Parts Symmetrically RIGHT & LEFT on 180deg Flip, and Vanishes Into the Camera Lens */}
          <div
            style={{
              pointerEvents: isHeroZone && !isStageVisible ? 'auto' : 'none',
              visibility: isHeroZone && !isStageVisible ? 'visible' : 'hidden',
            }}
            aria-hidden={!isHeroZone || isStageVisible}
            className="hero-overlay-shell safe-px absolute inset-0 z-20 flex flex-col justify-between px-4 pb-[calc(0.9rem+env(safe-area-inset-bottom,0px))] pt-20 sm:px-6 sm:pb-7 sm:pt-24 lg:px-10 lg:pt-28"
          >
          {/* Stacked iOS-Style Frosted Notifications Snug INSIDE the iPhone Screen —
              Pop in like real notifications, then glide out RIGHT & LEFT as the iPhone rotates 180deg */}
          <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-3 sm:gap-3.5">
            {/* NOTIFICATION #1 (Top): Headline Notification — Breaks out to the RIGHT */}
            <motion.div
              style={{
                x: heroGroupRightX,
                y: heroGroupRightY,
                scale: heroNotifScale,
                opacity: heroSplitOpacity,
              }}
              className="w-[258px] will-change-transform sm:w-[278px] lg:w-[294px]"
            >
              <motion.div
                initial={{ opacity: 0, y: -18, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 340, damping: 26, delay: 0.12 }}
                className={`rounded-[22px] border border-[#F6F2E9]/18 bg-[#051B14]/76 p-3.5 shadow-[0_18px_42px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl sm:p-4 ${
                  isRtl ? 'text-right' : 'text-left'
                }`}
              >
                {/* iOS Notification App Header */}
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <img
                      src={BRAND_CONFIG.logoPath}
                      alt={t.meta.ownerName}
                      className="h-5 w-5 shrink-0 rounded-md border border-[#DFB963]/55 object-cover"
                    />
                    <span className="truncate font-ui text-[10px] font-bold text-[#F4DC96]">
                      {t.hero.badge}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#28D49E] shadow-[0_0_8px_#28D49E]" />
                    <span className="font-ui text-[9.5px] font-medium text-[#A4BCB2]">
                      {isRtl ? 'الآن' : 'now'}
                    </span>
                  </div>
                </div>

                <h1
                  className={`hero-main-h1 font-display text-[21px] font-bold text-[#F6F2E9] sm:text-[24px] lg:text-[26px] ${
                    isRtl ? 'leading-[1.32]' : 'leading-[1.18]'
                  }`}
                >
                  <span>{t.hero.headlinePrefix}</span>{' '}
                  <span className="text-gold-gradient pb-0.5">{t.hero.headlineHighlight}</span>
                </h1>
              </motion.div>
            </motion.div>

            {/* NOTIFICATION #2 (Bottom): Invitation + CTA Notification — Breaks out to the LEFT */}
            <motion.div
              style={{
                x: heroGroupLeftX,
                y: heroGroupLeftY,
                scale: heroNotifScale,
                opacity: heroSplitOpacity,
              }}
              className="w-[258px] will-change-transform sm:w-[278px] lg:w-[294px]"
            >
              <motion.div
                initial={{ opacity: 0, y: -14, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26, delay: 0.28 }}
                className={`rounded-[22px] border border-[#DFB963]/28 bg-[#051B14]/78 p-3.5 shadow-[0_20px_46px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(244,220,150,0.18)] backdrop-blur-xl sm:p-4 ${
                  isRtl ? 'text-right' : 'text-left'
                }`}
              >
                {/* iOS Notification Sender Row */}
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/95 p-0.5">
                      <img
                        src="/products/dxn-logo.webp"
                        alt="DXN"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="truncate font-ui text-[10.5px] font-bold text-[#F6F2E9]">
                      {t.meta.ownerName}
                    </span>
                  </div>
                  <span className="shrink-0 font-ui text-[9.5px] font-medium text-[#A4BCB2]">
                    {isRtl ? 'دعوة مباشرة' : 'Direct Invite'}
                  </span>
                </div>

                <p className="hero-subcopy font-body text-[12px] leading-[1.7] text-[#E3ECE8] sm:text-[13px]">
                  {t.hero.subheadlineBeforeOwner}{' '}
                  <strong className="font-bold text-[#F4DC96]">{t.meta.ownerName}</strong>{' '}
                  {t.hero.subheadlineAfterOwner}
                </p>

                {/* Embedded Royal Gold Action Button inside Notification #2 */}
                <div className="hero-cta-row mt-3 flex justify-center">
                  <MagneticButton
                    href="#apply-gateway"
                    className="hero-cta-btn btn-royal-gold gold-shimmer-sweep inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2 font-display text-[13px] font-bold sm:py-2.5 sm:text-[14px]"
                  >
                    <span className="relative z-10">{t.hero.ctaPrimary}</span>
                    <CtaArrow className="relative z-10 h-3.5 w-3.5" />
                  </MagneticButton>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* 3 Real Numbers Bar + Scroll Guide */}
          <motion.div
            style={{ opacity: heroStatsOpacity, y: heroStatsY }}
            className="mx-auto w-full max-w-4xl will-change-transform"
          >
            <div className="hero-stats-bar glass-emerald-strong grid grid-cols-3 divide-x divide-[#DFB963]/18 rounded-2xl px-2 py-3 rtl:divide-x-reverse sm:px-6 sm:py-4">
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
                  37%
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
            <div className="hero-scroll-hint mt-3 flex justify-center">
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
          </motion.div>
        </div>

        {/* 4 EQUAL-DURATION NARRATIVE STAGES — Bottom-Third Cinema Layout
            Leaves the center 100% OPEN so the luxury product video shines completely unobstructed! */}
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
              ? 'translate3d(0, 0px, 0)'
              : 'translate3d(0, 18px, 0)',
            transition: 'opacity 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
            visibility: isStageVisible ? 'visible' : 'hidden',
          }}
          className={`stage-overlay-shell safe-px pointer-events-none absolute inset-0 flex flex-col justify-end px-4 pb-[calc(1.1rem+env(safe-area-inset-bottom,0px))] pt-20 will-change-[opacity,transform] sm:px-8 sm:pb-8 lg:px-12 lg:pb-10 ${
            isRtl ? 'text-right' : 'text-left'
          }`}
        >
          <div className="stage-layout-stack mx-auto w-full max-w-6xl 2xl:max-w-[1380px]">
            {/* Editorial Bottom-Third Copy Row — No heavy box blocking the video */}
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-8">
              <motion.div
                key={displayStage.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0 flex-1"
              >
                <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
                  <span
                    className="rounded-full border border-[#DFB963]/38 bg-[#03130E]/72 px-2.5 py-0.5 font-ui text-[11px] font-bold text-[#28D49E] tabular-nums backdrop-blur-sm"
                    dir="ltr"
                  >
                    {displayStage.indexLabel}
                  </span>
                  <span className="font-ui text-xs font-bold text-[#F4DC96] [text-shadow:0_2px_12px_rgba(3,19,14,0.95)] sm:text-sm">
                    {displayStage.subtitle}
                  </span>
                </div>

                <h2 className="stage-word-title font-display text-4xl font-extrabold leading-[1.12] text-[#E5C375] drop-shadow-[0_6px_26px_rgba(3,19,14,0.92)] sm:text-6xl lg:text-7xl">
                  {displayStage.word}
                </h2>

                <p className="stage-card-desc mt-2 max-w-2xl font-body text-[14.5px] leading-[1.78] text-[#F4F8F6] [text-shadow:0_2px_16px_rgba(3,19,14,0.98),0_1px_4px_rgba(3,19,14,0.95)] sm:text-[16.5px] lg:text-[17.5px]">
                  {displayStage.description}
                </p>
              </motion.div>

              {/* Compact Keep-Scrolling & Jump Actions docked discreetly at bottom-end */}
              <div className="stage-scroll-cue pointer-events-auto flex shrink-0 flex-wrap items-center gap-2 md:flex-col md:items-end">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DFB963]/40 bg-[#041A13]/78 px-3.5 py-1.5 shadow-[0_8px_22px_rgba(0,0,0,0.42)] backdrop-blur-md">
                  <motion.span
                    animate={{ y: [0, 3, 0] }}
                    transition={{ duration: 1.25, repeat: Infinity, ease: 'easeInOut' }}
                    className="inline-flex text-[#28D49E]"
                  >
                    <ChevronsDown className="h-3.5 w-3.5" />
                  </motion.span>
                  <span className="font-ui text-[11px] font-bold text-[#F4DC96] sm:text-xs">
                    {t.hero.keepScrollingHint}
                  </span>
                </div>

                <a
                  href="#main-content-sheet"
                  className="inline-flex items-center gap-1 rounded-full border border-[#F6F2E9]/22 bg-[#03130E]/72 px-3 py-1 font-ui text-[11px] font-semibold text-[#C8DBD2] backdrop-blur-md transition-colors hover:border-[#28D49E]/60 hover:text-[#F6F2E9]"
                >
                  <span>{t.hero.jumpToContent}</span>
                  <ChevronsDown className="h-3 w-3 text-[#DFB963]" />
                </a>
              </div>
            </div>

            {/* Razor-Thin Cinema Timeline Bar — Direct GPU scaleX (zero React re-renders!) */}
            <div className="mt-4 border-t border-[#F6F2E9]/14 pt-3 sm:mt-5">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#F6F2E9]/18">
                <div
                  ref={progressFillRef}
                  style={{
                    transform: 'scaleX(0.06)',
                    transformOrigin: isRtl ? '100% 50%' : '0% 50%',
                  }}
                  className="h-full w-full rounded-full bg-gradient-to-l from-[#1BC48E] via-[#DFB963] to-[#F7E5AE] will-change-transform"
                />
              </div>
              <div className="mt-2 flex items-center justify-between gap-2 font-ui text-[11px] sm:text-xs">
                {stages.map((st, i) => (
                  <span
                    key={st.id}
                    className={`transition-colors ${
                      i === activeStageIdx
                        ? 'font-bold text-[#F4DC96]'
                        : i < activeStageIdx
                          ? 'font-medium text-[#28D49E]'
                          : 'text-[#C8DBD2]/55'
                    }`}
                  >
                    {st.word}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
