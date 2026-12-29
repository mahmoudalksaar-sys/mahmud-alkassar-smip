import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Send,
  MessageCircle,
  Phone,
  Mail,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Share2,
  Check,
  Copy,
  Sparkles,
  Video,
  ClipboardCheck,
  BadgeCheck,
  Clock,
  CalendarClock,
  UserPlus,
  ExternalLink,
  FileText,
} from 'lucide-react';
import { BRAND_CONFIG, buildMailtoUrl, buildWhatsAppUrl } from '../config';
import { useLanguage } from '../i18n/LanguageContext';
import { DxnOfficialLogo } from './DxnOfficialLogo';
import { MagneticButton } from './MagneticButton';
import { Reveal } from './Reveal';
import { triggerHaptic } from '../utils/haptics';

const ADMISSION_ICONS = [Video, ClipboardCheck, BadgeCheck];

function getLocalTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getLocalTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    return '';
  }
}

function formatClockTime(hhmm: string, isRtl: boolean): string {
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  if (Number.isNaN(h) || !mStr) return hhmm;
  const isPm = h >= 12;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const suffix = isRtl ? (isPm ? 'م' : 'ص') : isPm ? 'PM' : 'AM';
  return `${String(h12).padStart(2, '0')}:${mStr} ${suffix}`;
}

interface FaqApplySectionProps {
  onOpenBrief: () => void;
}

export function FaqApplySection({ onOpenBrief }: FaqApplySectionProps) {
  const { t, lang, isRtl } = useLanguage();
  const f = t.faqApply;

  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [fullName, setFullName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [countryIdx, setCountryIdx] = useState(0);
  const [accountUrl, setAccountUrl] = useState('');
  const [nicheIdx, setNicheIdx] = useState(0);
  const [followersIdx, setFollowersIdx] = useState(1);
  const [meetTimeIdx, setMeetTimeIdx] = useState<number>(2);
  const [isCustomTime, setIsCustomTime] = useState(false);
  const [customDate, setCustomDate] = useState('');
  const [customTime, setCustomTime] = useState('');
  const [contactChannel, setContactChannel] = useState<'email' | 'whatsapp'>('whatsapp');
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [submittedChannel, setSubmittedChannel] = useState<'whatsapp' | 'email' | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedSponsor, setCopiedSponsor] = useState(false);

  const handleCopySponsorCode = async () => {
    triggerHaptic(10);
    try {
      await navigator.clipboard.writeText(BRAND_CONFIG.sponsorCode);
      setCopiedSponsor(true);
      window.setTimeout(() => setCopiedSponsor(false), 2400);
    } catch {
      // Ignore clipboard errors
    }
  };

  const selectedCountry = f.countries[countryIdx] ?? f.countries[0];
  const selectedNiche = f.niches[nicheIdx] ?? f.niches[0];
  const selectedFollowers = f.followerTiers[followersIdx] ?? f.followerTiers[1];
  const presetMeetTime = f.meetTimes[meetTimeIdx] ?? f.meetTimes[2];
  const localTimezone = getLocalTimezone();
  const minDateIso = getLocalTodayIso();

  const resolvedMeetDay =
    isCustomTime && customDate
      ? customDate
      : isRtl
        ? 'أقرب وقت مناسب'
        : 'Earliest convenient day';

  const resolvedMeetTime = (() => {
    if (!isCustomTime) return presetMeetTime;
    const tzSuffix = localTimezone ? ` (${localTimezone})` : '';
    if (customTime) {
      return `${formatClockTime(customTime, isRtl)}${tzSuffix}`;
    }
    if (customDate) {
      return `${f.customFlexibleHour}${tzSuffix}`;
    }
    return f.customTimeFallback;
  })();

  const formattedMeetSummary =
    isCustomTime && customDate
      ? `${customDate} — ${resolvedMeetTime}`
      : resolvedMeetTime;

  const handleShare = async () => {
    triggerHaptic(10);
    const shareData = {
      title: f.shareTitle,
      text: f.shareText,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fall back to clipboard copy
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Ignore clipboard errors
    }
  };

  const formattedMessage = [
    f.whatsappGreetingPrefix,
    f.whatsappBodyIntro,
    '',
    `• ${f.whatsappFieldName}: ${fullName.trim() || f.whatsappDefaultName}`,
    ...(contactChannel === 'email' && applicantEmail.trim()
      ? [`• ${isRtl ? 'البريد الإلكتروني' : 'Email'}: ${applicantEmail.trim()}`]
      : []),
    `• ${f.whatsappFieldCountry}: ${selectedCountry}`,
    `• ${f.whatsappFieldAccount}: ${accountUrl.trim() || 'https://instagram.com/yourhandle'}`,
    `• ${f.whatsappFieldNiche}: ${selectedNiche}`,
    `• ${f.whatsappFieldFollowers}: ${selectedFollowers}`,
    `• ${f.whatsappFieldMeet}: ${formattedMeetSummary}`,
    '',
    f.whatsappClosing,
  ].join('\n');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    triggerHaptic([12, 30, 12]);
    setEmailError(null);

    if (contactChannel === 'whatsapp') {
      setSubmittedChannel('whatsapp');
      window.open(buildWhatsAppUrl(formattedMessage), '_blank', 'noopener,noreferrer');
      return;
    }

    // Direct server-side email submission via Cloudflare Worker (/api/contact)
    setIsSendingEmail(true);
    setSubmittedChannel(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          applicantEmail: applicantEmail.trim(),
          country: selectedCountry,
          accountUrl: accountUrl.trim(),
          niche: selectedNiche,
          followers: selectedFollowers,
          meetDay: resolvedMeetDay,
          meetTime: resolvedMeetTime,
          lang,
          formattedMessage,
          website_hp: honeypot,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string };
      if (res.ok && data.ok) {
        setSubmittedChannel('email');
      } else if (data.code === 'NOT_CONFIGURED') {
        setEmailError(f.emailNotConfiguredNotice);
      } else {
        setEmailError(f.emailErrorNotice);
      }
    } catch {
      setEmailError(f.emailErrorNotice);
    } finally {
      setIsSendingEmail(false);
    }
  };

  return (
    <>
      {/* SECTION 06: FAQ */}
      <section
        id="faq"
        className="relative overflow-x-clip border-t border-[#DFB963]/14 bg-[#051C14] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Reveal className="mb-8 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DFB963]/28 bg-[#03130E]/80 px-3.5 py-1">
              <span className="font-ui text-[11px] font-bold text-[#DFB963]" dir="ltr">
                06
              </span>
              <span className="h-3 w-[1px] bg-[#DFB963]/30" />
              <span className="font-ui text-xs font-medium text-[#C8DBD2]">
                {f.faqSectionLabel}
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#F6F2E9] sm:text-4xl lg:text-[42px]">
              {f.faqTitlePrefix}{' '}
              <span className="text-gold-gradient">{f.faqTitleHighlight}</span>
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="space-y-3">
            {f.faqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#DFB963]/42 bg-[#082B20]/85'
                      : 'border-[#DFB963]/14 bg-[#03130E]/72 hover:border-[#DFB963]/28'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic(10);
                      setOpenIdx(isOpen ? null : idx);
                    }}
                    aria-expanded={isOpen}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 cursor-pointer ${
                      isRtl ? 'text-right' : 'text-left'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#DFB963]/14 font-ui text-xs font-bold text-[#F4DC96]"
                        dir="ltr"
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-ui text-sm font-bold text-[#F6F2E9] sm:text-base">
                        {item.q}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#DFB963] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="border-t border-[#DFB963]/12 px-5 pb-5 pt-3.5 font-body text-[15px] leading-[1.88] text-[#DCE7E1] sm:text-[16px]">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* SECTION 07: SYMMETRICAL GOOGLE MEET + DIRECT MENTORSHIP & REGISTRATION GATEWAY */}
      <section
        id="apply-gateway"
        className="relative overflow-x-clip border-t border-[#DFB963]/16 bg-[#03130E] py-14 sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(27,196,142,0.11),transparent_48%),radial-gradient(circle_at_80%_70%,rgba(223,185,99,0.09),transparent_48%)]"
        />

        <div className="relative z-10 mx-auto max-w-6xl 2xl:max-w-[1380px] px-4 sm:px-6">
          {/* Compact Horizontal 3-Step Official Admission & Google Meet Rail */}
          <Reveal className="mb-8">
            <div className="mb-5 text-center">
              <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#1BC48E]/35 bg-[#062018]/85 px-4 py-1">
                <Video className="h-3.5 w-3.5 text-[#28D49E]" />
                <span className="font-ui text-xs font-bold text-[#F4DC96]">
                  {f.admissionBadge}
                </span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#F6F2E9] sm:text-3xl md:text-4xl">
                {f.admissionTitlePrefix}{' '}
                <span className="text-gold-gradient">{f.admissionTitleHighlight}</span>
              </h2>
            </div>

            <div className="glass-emerald grid divide-y divide-[#DFB963]/14 overflow-hidden rounded-2xl md:grid-cols-3 md:divide-x md:divide-y-0 md:rtl:divide-x-reverse">
              {f.admissionSteps.map((step, idx) => {
                const Icon = ADMISSION_ICONS[idx % ADMISSION_ICONS.length];
                return (
                  <div key={step.num} className="flex items-start gap-3.5 p-4 sm:p-5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#1BC48E]/30 bg-[#0A3024]/80 text-[#28D49E]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="font-ui text-[11px] font-bold text-[#DFB963]"
                          dir="ltr"
                        >
                          {step.num}
                        </span>
                        <h3 className="font-ui text-sm font-bold text-[#F6F2E9] sm:text-[15px]">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-1 font-body text-[13.5px] leading-[1.7] text-[#C8DBD2]">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Equal-Height Symmetrical 2-Card Gateway (Zero Empty Space, Zero Mobile Clipping) */}
          <Reveal delay={0.08} className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* RIGHT CARD (RTL) / LEFT CARD (LTR): Direct Guidance, Owner Identity & Direct DXN Registration */}
            <div className="order-2 min-w-0 w-full lg:order-1 lg:col-span-5">
              <div className="bento-gold-card flex h-full w-full min-w-0 flex-col justify-between rounded-3xl p-4 sm:p-7">
                <div className="space-y-4">
                  {/* Top Badge + Quick 30s Executive Brief Trigger */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="bento-sub-pill inline-flex max-w-full items-center gap-1.5 rounded-full px-3 py-1 font-ui text-[11.5px] font-bold text-[#F4DC96] sm:px-3.5 sm:text-xs">
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#DFB963]" />
                      <span className="truncate">{f.gatewayBadge}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic(10);
                        onOpenBrief();
                      }}
                      className="bento-sub-pill inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 font-ui text-[11px] font-bold text-[#28D49E] transition-colors hover:border-[#1BC48E]/60 cursor-pointer sm:px-3"
                    >
                      <FileText className="h-3.5 w-3.5 shrink-0" />
                      <span>{t.floating.briefTriggerShort} • PDF</span>
                    </button>
                  </div>

                  {/* Nested Owner + DXN Identity Card */}
                  <div className="gateway-inset-box rounded-2xl p-3.5 sm:p-5">
                    <div className="flex items-center gap-3 sm:gap-3.5">
                      <img
                        src={BRAND_CONFIG.logoPath}
                        alt={t.meta.ownerName}
                        className="h-14 w-14 shrink-0 rounded-full border-2 border-[#DFB963]/65 object-cover shadow-[0_8px_22px_rgba(0,0,0,0.4)] sm:h-16 sm:w-16"
                      />
                      <div className="min-w-0 flex-1">
                        <h2 className="font-display text-lg font-bold leading-snug text-gold-gradient sm:text-2xl">
                          {t.meta.ownerName}
                        </h2>
                        <p
                          className="mt-0.5 break-words font-ui text-[10.5px] font-semibold leading-snug text-[#C8DBD2] sm:text-[11px]"
                          dir="ltr"
                        >
                          {BRAND_CONFIG.ownerNameEn} • {BRAND_CONFIG.taglineEn}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3.5 flex flex-wrap items-center gap-2.5 border-t border-[#DFB963]/14 pt-3.5 sm:mt-4 sm:gap-3">
                      <DxnOfficialLogo className="h-8 w-auto sm:h-9" />
                      <span className="font-ui text-xs font-bold text-[#F4DC96]">
                        {f.dxnPartnerBadge}
                      </span>
                    </div>
                  </div>

                  {/* Nested Personal Quote Card */}
                  <div className="gateway-inset-box rounded-2xl p-3.5 sm:p-5">
                    <p className="font-body text-[13.5px] leading-[1.8] text-[#E3ECE8] sm:text-[14.5px] sm:leading-[1.85]">
                      {f.ownerBio}
                    </p>
                  </div>

                  {/* 3 Direct Mentorship Promises */}
                  <ul className="space-y-2.5 pt-1 sm:space-y-3">
                    {f.ownerBullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 font-ui text-[13px] font-medium leading-[1.7] text-[#DCE7E1] sm:gap-2.5 sm:text-[14px] sm:leading-[1.75]"
                      >
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#28D49E]" />
                        <span className="min-w-0 flex-1">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stacked Bottom Royal Action Suite: Email Pill + Sponsor Code + Imperial DXN CTA + WhatsApp + Share */}
                <div className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
                  <a
                    href={buildMailtoUrl(f.directEmailSubject, f.directMessageText)}
                    className="bento-sub-pill group flex w-full items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 font-ui text-[13px] font-semibold text-[#F6F2E9] transition-all hover:-translate-y-[1px] hover:border-[#DFB963]/60 sm:px-4 sm:py-3 sm:text-[13.5px]"
                  >
                    <span className="inline-flex min-w-0 items-center gap-2 sm:gap-2.5" dir="ltr">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#DFB963]/35 bg-[#DFB963]/14 text-[#F4DC96]">
                        <Mail className="h-3.5 w-3.5 shrink-0" />
                      </span>
                      <span className="truncate">{BRAND_CONFIG.email}</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#A4BCB2] transition-transform group-hover:-translate-y-0.5" />
                  </a>

                  {/* Official Sponsor Code 1-Click Copy Pill */}
                  <div className="bento-sub-pill flex w-full items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 sm:px-4">
                    <div className="min-w-0">
                      <span className="block truncate font-ui text-[10px] font-semibold text-[#A4BCB2] sm:text-[10.5px]">
                        {f.sponsorCodeLabel}
                      </span>
                      <span
                        className="font-ui text-sm font-extrabold text-gold-gradient tabular-nums select-all"
                        dir="ltr"
                      >
                        {BRAND_CONFIG.sponsorCode}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopySponsorCode}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#DFB963]/38 bg-[#DFB963]/14 px-2.5 py-1.5 font-ui text-[11px] font-bold text-[#F4DC96] transition-colors hover:bg-[#DFB963]/24 cursor-pointer sm:px-3"
                    >
                      {copiedSponsor ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#28D49E]" />
                          <span>{f.copiedSponsorBtn}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{f.copySponsorBtn}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Royal Imperial Emerald & Gold Direct DXN Registration CTA */}
                  <a
                    href={BRAND_CONFIG.dxnRegistrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => triggerHaptic(12)}
                    className="btn-royal-emerald gold-shimmer-sweep flex w-full flex-col items-center justify-center rounded-2xl px-3.5 py-3.5 text-center sm:px-5 sm:py-4"
                  >
                    <span className="relative z-10 inline-flex flex-wrap items-center justify-center gap-2 font-display text-[14px] font-bold leading-snug sm:gap-2.5 sm:text-[17px]">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#F4DC96]/45 bg-[#F4DC96]/15 sm:h-7 sm:w-7">
                        <UserPlus className="h-3.5 w-3.5 shrink-0 text-[#F4DC96]" />
                      </span>
                      <span>{f.dxnRegisterTitle}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-90" />
                    </span>
                    <span className="gateway-dxn-cta-sub relative z-10 mt-1 font-ui text-[11px] font-medium leading-relaxed sm:text-[11.5px]">
                      {f.dxnRegisterSub}
                    </span>
                  </a>

                  {/* Royal Glass Emerald Direct WhatsApp Button */}
                  <a
                    href={buildWhatsAppUrl(f.directMessageText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => triggerHaptic(10)}
                    className="btn-royal-glass-emerald flex w-full items-center justify-center gap-2 rounded-2xl px-3.5 py-3 font-display text-[13.5px] font-bold sm:gap-2.5 sm:px-4 sm:text-[14.5px]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#28D49E]/40 bg-[#1BC48E]/16">
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                    </span>
                    <span>{f.directWhatsappBtn}</span>
                  </a>

                  {/* Royal Glass Gold Share Opportunity Button */}
                  <button
                    type="button"
                    onClick={handleShare}
                    className="btn-royal-glass-gold flex w-full items-center justify-center gap-2 rounded-2xl px-3.5 py-3 font-display text-[13.5px] font-bold cursor-pointer sm:gap-2.5 sm:px-4 sm:text-[14.5px]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#DFB963]/42 bg-[#DFB963]/14">
                      {copied ? (
                        <Check className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <Share2 className="h-3.5 w-3.5 shrink-0" />
                      )}
                    </span>
                    <span>{copied ? f.copiedBtn : f.shareBtn}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* LEFT CARD (RTL) / RIGHT CARD (LTR): Streamlined Google Meet & Application Form */}
            <div className="order-1 min-w-0 w-full lg:order-2 lg:col-span-7">
              <div className="bento-gold-card flex h-full w-full min-w-0 flex-col justify-between rounded-3xl p-4 sm:p-7">
                <div className="min-w-0">
                  {/* Header */}
                  <div className="mb-5">
                    <div className="mb-2.5 inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#1BC48E]/38 bg-[#1BC48E]/14 px-3 py-1 font-ui text-[11.5px] font-bold text-[#28D49E] sm:px-3.5 sm:text-xs">
                      <Video className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{f.formBadge}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold leading-snug text-[#F6F2E9] sm:text-3xl">
                      {f.formTitlePrefix}{' '}
                      <span className="text-gold-gradient" dir="ltr">
                        {f.formTitleHighlight}
                      </span>{' '}
                      {f.formTitleSuffix}
                    </h3>
                    <p className="mt-1.5 font-body text-[13.5px] leading-[1.75] text-[#C8DBD2] sm:text-[15px]">
                      {f.formSubtitle}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Silent anti-spam honeypot field */}
                    <input
                      type="text"
                      name="website_hp"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      aria-hidden="true"
                      className="hidden"
                    />

                    {/* Row 1: Full Name + Country */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="gateway-label mb-2 block font-ui text-[13px] font-semibold"
                        >
                          {f.fullNameLabel}
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={f.fullNamePlaceholder}
                          className="gateway-field w-full rounded-xl px-4 py-3.5 font-ui text-[14.5px] font-medium outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="country"
                          className="gateway-label mb-2 block font-ui text-[13px] font-semibold"
                        >
                          {f.countryLabel}
                        </label>
                        <select
                          id="country"
                          value={countryIdx}
                          onChange={(e) => setCountryIdx(Number(e.target.value))}
                          className="gateway-field w-full rounded-xl px-4 py-3.5 font-ui text-[14.5px] font-medium outline-none transition-all"
                        >
                          {f.countries.map((c, idx) => (
                            <option key={c} value={idx} className="bg-[#03130E]">
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Row 2: Main Account URL */}
                    <div>
                      <label
                        htmlFor="accountUrl"
                        className="gateway-label mb-2 block font-ui text-[13px] font-semibold"
                      >
                        {f.accountUrlLabel}
                      </label>
                      <input
                        id="accountUrl"
                        type="text"
                        required
                        dir="ltr"
                        value={accountUrl}
                        onChange={(e) => setAccountUrl(e.target.value)}
                        placeholder="https://instagram.com/yourhandle"
                        className="gateway-field w-full rounded-xl px-4 py-3.5 text-left font-ui text-[14.5px] font-medium outline-none transition-all"
                      />
                    </div>

                    {/* Row 3: Content Niche + Approximate Followers Dropdowns */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="niche"
                          className="gateway-label mb-2 block font-ui text-[13px] font-semibold"
                        >
                          {f.nicheLabel}
                        </label>
                        <select
                          id="niche"
                          value={nicheIdx}
                          onChange={(e) => setNicheIdx(Number(e.target.value))}
                          className="gateway-field w-full rounded-xl px-4 py-3.5 font-ui text-[14.5px] font-medium outline-none transition-all"
                        >
                          {f.niches.map((n, idx) => (
                            <option key={n} value={idx} className="bg-[#03130E]">
                              {n}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="followersTier"
                          className="gateway-label mb-2 block font-ui text-[13px] font-semibold"
                        >
                          {f.followersLabel}
                        </label>
                        <select
                          id="followersTier"
                          value={followersIdx}
                          onChange={(e) => setFollowersIdx(Number(e.target.value))}
                          className="gateway-field w-full rounded-xl px-4 py-3.5 font-ui text-[14.5px] font-medium tabular-nums outline-none transition-all"
                        >
                          {f.followerTiers.map((tier, idx) => (
                            <option key={tier} value={idx} className="bg-[#03130E]">
                              {tier}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Row 4: Preferred Meeting Time Pills + Optional Custom Date & Time */}
                    <div>
                      <span className="gateway-label mb-2 inline-flex items-center gap-1.5 font-ui text-[13px] font-semibold">
                        <Clock className="h-4 w-4 text-[#DFB963]" />
                        <span>{f.meetTimeLabel}</span>
                      </span>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {f.meetTimes.map((time, idx) => {
                          const active = !isCustomTime && meetTimeIdx === idx;
                          return (
                            <button
                              key={time}
                              type="button"
                              onClick={() => {
                                triggerHaptic(8);
                                setIsCustomTime(false);
                                setMeetTimeIdx(idx);
                              }}
                              className={`rounded-xl px-2 py-2.5 font-ui text-[12px] font-bold transition-all cursor-pointer ${
                                active ? 'gateway-pill-active-gold' : 'gateway-pill-idle'
                              }`}
                            >
                              {time}
                            </button>
                          );
                        })}

                        <button
                          type="button"
                          onClick={() => {
                            triggerHaptic(8);
                            setIsCustomTime(true);
                          }}
                          aria-expanded={isCustomTime}
                          className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 font-ui text-[12px] font-bold transition-all cursor-pointer ${
                            isCustomTime ? 'gateway-pill-active-emerald' : 'gateway-pill-idle'
                          }`}
                        >
                          <CalendarClock className="h-3.5 w-3.5 shrink-0" />
                          <span>{f.customTimePill}</span>
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {isCustomTime && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="gateway-inset-box mt-3 rounded-2xl p-4">
                              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                <span className="font-ui text-[13px] font-bold text-[#F4DC96]">
                                  {f.customTimeHeading}
                                </span>
                                {localTimezone && (
                                  <span
                                    dir="ltr"
                                    className="rounded-full border border-[#1BC48E]/30 bg-[#1BC48E]/10 px-2.5 py-0.5 font-ui text-[11px] font-semibold text-[#28D49E]"
                                  >
                                    {localTimezone}
                                  </span>
                                )}
                              </div>

                              <div className="grid gap-3 sm:grid-cols-2">
                                <div>
                                  <label
                                    htmlFor="customMeetDate"
                                    className="gateway-label mb-1.5 block font-ui text-[12px] font-semibold"
                                  >
                                    {f.customDateLabel}
                                  </label>
                                  <input
                                    id="customMeetDate"
                                    type="date"
                                    min={minDateIso}
                                    dir="ltr"
                                    value={customDate}
                                    onChange={(e) => setCustomDate(e.target.value)}
                                    className="gateway-field gateway-datetime-input w-full rounded-xl px-3.5 py-2.5 font-ui text-[14px] font-medium tabular-nums outline-none transition-all"
                                  />
                                </div>

                                <div>
                                  <label
                                    htmlFor="customMeetHour"
                                    className="gateway-label mb-1.5 block font-ui text-[12px] font-semibold"
                                  >
                                    {f.customHourLabel}
                                  </label>
                                  <input
                                    id="customMeetHour"
                                    type="time"
                                    dir="ltr"
                                    value={customTime}
                                    onChange={(e) => setCustomTime(e.target.value)}
                                    className="gateway-field gateway-datetime-input w-full rounded-xl px-3.5 py-2.5 font-ui text-[14px] font-medium tabular-nums outline-none transition-all"
                                  />
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Row 5: Delivery Method Toggle (WhatsApp vs Direct In-Site Email) */}
                    <div>
                      <span className="gateway-label mb-2 block font-ui text-[13px] font-semibold">
                        {f.contactChannelLabel}
                      </span>
                      <div className="grid grid-cols-1 gap-2.5 min-[440px]:grid-cols-2">
                        <button
                          type="button"
                          onClick={() => {
                            triggerHaptic(8);
                            setContactChannel('email');
                          }}
                          aria-expanded={contactChannel === 'email'}
                          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-ui text-[13px] font-bold transition-all cursor-pointer ${
                            contactChannel === 'email'
                              ? 'gateway-pill-active-gold'
                              : 'gateway-pill-idle'
                          }`}
                        >
                          <Mail className="h-4 w-4 shrink-0" />
                          <span>{f.channelEmailLabel}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            triggerHaptic(8);
                            setContactChannel('whatsapp');
                          }}
                          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-ui text-[13px] font-bold transition-all cursor-pointer ${
                            contactChannel === 'whatsapp'
                              ? 'gateway-pill-active-emerald'
                              : 'gateway-pill-idle'
                          }`}
                        >
                          <Phone className="h-4 w-4 shrink-0" />
                          <span>{f.channelPhoneLabel}</span>
                        </button>
                      </div>

                      {/* Conditional Creator Email Field — Reveals Smoothly Directly BELOW the Two Buttons */}
                      <AnimatePresence initial={false}>
                        {contactChannel === 'email' && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="gateway-email-reveal mt-3 rounded-2xl p-4">
                              <div className="mb-2.5 flex items-start gap-2.5">
                                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#DFB963]/35 bg-[#DFB963]/14 text-[#F4DC96]">
                                  <Mail className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                  <label
                                    htmlFor="applicantEmail"
                                    className="gateway-label block font-display text-[13.5px] font-bold leading-snug"
                                  >
                                    {f.applicantEmailLabel}
                                  </label>
                                  <p className="mt-0.5 font-ui text-[12px] leading-relaxed text-[#A4BCB2]">
                                    {f.applicantEmailHint}
                                  </p>
                                </div>
                              </div>

                              <div className="relative">
                                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#DFB963]" />
                                <input
                                  id="applicantEmail"
                                  type="email"
                                  required={contactChannel === 'email'}
                                  dir="ltr"
                                  value={applicantEmail}
                                  onChange={(e) => setApplicantEmail(e.target.value)}
                                  placeholder={f.applicantEmailPlaceholder}
                                  className="gateway-field w-full rounded-xl py-3.5 pl-10 pr-4 text-left font-ui text-[15px] font-medium outline-none transition-all"
                                />
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Official Note */}
                    <p className="font-body text-[11.5px] leading-relaxed text-[#A4BCB2]">
                      {f.formDisclaimer}
                    </p>

                    {/* Primary Royal 24K Gold Submit CTA */}
                    <div className="pt-1">
                      <MagneticButton
                        type="submit"
                        strength={0.06}
                        className={`btn-royal-gold gold-shimmer-sweep flex w-full items-center justify-center gap-3 rounded-2xl px-6 py-4 font-display text-base font-bold cursor-pointer sm:text-[17.5px] ${
                          isSendingEmail ? 'pointer-events-none opacity-80' : ''
                        }`}
                      >
                        <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#04150F]/14">
                          {isSendingEmail ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Send className="h-3.5 w-3.5" />
                          )}
                        </span>
                        <span className="relative z-10">
                          {isSendingEmail
                            ? f.submittingEmailBtn
                            : contactChannel === 'email'
                              ? f.submitEmailBtn
                              : f.submitBtn}
                        </span>
                      </MagneticButton>
                    </div>

                    {emailError && (
                      <div className="flex items-start gap-2 rounded-xl border border-amber-400/40 bg-amber-500/12 px-4 py-3 font-body text-xs text-amber-100">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                        <span>{emailError}</span>
                      </div>
                    )}

                    {submittedChannel && (
                      <div className="flex items-center gap-2 rounded-xl border border-[#1BC48E]/40 bg-[#0E7C5B]/20 px-4 py-3 font-body text-xs text-[#E3ECE8]">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#28D49E]" />
                        <span>
                          {submittedChannel === 'email'
                            ? f.submittedEmailNotice
                            : f.submittedNotice}
                        </span>
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="border-t border-[#DFB963]/14 bg-[#020D09] pb-24 pt-8 sm:py-8">
        <div
          className={`mx-auto flex max-w-6xl 2xl:max-w-[1380px] flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 ${
            isRtl ? 'sm:text-right' : 'sm:text-left'
          }`}
        >
          <div className="flex items-center gap-3">
            <img
              src={BRAND_CONFIG.logoPath}
              alt={t.meta.ownerName}
              className="h-9 w-9 rounded-lg border border-[#DFB963]/40 object-cover"
            />
            <div>
              <p className="font-display text-sm font-bold text-[#F6F2E9]">
                {isRtl
                  ? `${t.meta.ownerName} — ${BRAND_CONFIG.ownerNameEn}`
                  : `${BRAND_CONFIG.ownerNameEn} — ${BRAND_CONFIG.ownerNameAr}`}
              </p>
              <p className="font-ui text-[11px] text-[#A4BCB2]">{f.footerTagline}</p>
            </div>
          </div>

          <p className="font-ui text-xs text-[#A4BCB2]">
            © {new Date().getFullYear()} {t.meta.ownerName}. {f.footerRights}
          </p>
        </div>
      </footer>
    </>
  );
}
