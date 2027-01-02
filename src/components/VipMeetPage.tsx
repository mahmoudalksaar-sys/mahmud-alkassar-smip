import { useEffect, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from 'react';
import {
  AlertCircle,
  CalendarClock,
  Check,
  CheckCircle2,
  Copy,
  Globe,
  Loader2,
  Mail,
  Maximize,
  MessageCircle,
  Minimize,
  Moon,
  Pause,
  Play,
  ShieldCheck,
  Sun,
  Video,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config';
import { useLanguage } from '../i18n/LanguageContext';
import { useTheme } from '../theme/ThemeContext';
import { DxnOfficialLogo } from './DxnOfficialLogo';
import { triggerHaptic } from '../utils/haptics';

const VIP_HLS_URL = '/videos/hls/index.m3u8?v=1';
const VIP_VIDEO_POSTER = '/videos/vip-poster.webp?v=2';

function formatVideoTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const TIME_SLOTS_AR = ['صباحاً (10ص - 1م)', 'عصراً (2م - 6م)', 'مساءً (7م - 10م)'];
const TIME_SLOTS_EN = ['Morning (10AM - 1PM)', 'Afternoon (2PM - 6PM)', 'Evening (7PM - 10PM)'];

const COUNTRIES_AR = [
  'الإمارات العربية المتحدة',
  'المملكة العربية السعودية',
  'الكويت',
  'قطر',
  'البحرين',
  'سلطنة عُمان',
  'الأردن',
  'تركيا',
  'مصر',
  'دولة أخرى',
];

const COUNTRIES_EN = [
  'United Arab Emirates',
  'Saudi Arabia',
  'Kuwait',
  'Qatar',
  'Bahrain',
  'Oman',
  'Jordan',
  'Turkey',
  'Egypt',
  'Other Country',
];

const FOLLOWER_TIERS = ['50K - 100K', '100K - 500K', '500K - 1M', '1M+'];

function formatClock(time24: string, isRtl: boolean): string {
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  if (Number.isNaN(h)) return time24;
  const period = isRtl ? (h >= 12 ? 'م' : 'ص') : h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${mStr || '00'} ${period}`;
}

export function VipMeetPage() {
  const { lang, isRtl, toggleLang } = useLanguage();
  const { isLight, toggleTheme } = useTheme();

  const countries = isRtl ? COUNTRIES_AR : COUNTRIES_EN;
  const timeSlots = isRtl ? TIME_SLOTS_AR : TIME_SLOTS_EN;

  const [fullName, setFullName] = useState('');
  const [country, setCountry] = useState(countries[0]);
  const [accountUrl, setAccountUrl] = useState('');
  const [followers, setFollowers] = useState('50K - 100K');
  const [timeSlotIdx, setTimeSlotIdx] = useState<number | 'custom'>(2);
  const [customDate, setCustomDate] = useState('');
  const [customTime, setCustomTime] = useState('');
  const [contactChannel, setContactChannel] = useState<'whatsapp' | 'email'>('whatsapp');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState<'whatsapp' | 'email' | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // Bespoke Native Full HD 1080p HLS Video Player State (100% on-site, zero YouTube links)
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerBoxRef = useRef<HTMLDivElement>(null);
  const hideControlsTimerRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(315);
  const [playbackRate, setPlaybackRate] = useState<1 | 1.25 | 1.5>(1);

  // Attach crisp 1080p Full HD HLS stream (native on Safari/iOS, hls.js on Chrome/Edge/Android/Firefox)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let hlsInstance: { destroy: () => void } | null = null;
    let cancelled = false;

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = VIP_HLS_URL;
    } else {
      import('hls.js')
        .then(({ default: Hls }) => {
          if (cancelled || !videoRef.current) return;
          if (Hls.isSupported()) {
            const hls = new Hls({
              enableWorker: true,
              capLevelToPlayerSize: false,
              maxBufferLength: 30,
              maxMaxBufferLength: 60,
            });
            hls.loadSource(VIP_HLS_URL);
            hls.attachMedia(videoRef.current);
            hlsInstance = hls;
          } else {
            videoRef.current.src = VIP_HLS_URL;
          }
        })
        .catch(() => {
          if (!cancelled && videoRef.current) {
            videoRef.current.src = VIP_HLS_URL;
          }
        });
    }

    return () => {
      cancelled = true;
      hlsInstance?.destroy();
    };
  }, []);

  // Track Fullscreen state & auto-unlock mobile screen orientation on exit
  useEffect(() => {
    const video = videoRef.current;
    const syncFs = () => {
      const doc = document as Document & { webkitFullscreenElement?: Element | null };
      const fsActive = Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
      setIsFullscreen(fsActive);
      if (!fsActive) {
        try {
          (screen.orientation as ScreenOrientation & { unlock?: () => void })?.unlock?.();
        } catch {
          // Ignore on browsers that don't support orientation unlock
        }
      }
    };

    const onIosFsEnd = () => setIsFullscreen(false);
    const onIosFsBegin = () => setIsFullscreen(true);

    document.addEventListener('fullscreenchange', syncFs);
    document.addEventListener('webkitfullscreenchange', syncFs);
    video?.addEventListener('webkitbeginfullscreen', onIosFsBegin);
    video?.addEventListener('webkitendfullscreen', onIosFsEnd);

    return () => {
      document.removeEventListener('fullscreenchange', syncFs);
      document.removeEventListener('webkitfullscreenchange', syncFs);
      video?.removeEventListener('webkitbeginfullscreen', onIosFsBegin);
      video?.removeEventListener('webkitendfullscreen', onIosFsEnd);
      if (hideControlsTimerRef.current !== null) {
        window.clearTimeout(hideControlsTimerRef.current);
      }
    };
  }, []);

  const revealControlsTemporarily = () => {
    setControlsVisible(true);
    if (hideControlsTimerRef.current !== null) {
      window.clearTimeout(hideControlsTimerRef.current);
    }
    hideControlsTimerRef.current = window.setTimeout(() => {
      if (videoRef.current && !videoRef.current.paused) {
        setControlsVisible(false);
      }
    }, 3200);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    triggerHaptic(8);
    if (v.paused) {
      setHasStarted(true);
      v.play().catch(() => {});
      revealControlsTemporarily();
    } else {
      v.pause();
      setControlsVisible(true);
    }
  };

  const handleVideoSurfacePointerUp = (e: ReactPointerEvent<HTMLVideoElement>) => {
    if (e.pointerType === 'touch') {
      if (!isPlaying) {
        togglePlay();
      } else if (!controlsVisible) {
        revealControlsTemporarily();
      } else {
        setControlsVisible(false);
      }
      return;
    }
    togglePlay();
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
    revealControlsTemporarily();
  };

  const cycleSpeed = () => {
    const v = videoRef.current;
    if (!v) return;
    const next: 1 | 1.25 | 1.5 = playbackRate === 1 ? 1.25 : playbackRate === 1.25 ? 1.5 : 1;
    v.playbackRate = next;
    setPlaybackRate(next);
    revealControlsTemporarily();
  };

  const seekToClientX = (clientX: number, rect: DOMRect) => {
    const v = videoRef.current;
    if (!v || !duration) return;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    v.currentTime = ratio * duration;
    setCurrentTime(v.currentTime);
    revealControlsTemporarily();
  };

  const handleFullscreen = async () => {
    const box = playerBoxRef.current as
      | (HTMLDivElement & { webkitRequestFullscreen?: () => Promise<void> | void })
      | null;
    const v = videoRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;
    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void> | void;
    };

    revealControlsTemporarily();

    if (doc.fullscreenElement || doc.webkitFullscreenElement) {
      try {
        if (doc.exitFullscreen) await doc.exitFullscreen();
        else if (doc.webkitExitFullscreen) await doc.webkitExitFullscreen();
      } catch {
        // Ignore
      }
      try {
        (screen.orientation as ScreenOrientation & { unlock?: () => void })?.unlock?.();
      } catch {
        // Ignore
      }
      return;
    }

    // Standard Fullscreen + automatic Landscape rotation on mobile phones
    if (box?.requestFullscreen) {
      try {
        await box.requestFullscreen();
        try {
          await (
            screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> }
          )?.lock?.('landscape');
        } catch {
          // Desktop browsers or locked orientation ignore silently
        }
        return;
      } catch {
        // Fall through to WebKit fallback (iOS Safari)
      }
    } else if (box?.webkitRequestFullscreen) {
      try {
        await box.webkitRequestFullscreen();
        try {
          await (
            screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> }
          )?.lock?.('landscape');
        } catch {
          // Ignore
        }
        return;
      } catch {
        // Fall through to iOS native fullscreen
      }
    }

    // iPhone / iPad Safari native full-screen landscape player
    if (v?.webkitEnterFullscreen) {
      v.webkitEnterFullscreen();
    }
  };

  const localTimezone =
    typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : '';

  const isCustom = timeSlotIdx === 'custom';
  const resolvedDay =
    isCustom && customDate ? customDate : isRtl ? 'أقرب وقت مناسب' : 'Earliest convenient day';
  const resolvedTime = isCustom
    ? customTime
      ? `${formatClock(customTime, isRtl)}${localTimezone ? ` (${localTimezone})` : ''}`
      : isRtl
        ? 'وقت مرن'
        : 'Flexible time'
    : timeSlots[timeSlotIdx] ?? timeSlots[0];

  const vipUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/vip`
      : 'https://smip.mkdxn1.com/vip';

  const formattedMessage = [
    isRtl
      ? 'السلام عليكم المدرب محمود الكسار،'
      : 'Hello Coach Mahmud Alkassar,',
    isRtl
      ? 'شاهدت صفحة الدعوة الخاصة ببرنامج دعم المؤثرين من DXN (SMIP) وأرغب في حجز لقاء Google Meet:'
      : 'I viewed the DXN SMIP VIP video page and would like to book a Google Meet intro call:',
    '',
    `• ${isRtl ? 'الاسم' : 'Name'}: ${fullName.trim()}`,
    ...(contactChannel === 'email' && applicantEmail.trim()
      ? [`• ${isRtl ? 'البريد الإلكتروني' : 'Email'}: ${applicantEmail.trim()}`]
      : []),
    `• ${isRtl ? 'الدولة' : 'Country'}: ${country}`,
    `• ${isRtl ? 'رابط الحساب' : 'Account'}: ${accountUrl.trim()}`,
    `• ${isRtl ? 'عدد المتابعين' : 'Followers'}: ${followers}`,
    `• ${isRtl ? 'الموعد المفضّل' : 'Preferred Time'}: ${isCustom && customDate ? `${customDate} — ` : ''}${resolvedTime}`,
  ].join('\n');

  const handleCopyUrl = () => {
    triggerHaptic(8);
    navigator.clipboard?.writeText(vipUrl).catch(() => {});
    setCopiedUrl(true);
    window.setTimeout(() => setCopiedUrl(false), 1800);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    triggerHaptic([12, 24, 12]);
    setErrorMsg(null);

    if (contactChannel === 'whatsapp') {
      setSubmitted('whatsapp');
      window.open(buildWhatsAppUrl(formattedMessage), '_blank', 'noopener,noreferrer');
      return;
    }

    setIsSending(true);
    setSubmitted(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          applicantEmail: applicantEmail.trim(),
          country,
          accountUrl: accountUrl.trim(),
          niche: 'VIP Video Funnel (/vip)',
          followers,
          meetDay: resolvedDay,
          meetTime: resolvedTime,
          lang,
          formattedMessage,
          website_hp: honeypot,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (res.ok && data.ok) {
        setSubmitted('email');
      } else {
        setErrorMsg(
          isRtl
            ? 'تعذّر إرسال البريد حالياً. يمكنك المحاولة مجدداً أو اختيار الإرسال عبر واتساب.'
            : 'Could not send email right now. Please try again or use WhatsApp.',
        );
      }
    } catch {
      setErrorMsg(
        isRtl
          ? 'حدث خطأ في الاتصال. جرّب مرة أخرى أو استخدم واتساب.'
          : 'Network error. Please retry or use WhatsApp.',
      );
    } finally {
      setIsSending(false);
    }
  };

  const surfaceBg = isLight ? 'bg-[#F8F5EE] text-[#0A261D]' : 'bg-[#03130E] text-[#F6F2E9]';
  const cardCls = isLight
    ? 'border border-[#9A7222]/22 bg-white/95 shadow-[0_12px_32px_rgba(8,36,27,0.06)]'
    : 'glass-emerald-strong';
  const inputCls = isLight
    ? 'w-full rounded-xl border border-[#9A7222]/26 bg-[#FAF8F2] px-3.5 py-2.5 font-body text-sm text-[#0A261D] outline-none transition focus:border-[#0A6E4F]'
    : 'w-full rounded-xl border border-[#DFB963]/24 bg-[#03130E]/82 px-3.5 py-2.5 font-body text-sm text-[#F6F2E9] outline-none transition focus:border-[#1BC48E]';
  const mutedText = isLight ? 'text-[#39554A]' : 'text-[#C8DBD2]';
  const goldAccent = isLight ? 'text-[#8C6112]' : 'text-[#E5C375]';
  const emeraldAccent = isLight ? 'text-[#0A6E4F]' : 'text-[#28D49E]';

  const highlights = isRtl
    ? [
        { k: '$0', v: 'رسوم تأسيس وشراء إجباري' },
        { k: '80%', v: 'من ربح التجزئة المباشر' },
        { k: '71%', v: 'عند السفير الملكي Crown Ambassador وفق الخطة المالية' },
        { k: '+50K', v: 'متابع • تحقق خلال 24 ساعة' },
      ]
    : [
        { k: '$0', v: 'Setup & mandatory buy' },
        { k: '80%', v: 'Direct retail profit' },
        { k: '71%', v: 'At Crown Ambassador (Official Financial Plan)' },
        { k: '50K+', v: 'Followers • 24h verification' },
      ];

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className={`min-h-screen transition-colors ${surfaceBg}`}>
      {/* Distraction-Free Header */}
      <header
        className={`border-b ${
          isLight ? 'border-[#9A7222]/16 bg-[#F8F5EE]' : 'border-[#DFB963]/16 bg-[#03130E]'
        }`}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={BRAND_CONFIG.logoPath}
              alt={BRAND_CONFIG.ownerNameAr}
              className="h-9 w-9 shrink-0 rounded-xl border border-[#DFB963]/50 object-cover"
            />
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold leading-tight sm:text-base">
                {isRtl ? BRAND_CONFIG.ownerNameAr : BRAND_CONFIG.ownerNameEn}
              </p>
              <p dir="ltr" className={`truncate font-ui text-[10px] font-medium ${goldAccent}`}>
                DXN SMIP • VIP
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handleCopyUrl}
              className={`hidden items-center gap-1.5 rounded-full border px-3 py-1 font-ui text-[11px] font-bold cursor-pointer sm:inline-flex ${
                isLight
                  ? 'border-[#9A7222]/30 text-[#8C6112]'
                  : 'border-[#DFB963]/35 text-[#F4DC96]'
              }`}
            >
              {copiedUrl ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedUrl ? (isRtl ? 'تم النسخ' : 'Copied') : '/vip'}</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
              }}
              aria-label={isRtl ? 'تبديل المظهر' : 'Toggle theme'}
              className={`flex h-8 w-8 items-center justify-center rounded-full border cursor-pointer ${
                isLight
                  ? 'border-[#8A5F10]/35 bg-[#08241B] text-[#F4DC96]'
                  : 'border-[#DFB963]/40 bg-[#DFB963]/12 text-[#F4DC96]'
              }`}
            >
              {isLight ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={toggleLang}
              className={`inline-flex h-8 items-center gap-1 rounded-full border px-2.5 font-ui text-[11px] font-bold cursor-pointer ${
                isLight
                  ? 'border-[#0A6E4F]/30 bg-[#0A6E4F]/10 text-[#0A261D]'
                  : 'border-[#1BC48E]/35 bg-[#0A3024] text-[#F6F2E9]'
              }`}
            >
              <Globe className="hidden h-3 w-3 sm:block" />
              <span>{isRtl ? 'EN' : 'عربي'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Focused Headline */}
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <div className="mb-2.5 inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-[1px] w-6 bg-[#DFB963]" />
            <span className={`font-ui text-xs font-semibold ${goldAccent}`}>
              {isRtl ? 'دعوة خاصة للمؤثرين وصنّاع المحتوى' : 'Private Briefing for Creators'}
            </span>
            <span aria-hidden="true" className="h-[1px] w-6 bg-[#DFB963]" />
          </div>
          <h1 className="font-display text-2xl font-bold leading-[1.3] sm:text-4xl">
            {isRtl ? (
              <>
                شاهد الشرح الكامل في 5 دقائق واحجز لقاءك عبر{' '}
                <span className={isLight ? 'text-[#8C6112]' : 'text-gold-gradient'}>
                  Google Meet
                </span>
              </>
            ) : (
              <>
                Watch the 5-Minute Brief &amp; Book Your{' '}
                <span className={isLight ? 'text-[#8C6112]' : 'text-gold-gradient'}>
                  Google Meet
                </span>
              </>
            )}
          </h1>
        </div>

        {/* 2-Column Conversion Layout: Video + Highlights | Google Meet Form */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* START: Video Player + 4 Key Facts */}
          <div className="space-y-5 lg:col-span-6">
            <div className={`overflow-hidden rounded-2xl p-2 ${cardCls}`}>
              <div
                ref={playerBoxRef}
                onContextMenu={(e) => e.preventDefault()}
                onMouseMove={() => {
                  if (hasStarted) revealControlsTemporarily();
                }}
                className={`group relative w-full overflow-hidden select-none ${
                  isFullscreen
                    ? 'flex h-full items-center justify-center rounded-none bg-black'
                    : 'aspect-video rounded-xl bg-[#03130E]'
                }`}
              >
                <video
                  ref={videoRef}
                  poster={VIP_VIDEO_POSTER}
                  playsInline
                  preload="metadata"
                  controlsList="nodownload noplaybackrate"
                  disablePictureInPicture
                  onPointerUp={handleVideoSurfacePointerUp}
                  onPlay={() => {
                    setIsPlaying(true);
                    setHasStarted(true);
                    revealControlsTemporarily();
                  }}
                  onPause={() => {
                    setIsPlaying(false);
                    setControlsVisible(true);
                  }}
                  onEnded={() => {
                    setIsPlaying(false);
                    setControlsVisible(true);
                  }}
                  onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime ?? 0)}
                  onLoadedMetadata={() => {
                    if (videoRef.current?.duration && Number.isFinite(videoRef.current.duration)) {
                      setDuration(videoRef.current.duration);
                    }
                  }}
                  className={`h-full w-full cursor-pointer ${
                    isFullscreen ? 'object-contain' : 'object-cover'
                  }`}
                />

                {/* Center Luxury Golden Play Overlay (before starting or while paused) */}
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isRtl ? 'تشغيل الفيديو' : 'Play video'}
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#03130E]/32 transition-colors hover:bg-[#03130E]/22 cursor-pointer"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#F4DC96]/85 bg-[#041A13]/85 text-[#F4DC96] shadow-[0_0_40px_rgba(223,185,99,0.45)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110 sm:h-18 sm:w-18">
                      <Play className="h-7 w-7 translate-x-[1px] fill-[#F4DC96]" />
                    </span>
                    {!hasStarted && (
                      <span className="mt-3 rounded-full border border-[#DFB963]/45 bg-[#03130E]/85 px-3.5 py-1 font-ui text-xs font-bold text-[#F4DC96] backdrop-blur-md">
                        {isRtl ? 'اضغط للمشاهدة المباشرة • Full HD 1080p' : 'Watch Direct • Full HD 1080p'}
                      </span>
                    )}
                  </button>
                )}

                {/* Custom On-Site Luxury Bottom Control Bar (Zero YouTube Branding, Zero External Links) */}
                {hasStarted && (
                  <div
                    dir="ltr"
                    className={`absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#020B08]/95 via-[#020B08]/72 to-transparent px-3 pb-3 pt-8 transition-opacity duration-300 ${
                      isFullscreen ? 'sm:px-6 sm:pb-5' : ''
                    } ${
                      controlsVisible || !isPlaying
                        ? 'pointer-events-auto opacity-100'
                        : 'pointer-events-none opacity-0'
                    }`}
                  >
                    {/* Interactive Pointer/Touch Seek Bar */}
                    <div
                      role="slider"
                      tabIndex={0}
                      aria-label="Video progress"
                      aria-valuemin={0}
                      aria-valuemax={Math.round(duration)}
                      aria-valuenow={Math.round(currentTime)}
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        e.currentTarget.setPointerCapture(e.pointerId);
                        seekToClientX(e.clientX, e.currentTarget.getBoundingClientRect());
                      }}
                      onPointerMove={(e) => {
                        if (e.buttons === 1 || e.pointerType === 'touch') {
                          seekToClientX(e.clientX, e.currentTarget.getBoundingClientRect());
                        }
                      }}
                      className="mb-2.5 flex h-4 w-full cursor-pointer touch-none items-center"
                    >
                      <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-[#F6F2E9]/24">
                        <div
                          style={{ width: `${progressPct}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-[#1BC48E] via-[#DFB963] to-[#F7E5AE]"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[#F6F2E9]">
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            togglePlay();
                          }}
                          aria-label={isPlaying ? 'Pause' : 'Play'}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DFB963]/20 text-[#F4DC96] transition hover:bg-[#DFB963]/35 cursor-pointer"
                        >
                          {isPlaying ? (
                            <Pause className="h-4 w-4" />
                          ) : (
                            <Play className="h-4 w-4 translate-x-[1px]" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleMute();
                          }}
                          aria-label={isMuted ? 'Unmute' : 'Mute'}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-[#DCE7E1] transition hover:text-[#F4DC96] cursor-pointer"
                        >
                          {isMuted ? (
                            <VolumeX className="h-4 w-4 text-red-300" />
                          ) : (
                            <Volume2 className="h-4 w-4" />
                          )}
                        </button>

                        <span className="font-ui text-[11px] font-semibold text-[#DCE7E1] tabular-nums">
                          {formatVideoTime(currentTime)} / {formatVideoTime(duration)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="hidden rounded border border-[#1BC48E]/40 bg-[#041A13]/85 px-1.5 py-0.5 font-ui text-[9.5px] font-bold tracking-wider text-[#28D49E] sm:inline-block">
                          1080p HD
                        </span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            cycleSpeed();
                          }}
                          aria-label="Playback speed"
                          className="rounded-md border border-[#DFB963]/35 bg-[#041A13]/80 px-2 py-0.5 font-ui text-[10.5px] font-bold text-[#F4DC96] transition hover:border-[#F4DC96] cursor-pointer"
                        >
                          {playbackRate}x
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            void handleFullscreen();
                          }}
                          aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#041A13]/75 text-[#F4DC96] transition hover:bg-[#082B20] cursor-pointer"
                        >
                          {isFullscreen ? (
                            <Minimize className="h-4 w-4" />
                          ) : (
                            <Maximize className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 4 Concise High-Impact Facts */}
            <div className="grid grid-cols-2 gap-3">
              {highlights.map((item) => (
                <div key={item.v} className={`rounded-xl p-4 ${cardCls}`}>
                  <p className={`font-ui text-xl font-black sm:text-2xl ${goldAccent}`} dir="ltr">
                    {item.k}
                  </p>
                  <p className={`mt-1 font-ui text-xs font-medium leading-snug ${mutedText}`}>
                    {item.v}
                  </p>
                </div>
              ))}
            </div>

            <div className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 ${cardCls}`}>
              <div className="flex items-center gap-2.5">
                <DxnOfficialLogo className="h-7 w-auto" />
                <span className={`font-ui text-xs font-semibold ${mutedText}`}>
                  {isRtl
                    ? 'شراكة رسمية بدون مخزون أو شحن'
                    : 'Official DXN partnership • Zero inventory'}
                </span>
              </div>
              <a
                href="/"
                className={`shrink-0 font-ui text-xs font-bold underline underline-offset-4 ${emeraldAccent}`}
              >
                {isRtl ? 'التفاصيل الكاملة' : 'Full Site'}
              </a>
            </div>
          </div>

          {/* END: Direct Google Meet Booking Form */}
          <div className={`rounded-2xl p-5 sm:p-7 lg:col-span-6 ${cardCls}`}>
            <div className="mb-5 flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1BC48E]/15 text-[#28D49E]">
                <Video className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold sm:text-xl">
                  {isRtl ? 'احجز لقاءك التعريفي (Google Meet)' : 'Book Your Google Meet Intro'}
                </h2>
                <p className={`font-body text-xs ${mutedText}`}>
                  {isRtl
                    ? 'سجّل بياناتك لنؤكد الموعد ونرسل لك رابط اللقاء مباشرة.'
                    : 'Submit your details to confirm your time and receive the Meet link.'}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* Honeypot spam protection */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-ui text-xs font-semibold">
                    {isRtl ? 'الاسم الكامل *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={isRtl ? 'اكتب اسمك الكامل' : 'Enter your full name'}
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="mb-1 block font-ui text-xs font-semibold">
                    {isRtl ? 'الدولة *' : 'Country *'}
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className={inputCls}
                  >
                    {countries.map((c) => (
                      <option key={c} value={c} className="bg-[#062018] text-[#F6F2E9]">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-ui text-xs font-semibold">
                    {isRtl ? 'رابط حسابك الرئيسي *' : 'Main Account URL *'}
                  </label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={accountUrl}
                    onChange={(e) => setAccountUrl(e.target.value)}
                    placeholder="https://instagram.com/..."
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="mb-1 block font-ui text-xs font-semibold">
                    {isRtl ? 'عدد المتابعين *' : 'Followers *'}
                  </label>
                  <select
                    value={followers}
                    onChange={(e) => setFollowers(e.target.value)}
                    className={inputCls}
                    dir="ltr"
                  >
                    {FOLLOWER_TIERS.map((tier) => (
                      <option key={tier} value={tier} className="bg-[#062018] text-[#F6F2E9]">
                        {tier}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Preferred Call Time */}
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 font-ui text-xs font-semibold">
                  <CalendarClock className={`h-3.5 w-3.5 ${goldAccent}`} />
                  <span>{isRtl ? 'الفترة المفضّلة للقاء' : 'Preferred Call Time'}</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {timeSlots.map((slot, idx) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlotIdx(idx)}
                      className={`rounded-xl border px-2.5 py-2 font-ui text-[11.5px] font-bold transition cursor-pointer ${
                        timeSlotIdx === idx
                          ? 'border-[#DFB963] bg-[#DFB963]/18 text-[#F4DC96]'
                          : isLight
                            ? 'border-[#9A7222]/22 text-[#39554A]'
                            : 'border-[#DFB963]/18 text-[#C8DBD2]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setTimeSlotIdx('custom')}
                    className={`rounded-xl border px-2.5 py-2 font-ui text-[11.5px] font-bold transition cursor-pointer ${
                      isCustom
                        ? 'border-[#1BC48E] bg-[#1BC48E]/18 text-[#28D49E]'
                        : isLight
                          ? 'border-[#9A7222]/22 text-[#39554A]'
                          : 'border-[#DFB963]/18 text-[#C8DBD2]'
                    }`}
                  >
                    {isRtl ? 'وقت مخصّص' : 'Custom Time'}
                  </button>
                </div>

                {isCustom && (
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      value={customDate}
                      onChange={(e) => setCustomDate(e.target.value)}
                      className={inputCls}
                    />
                    <input
                      type="time"
                      value={customTime}
                      onChange={(e) => setCustomTime(e.target.value)}
                      className={inputCls}
                    />
                  </div>
                )}
              </div>

              {/* Delivery Channel: WhatsApp vs Direct Email */}
              <div>
                <label className="mb-1.5 block font-ui text-xs font-semibold">
                  {isRtl ? 'طريقة تأكيد الموعد' : 'Confirmation Channel'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setContactChannel('whatsapp')}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 font-ui text-xs font-bold transition cursor-pointer ${
                      contactChannel === 'whatsapp'
                        ? 'border-[#1BC48E] bg-[#1BC48E]/18 text-[#28D49E]'
                        : isLight
                          ? 'border-[#9A7222]/22 text-[#39554A]'
                          : 'border-[#DFB963]/20 text-[#C8DBD2]'
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{isRtl ? 'عبر واتساب' : 'WhatsApp'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setContactChannel('email')}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 font-ui text-xs font-bold transition cursor-pointer ${
                      contactChannel === 'email'
                        ? 'border-[#DFB963] bg-[#DFB963]/18 text-[#F4DC96]'
                        : isLight
                          ? 'border-[#9A7222]/22 text-[#39554A]'
                          : 'border-[#DFB963]/20 text-[#C8DBD2]'
                    }`}
                  >
                    <Mail className="h-4 w-4" />
                    <span>{isRtl ? 'عبر الإيميل' : 'Email'}</span>
                  </button>
                </div>

                {contactChannel === 'email' && (
                  <div className="mt-2.5">
                    <input
                      type="email"
                      required
                      dir="ltr"
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="name@example.com"
                      className={inputCls}
                    />
                  </div>
                )}
              </div>

              {errorMsg && (
                <div className="flex items-center gap-2 rounded-xl border border-red-400/35 bg-red-500/10 px-3.5 py-2.5 font-ui text-xs text-red-200">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {submitted && (
                <div className="flex items-center gap-2 rounded-xl border border-[#1BC48E]/40 bg-[#1BC48E]/14 px-3.5 py-2.5 font-ui text-xs font-semibold text-[#28D49E]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    {submitted === 'email'
                      ? isRtl
                        ? 'تم استلام طلبك بنجاح! سنرسل لك رابط Google Meet عبر البريد الإلكتروني.'
                        : 'Request received! We will send your Google Meet link by email.'
                      : isRtl
                        ? 'تم تجهيز رسالتك وفتح واتساب لإرسالها مباشرة للمدرب محمود الكسار.'
                        : 'WhatsApp opened with your booking details ready to send.'}
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSending}
                className="btn-royal-gold flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-sm font-bold disabled:opacity-70 cursor-pointer sm:text-[15px]"
              >
                {isSending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Video className="h-4 w-4" />
                )}
                <span>
                  {isSending
                    ? isRtl
                      ? 'جارٍ الإرسال...'
                      : 'Sending...'
                    : isRtl
                      ? 'تأكيد طلب لقاء Google Meet'
                      : 'Confirm Google Meet Request'}
                </span>
              </button>

              <p className={`flex items-start justify-center gap-1.5 pt-1 text-center font-body text-[11px] leading-relaxed ${mutedText}`}>
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#28D49E]" />
                <span>
                  {isRtl
                    ? 'بياناتك تُستخدم حصراً للتواصل وتنسيق اللقاء التعريفي ولا تُشارك مع أي طرف ثالث. النتائج المالية تخضع للخطة الرسمية من DXN.'
                    : 'Your details are used solely to schedule your intro call and are never shared. Earnings follow DXN’s official plan.'}
                </span>
              </p>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
