import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent, useTransform } from 'framer-motion';
import { ArrowDownLeft, ArrowDownRight, ChevronsDown, Volume2, VolumeX } from 'lucide-react';
import { BRAND_CONFIG } from '../config';
import { useLanguage } from '../i18n/LanguageContext';
import { MagneticButton } from './MagneticButton';
import { playNotificationChime, unlockNotificationAudio } from '../utils/notificationSound';
import { triggerHaptic } from '../utils/haptics';

const TOTAL_FRAMES = 120;

// Exact mobile 9:16 vertical video scene windows (120 frames across 0.00 -> 0.85):
// Hero (Rear Golden iPhone -> Lens Dive): 0.00 -> 0.095
// 01 تأثيرك (Lingzhi Coffee): 0.095 -> 0.22
// 02 الروتين (Ganozhi Toothpaste + Reishi Powder): 0.22 -> 0.50
// 03 استدامة (All 3 DXN Products Orbiting): 0.50 -> 0.65
// 04 العالمية (Glowing Earth Globe): 0.65 -> 0.885
const MOBILE_HERO_END = 0.095;
const MOBILE_STAGE_WINDOWS: readonly [number, number][] = [
  [0.095, 0.22],
  [0.22, 0.5],
  [0.5, 0.65],
  [0.65, 0.885],
];

function checkIsPortraitMobile() {
  return typeof window !== 'undefined' && window.innerHeight > window.innerWidth && window.innerWidth < 900;
}

function padFrame(n: number) {
  return String(n).padStart(3, '0');
}

function getLiveClockStrings(isRtl: boolean) {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const mins = String(now.getMinutes()).padStart(2, '0');
  const dateStr = now.toLocaleDateString(isRtl ? 'ar-SA' : 'en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  return { time: `${hours}:${mins}`, date: dateStr };
}

export function ScrollytellingStage({ ready = true }: { ready?: boolean }) {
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
  const [isPortraitMobile, setIsPortraitMobile] = useState<boolean>(checkIsPortraitMobile);
  const isPortraitMobileRef = useRef<boolean>(isPortraitMobile);

  // iOS Lock-Screen Wake + Incoming Notification Choreography & Double Chime Sound
  const [clock, setClock] = useState(() => getLiveClockStrings(isRtl));
  const [screenAwake, setScreenAwake] = useState(false);
  const [notif1Visible, setNotif1Visible] = useState(false);
  const [notif2Visible, setNotif2Visible] = useState(false);
  const [islandExpanded, setIslandExpanded] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const soundEnabledRef = useRef(true);
  const pendingChimeRef = useRef(false);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    setClock(getLiveClockStrings(isRtl));
    const id = window.setInterval(() => setClock(getLiveClockStrings(isRtl)), 15000);
    return () => window.clearInterval(id);
  }, [isRtl]);

  // Unlock browser AudioContext on first user gesture and play pending chime if initial autoplay was blocked
  useEffect(() => {
    const handleUnlock = () => {
      unlockNotificationAudio();
      if (pendingChimeRef.current && soundEnabledRef.current) {
        pendingChimeRef.current = false;
        playNotificationChime('primary');
        window.setTimeout(() => {
          if (soundEnabledRef.current) playNotificationChime('secondary');
        }, 280);
      }
    };
    window.addEventListener('pointerdown', handleUnlock, { once: true, passive: true });
    window.addEventListener('keydown', handleUnlock, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleUnlock);
      window.removeEventListener('keydown', handleUnlock);
    };
  }, []);

  // Trigger iOS Screen Wake -> Dynamic Island Pulse -> Notif #1 (+Chime 1) -> Notif #2 (+Chime 2) once ready
  useEffect(() => {
    if (!ready) return;
    const tWake = window.setTimeout(() => setScreenAwake(true), 80);
    const tNotif1 = window.setTimeout(() => {
      setIslandExpanded(true);
      setNotif1Visible(true);
      triggerHaptic(12);
      if (soundEnabledRef.current) {
        const played = playNotificationChime('primary');
        if (!played) pendingChimeRef.current = true;
      }
    }, 300);
    const tNotif2 = window.setTimeout(() => {
      setNotif2Visible(true);
      triggerHaptic(10);
      if (soundEnabledRef.current && !pendingChimeRef.current) {
        playNotificationChime('secondary');
      }
    }, 640);
    const tIslandClose = window.setTimeout(() => setIslandExpanded(false), 1650);

    return () => {
      window.clearTimeout(tWake);
      window.clearTimeout(tNotif1);
      window.clearTimeout(tNotif2);
      window.clearTimeout(tIslandClose);
    };
  }, [ready]);

  const handleToggleSound = () => {
    unlockNotificationAudio();
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEnabledRef.current = next;
    pendingChimeRef.current = false;
    if (next) {
      setIslandExpanded(true);
      playNotificationChime('primary');
      window.setTimeout(() => playNotificationChime('secondary'), 260);
      window.setTimeout(() => setIslandExpanded(false), 1100);
    }
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Opening Hero iOS Lock-Screen & 3D Perspective-Locked Notification Choreography:
  // 1) 0.00 -> 0.012: Tilted at rotateY(15deg) skewY(1.2deg) glued INSIDE the iPhone glass screen
  // 2) 0.012 -> 0.085: Lock-screen chrome fades; Notifications straighten to 0deg & glide RIGHT / LEFT out of the screen
  // 3) 0.090 -> 0.135: As camera dives into the golden lens, both fade out cleanly (and reverse on scroll up!)
  const heroSplitOpacity = useTransform(scrollYProgress, [0, 0.09, 0.135], [1, 0.92, 0]);
  const lockChromeOpacity = useTransform(scrollYProgress, [0, 0.008, 0.03], [1, 0.85, 0]);
  const heroGroupRightX = useTransform(scrollYProgress, [0, 0.012, 0.085, 0.135], ['0%', '0%', '136%', '172%']);
  const heroGroupLeftX = useTransform(scrollYProgress, [0, 0.012, 0.085, 0.135], ['0%', '0%', '-136%', '-172%']);
  const heroGroupRightY = useTransform(scrollYProgress, [0, 0.012, 0.085], [0, 0, 26]);
  const heroGroupLeftY = useTransform(scrollYProgress, [0, 0.012, 0.085], [0, 0, -26]);
  const heroScreenRotateY = useTransform(scrollYProgress, [0, 0.012, 0.075], [10, 10, 0]);
  const heroScreenSkewY = useTransform(scrollYProgress, [0, 0.012, 0.075], [0.8, 0.8, 0]);
  const heroNotifScale = useTransform(scrollYProgress, [0, 0.015, 0.085], [1, 1, 1.08]);
  const heroStatsOpacity = useTransform(scrollYProgress, [0, 0.06, 0.115], [1, 0.84, 0]);
  const heroStatsY = useTransform(scrollYProgress, [0, 0.115], [0, 24]);

  // Portrait Mobile (Native 9:16 Rear-Lens Dive Video) faster notification split & fade:
  // Rear golden lenses dive fast (f001 -> f013 = 0.00 -> 0.095), so notifications split cleanly right/left & vanish into lens
  const mobileSplitOpacity = useTransform(scrollYProgress, [0, 0.055, 0.092], [1, 0.9, 0]);
  const mobileRightX = useTransform(scrollYProgress, [0, 0.006, 0.058, 0.092], ['0%', '0%', '115%', '150%']);
  const mobileLeftX = useTransform(scrollYProgress, [0, 0.006, 0.058, 0.092], ['0%', '0%', '-115%', '-150%']);
  const mobileStatsOpacity = useTransform(scrollYProgress, [0, 0.045, 0.088], [1, 0.85, 0]);
  const mobileStatsY = useTransform(scrollYProgress, [0, 0.088], [0, 20]);
  const mobileChromeOpacity = useTransform(scrollYProgress, [0, 0.01, 0.04], [1, 0.85, 0]);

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
      const nextPortrait = checkIsPortraitMobile();
      if (nextPortrait !== isPortraitMobileRef.current) {
        isPortraitMobileRef.current = nextPortrait;
        setIsPortraitMobile(nextPortrait);
      }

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
  // Portrait phones load native 720x1280 9:16 vertical Full HD WebP (?v=7)
  // Landscape phones, tablets, laptops & 4K load crisp 1600x900 widescreen HD WebP (?v=6)
  useEffect(() => {
    const basePath = isPortraitMobile ? '/frames-mobile' : '/frames';
    const frameVersion = isPortraitMobile ? 'v=7' : 'v=6';
    framesRef.current = Array(TOTAL_FRAMES).fill(null);
    lastDrawnIdxRef.current = -1;
    let cancelled = false;

    const loadSingle = (idx: number, priority: 'high' | 'low' | 'auto' = 'auto') => {
      const img = new Image();
      img.decoding = 'async';
      if ('fetchPriority' in img) {
        (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = priority;
      }
      img.src = `${basePath}/frame_${padFrame(idx + 1)}.webp?${frameVersion}`;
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
  }, [isPortraitMobile]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.min(1, Math.max(0, latest));
    // Complete all 120 video frames smoothly across 0.00 -> 0.85 so the glowing Earth globe
    // holds crisply during Stage 4 ("العالمية") before receding!
    const videoProgress = Math.min(1, clamped / 0.85);
    targetFrameRef.current = videoProgress * (TOTAL_FRAMES - 1);
    ensureSmoothLoop();

    const portrait = isPortraitMobileRef.current;
    const heroCutoff = portrait ? MOBILE_HERO_END : 0.14;

    if (clamped < heroCutoff) {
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

    const getWindow = (i: number): [number, number] =>
      portrait && MOBILE_STAGE_WINDOWS[i]
        ? [MOBILE_STAGE_WINDOWS[i][0], MOBILE_STAGE_WINDOWS[i][1]]
        : [stages[i].start, stages[i].end];

    const idx = stages.findIndex((_, i) => {
      const [start, end] = getWindow(i);
      return i === stages.length - 1
        ? clamped >= start && clamped < 0.885
        : clamped >= start && clamped < end;
    });

    if (idx !== -1) {
      const [start, end] = getWindow(idx);
      const local = Math.min(1, Math.max(0.04, (clamped - start) / (end - start)));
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

          {/* OPENING HERO OVERLAY (0% - 14%) — Dead-Center Over the iPhone Glass Screen */}
          <div
            style={{
              pointerEvents: isHeroZone && !isStageVisible ? 'auto' : 'none',
              visibility: isHeroZone && !isStageVisible ? 'visible' : 'hidden',
            }}
            aria-hidden={!isHeroZone || isStageVisible}
            className="hero-overlay-shell safe-px absolute inset-0 z-20"
          >
          {/* Discreet Sound Toggle Pill for Notification Chime */}
          <motion.div
            style={{ opacity: isPortraitMobile ? mobileChromeOpacity : lockChromeOpacity }}
            className={`pointer-events-auto absolute z-30 ${
              isPortraitMobile
                ? isRtl
                  ? 'left-3 top-[66px]'
                  : 'right-3 top-[66px]'
                : isRtl
                  ? 'left-4 top-20 sm:left-8 sm:top-24'
                  : 'right-4 top-20 sm:right-8 sm:top-24'
            }`}
          >
            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={soundEnabled ? (isRtl ? 'كتم صوت الإشعار' : 'Mute chime') : (isRtl ? 'تشغيل صوت الإشعار' : 'Play chime')}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DFB963]/35 bg-[#041A13]/78 px-2.5 py-1.5 font-ui text-[10.5px] font-semibold text-[#F4DC96] backdrop-blur-md transition-all hover:border-[#F4DC96] hover:bg-[#082B20] cursor-pointer sm:px-3"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-[#28D49E]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-[#A4BCB2]" />
              )}
              <span className="hidden sm:inline">
                {soundEnabled
                  ? isRtl
                    ? 'صوت الإشعار'
                    : 'Chime On'
                  : isRtl
                    ? 'مكتوم'
                    : 'Muted'}
              </span>
            </button>
          </motion.div>

          {isPortraitMobile ? (
            /* PORTRAIT MOBILE HERO — Native 9:16 Rear Golden iPhone Lenses Frame:
               Top emerald zone holds Notification #1, center (25%–54%) stays 100% OPEN for the 3 golden lenses,
               and Notification #2 sits cleanly over the lower matte back — splitting RIGHT & LEFT into the lens dive! */
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between px-4 pb-[calc(154px+env(safe-area-inset-bottom,0px))] pt-[104px]">
              {/* NOTIFICATION #1 (Top Emerald Zone — above the golden lenses) -> Detaches RIGHT */}
              <motion.div
                style={{
                  x: mobileRightX,
                  opacity: mobileSplitOpacity,
                }}
                className="pointer-events-auto w-full max-w-[330px] will-change-transform"
              >
                <motion.div
                  initial={{ opacity: 0, y: -22, scale: 0.9 }}
                  animate={
                    notif1Visible
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: -22, scale: 0.9 }
                  }
                  transition={{ type: 'spring', stiffness: 360, damping: 25 }}
                  className="rounded-[20px] border border-[#F7E5AE]/30 bg-[#051B14]/76 px-3.5 py-3 text-center shadow-[0_14px_34px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-xl"
                >
                  <div className="mb-1.5 flex items-center justify-between gap-1.5">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <img
                        src={BRAND_CONFIG.logoPath}
                        alt={t.meta.ownerName}
                        className="h-4 w-4 shrink-0 rounded-[5px] border border-[#DFB963]/55 object-cover"
                      />
                      <span className="truncate font-ui text-[9.5px] font-bold text-[#F4DC96]">
                        {t.hero.badge}
                      </span>
                    </div>
                    <span className="shrink-0 font-ui text-[8.5px] font-medium text-[#C8DBD2]">
                      {isRtl ? 'الآن' : 'now'}
                    </span>
                  </div>

                  <h1
                    className={`hero-main-h1 font-display text-[19px] font-bold text-[#F6F2E9] ${
                      isRtl ? 'leading-[1.32]' : 'leading-[1.18]'
                    }`}
                  >
                    <span>{t.hero.headlinePrefix}</span>{' '}
                    <span className="text-gold-gradient pb-0.5">{t.hero.headlineHighlight}</span>
                  </h1>
                </motion.div>
              </motion.div>

              {/* NOTIFICATION #2 (Lower Matte Panel — below the golden lenses) -> Detaches LEFT */}
              <motion.div
                style={{
                  x: mobileLeftX,
                  opacity: mobileSplitOpacity,
                }}
                className="pointer-events-auto w-full max-w-[330px] will-change-transform"
              >
                <motion.div
                  initial={{ opacity: 0, y: 18, scale: 0.9 }}
                  animate={
                    notif2Visible
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 18, scale: 0.9 }
                  }
                  transition={{ type: 'spring', stiffness: 330, damping: 25 }}
                  className="rounded-[20px] border border-[#DFB963]/36 bg-[#051B14]/82 px-3.5 py-3 text-center shadow-[0_16px_38px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(244,220,150,0.24)] backdrop-blur-xl"
                >
                  <div className="mb-1 flex items-center justify-between gap-1.5">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] bg-white/95 p-0.5">
                        <img
                          src="/products/dxn-logo.webp"
                          alt="DXN"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <span className="truncate font-ui text-[10px] font-bold text-[#F6F2E9]">
                        {t.meta.ownerName}
                      </span>
                    </div>
                    <span className="shrink-0 font-ui text-[8.5px] font-medium text-[#28D49E]">
                      {isRtl ? 'دعوة مباشرة' : 'Direct Invite'}
                    </span>
                  </div>

                  <p className="hero-subcopy font-body text-[11.5px] leading-[1.64] text-[#E3ECE8]">
                    {t.hero.subheadlineBeforeOwner}{' '}
                    <strong className="font-bold text-[#F4DC96]">{t.meta.ownerName}</strong>{' '}
                    {t.hero.subheadlineAfterOwner}
                  </p>

                  <div className="hero-cta-row mt-2.5 flex justify-center">
                    <MagneticButton
                      href="#apply-gateway"
                      className="hero-cta-btn btn-royal-gold gold-shimmer-sweep inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2 font-display text-[12.5px] font-bold"
                    >
                      <span className="relative z-10">{t.hero.ctaPrimary}</span>
                      <CtaArrow className="relative z-10 h-3.5 w-3.5" />
                    </MagneticButton>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          ) : (
            /* DESKTOP / LANDSCAPE HERO — 3D Perspective-Locked Full-Lit iPhone Front Glass Lock Screen
               Pixel-matched to exact frame_001.webp glass bounds: centerX = 50% + 1.24dvh, size = 31.2dvh x 77dvh */
            <div
              style={{ perspective: '1000px' }}
              className="pointer-events-none absolute inset-0 overflow-visible"
            >
            <motion.div
              style={{
                left: 'calc(50% + 1.24dvh)',
                top: '50.4%',
                x: '-50%',
                y: '-50%',
                rotateY: heroScreenRotateY,
                skewY: heroScreenSkewY,
                transformStyle: 'preserve-3d',
              }}
              className="pointer-events-auto absolute flex h-[77dvh] w-[min(74vw,31.2dvh)] flex-col items-center justify-between px-[1.6dvh] pb-[2.2dvh] pt-[2.4dvh] text-center"
            >
              {/* 1. FULL IPHONE GLASS SCREEN ILLUMINATION — Lights up the ENTIRE screen when notifications arrive! */}
              <motion.div
                aria-hidden="true"
                style={{ opacity: lockChromeOpacity }}
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[4.2dvh]"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={screenAwake ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full rounded-[4.2dvh] border border-[#F4DC96]/42 bg-[radial-gradient(ellipse_at_50%_22%,rgba(247,229,174,0.34)_0%,rgba(27,196,142,0.22)_38%,rgba(8,46,34,0.44)_76%,rgba(3,19,14,0.32)_100%)] shadow-[inset_0_0_36px_rgba(247,229,174,0.26),inset_0_1px_0_rgba(255,255,255,0.45),0_0_44px_rgba(223,185,99,0.24)]"
                >
                  {/* Soft Diagonal Screen-Wake Light Sweep across the full glass */}
                  <motion.div
                    initial={{ x: '-120%', opacity: 0 }}
                    animate={screenAwake ? { x: '130%', opacity: [0, 0.65, 0] } : { opacity: 0 }}
                    transition={{ duration: 1.05, delay: 0.12, ease: 'easeOut' }}
                    className="absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#F7E5AE]/40 to-transparent"
                  />
                </motion.div>
              </motion.div>

              {/* Top Section inside glass: Dynamic Island + Live Visitor Clock */}
              <div className="relative z-10 flex w-full flex-col items-center">
                {/* 2. Interactive Mini Dynamic Island Pulse */}
                <motion.div
                  style={{ opacity: lockChromeOpacity }}
                  className="mb-[1.2dvh] flex justify-center"
                >
                  <motion.div
                    animate={{
                      width: islandExpanded ? 116 : 62,
                      borderColor: islandExpanded ? 'rgba(223,185,99,0.65)' : 'rgba(255,255,255,0.12)',
                    }}
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="flex h-[2.2dvh] min-h-[18px] items-center justify-center gap-1.5 overflow-hidden rounded-full border bg-[#020A07]/95 px-2.5 shadow-[0_4px_14px_rgba(0,0,0,0.75)]"
                  >
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                        islandExpanded
                          ? 'bg-[#28D49E] shadow-[0_0_8px_#28D49E]'
                          : 'bg-[#1BC48E]/45'
                      }`}
                    />
                    {islandExpanded && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="whitespace-nowrap font-ui text-[9px] font-bold tracking-wider text-[#F4DC96]"
                        dir="ltr"
                      >
                        DXN SMIP
                      </motion.span>
                    )}
                  </motion.div>
                </motion.div>

                {/* 3. Live Visitor iPhone Lock-Screen Clock & Date */}
                <motion.div
                  style={{ opacity: lockChromeOpacity }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: screenAwake ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-center select-none"
                >
                  <p className="font-ui text-[10px] font-medium text-[#F6F2E9]/88 [text-shadow:0_1px_10px_rgba(0,0,0,0.6)]">
                    {clock.date}
                  </p>
                  <p
                    dir="ltr"
                    className="mt-0.5 font-ui text-[clamp(26px,4.2dvh,38px)] font-bold leading-none tracking-tight text-[#FFFFFF] [text-shadow:0_4px_22px_rgba(0,0,0,0.6)] tabular-nums"
                  >
                    {clock.time}
                  </p>
                </motion.div>
              </div>

              {/* 4. Stacked Incoming iOS Notifications — Centered Dead-Middle Inside the Full-Lit Glass */}
              <div className="relative z-10 my-auto flex w-full flex-col items-center gap-2.5 sm:gap-3">
                {/* NOTIFICATION #1 (Top): Headline Notification — Detaches RIGHT */}
                <motion.div
                  style={{
                    x: heroGroupRightX,
                    y: heroGroupRightY,
                    scale: heroNotifScale,
                    opacity: heroSplitOpacity,
                  }}
                  className="w-full will-change-transform"
                >
                  <motion.div
                    initial={{ opacity: 0, y: -22, scale: 0.88 }}
                    animate={
                      notif1Visible
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0, y: -22, scale: 0.88 }
                    }
                    transition={{ type: 'spring', stiffness: 360, damping: 25 }}
                    className="rounded-[20px] border border-[#F7E5AE]/28 bg-[#051B14]/78 p-3 text-center shadow-[0_14px_34px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.24)] backdrop-blur-2xl sm:p-3.5"
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-1.5">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <img
                          src={BRAND_CONFIG.logoPath}
                          alt={t.meta.ownerName}
                          className="h-4 w-4 shrink-0 rounded-[5px] border border-[#DFB963]/55 object-cover sm:h-4.5 sm:w-4.5"
                        />
                        <span className="truncate font-ui text-[9px] font-bold text-[#F4DC96] sm:text-[9.5px]">
                          {t.hero.badge}
                        </span>
                      </div>
                      <span className="shrink-0 font-ui text-[8.5px] font-medium text-[#C8DBD2]">
                        {isRtl ? 'الآن' : 'now'}
                      </span>
                    </div>

                    <h1
                      className={`hero-main-h1 font-display text-[clamp(16px,2.2dvh,21px)] font-bold text-[#F6F2E9] ${
                        isRtl ? 'leading-[1.32]' : 'leading-[1.18]'
                      }`}
                    >
                      <span>{t.hero.headlinePrefix}</span>{' '}
                      <span className="text-gold-gradient pb-0.5">{t.hero.headlineHighlight}</span>
                    </h1>
                  </motion.div>
                </motion.div>

                {/* NOTIFICATION #2 (Bottom): Invitation + CTA Notification — Detaches LEFT */}
                <motion.div
                  style={{
                    x: heroGroupLeftX,
                    y: heroGroupLeftY,
                    scale: heroNotifScale,
                    opacity: heroSplitOpacity,
                  }}
                  className="w-full will-change-transform"
                >
                  <motion.div
                    initial={{ opacity: 0, y: -18, scale: 0.88 }}
                    animate={
                      notif2Visible
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0, y: -18, scale: 0.88 }
                    }
                    transition={{ type: 'spring', stiffness: 330, damping: 25 }}
                    className="rounded-[20px] border border-[#DFB963]/35 bg-[#051B14]/82 p-3 text-center shadow-[0_16px_38px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(244,220,150,0.26)] backdrop-blur-2xl sm:p-3.5"
                  >
                    <div className="mb-1 flex items-center justify-between gap-1.5">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] bg-white/95 p-0.5 sm:h-4.5 sm:w-4.5">
                          <img
                            src="/products/dxn-logo.webp"
                            alt="DXN"
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <span className="truncate font-ui text-[9.5px] font-bold text-[#F6F2E9] sm:text-[10px]">
                          {t.meta.ownerName}
                        </span>
                      </div>
                      <span className="shrink-0 font-ui text-[8.5px] font-medium text-[#28D49E]">
                        {isRtl ? 'دعوة مباشرة' : 'Direct Invite'}
                      </span>
                    </div>

                    <p className="hero-subcopy font-body text-[clamp(10.5px,1.35dvh,12px)] leading-[1.64] text-[#E3ECE8]">
                      {t.hero.subheadlineBeforeOwner}{' '}
                      <strong className="font-bold text-[#F4DC96]">{t.meta.ownerName}</strong>{' '}
                      {t.hero.subheadlineAfterOwner}
                    </p>

                    <div className="hero-cta-row mt-2.5 flex justify-center">
                      <MagneticButton
                        href="#apply-gateway"
                        className="hero-cta-btn btn-royal-gold gold-shimmer-sweep inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-1.5 font-display text-[12px] font-bold sm:py-2 sm:text-[13px]"
                      >
                        <span className="relative z-10">{t.hero.ctaPrimary}</span>
                        <CtaArrow className="relative z-10 h-3.5 w-3.5" />
                      </MagneticButton>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              {/* 5. Authentic iOS Lock-Screen Home Indicator inside bottom glass */}
              <motion.div
                style={{ opacity: lockChromeOpacity }}
                className="relative z-10 flex flex-col items-center gap-1 select-none"
              >
                <span className="font-ui text-[9px] font-medium text-[#F6F2E9]/82 [text-shadow:0_1px_8px_rgba(0,0,0,0.65)]">
                  {isRtl ? 'مرّر لفتح القصة' : 'Scroll to unlock'}
                </span>
                <span
                  aria-hidden="true"
                  className="block h-[3.5px] w-20 rounded-full bg-white/80 shadow-[0_0_12px_rgba(255,255,255,0.45)]"
                />
              </motion.div>
            </motion.div>
          </div>
          )}

          {/* 3 Real Numbers Bar + Scroll Guide docked cleanly at bottom without pushing centered phone */}
          <motion.div
            style={{
              opacity: isPortraitMobile ? mobileStatsOpacity : heroStatsOpacity,
              y: isPortraitMobile ? mobileStatsY : heroStatsY,
            }}
            className="absolute inset-x-0 bottom-[calc(0.6rem+env(safe-area-inset-bottom,0px))] z-20 mx-auto w-full max-w-4xl px-4 will-change-transform sm:bottom-4 sm:px-6"
          >
            <div className="hero-stats-bar glass-emerald-strong grid grid-cols-3 divide-x divide-[#DFB963]/18 rounded-2xl px-2 py-2 rtl:divide-x-reverse sm:px-6 sm:py-3">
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
