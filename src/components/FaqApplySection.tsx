import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Send,
  MessageCircle,
  Mail,
  Phone,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Share2,
  Check,
  Sparkles,
  Video,
  ClipboardCheck,
  BadgeCheck,
  CalendarClock,
} from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl, buildMailtoUrl } from '../config';
import { useLanguage } from '../i18n/LanguageContext';
import { DxnOfficialLogo } from './DxnOfficialLogo';
import { MagneticButton } from './MagneticButton';
import { Reveal } from './Reveal';
import { triggerHaptic } from '../utils/haptics';

const ADMISSION_ICONS = [Video, ClipboardCheck, BadgeCheck];

export function FaqApplySection() {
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
  const [meetDayIdx, setMeetDayIdx] = useState(0);
  const [meetTimeIdx, setMeetTimeIdx] = useState(2);
  const [contactChannel, setContactChannel] = useState<'whatsapp' | 'email'>('whatsapp');
  const [showPreview, setShowPreview] = useState(false);
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [submittedChannel, setSubmittedChannel] = useState<'whatsapp' | 'email' | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedCountry = f.countries[countryIdx] ?? f.countries[0];
  const selectedNiche = f.niches[nicheIdx] ?? f.niches[0];
  const selectedFollowers = f.followerTiers[followersIdx] ?? f.followerTiers[1];
  const selectedMeetDay = f.meetDays[meetDayIdx] ?? f.meetDays[0];
  const selectedMeetTime = f.meetTimes[meetTimeIdx] ?? f.meetTimes[2];

  const handleShare = async () => {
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

  const formattedPreviewMessage = [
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
    `• ${f.whatsappFieldMeet}: ${selectedMeetDay} — ${selectedMeetTime}`,
    '',
    f.whatsappClosing,
  ].join('\n');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    triggerHaptic([12, 30, 12]);
    setEmailError(null);

    if (contactChannel === 'whatsapp') {
      setSubmittedChannel('whatsapp');
      window.open(buildWhatsAppUrl(formattedPreviewMessage), '_blank', 'noopener,noreferrer');
      return;
    }

    // Direct server-side email submission via Cloudflare Worker (/api/contact) — NEVER opens Gmail/Mail app!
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
          meetDay: selectedMeetDay,
          meetTime: selectedMeetTime,
          lang,
          formattedMessage: formattedPreviewMessage,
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
        className="relative overflow-hidden border-t border-[#DFB963]/14 bg-[#051C14] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal className="mb-10 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DFB963]/28 bg-[#03130E]/80 px-3.5 py-1">
              <span className="font-ui text-[11px] font-bold text-[#DFB963]" dir="ltr">
                06
              </span>
              <span className="h-3 w-[1px] bg-[#DFB963]/30" />
              <span className="font-ui text-xs font-medium text-[#C8DBD2]">
                {f.faqSectionLabel}
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#F6F2E9] sm:text-4xl md:text-5xl">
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

      {/* SECTION 07: GOOGLE MEET + SMART WHATSAPP GATEWAY */}
      <section
        id="apply-gateway"
        className="relative overflow-hidden border-t border-[#DFB963]/16 bg-[#03130E] py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(27,196,142,0.12),transparent_48%),radial-gradient(circle_at_80%_70%,rgba(223,185,99,0.1),transparent_48%)]"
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

          <Reveal delay={0.08} className="grid gap-7 lg:grid-cols-12 lg:items-start">
            {/* Owner Bio Card — appears BELOW form on mobile so booking is immediate! */}
            <div className="order-2 flex flex-col gap-5 lg:order-1 lg:col-span-5">
              {/* Quiet Luxury #4: Private Black-Card Framed Bio Card with Subtle Crest Watermark */}
              <div className="glass-emerald-strong relative overflow-hidden rounded-3xl p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:p-8">
                {/* Inner Double Gold Hairline Frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#DFB963]/18"
                />
                {/* Whisper-Soft Brand Crest Watermark */}
                <img
                  src={BRAND_CONFIG.logoPath}
                  alt=""
                  aria-hidden="true"
                  className={`pointer-events-none absolute -bottom-8 h-44 w-44 rounded-full object-cover opacity-[0.055] mix-blend-luminosity ${
                    isRtl ? '-left-8' : '-right-8'
                  }`}
                />

                <div className="relative z-10">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFB963]/38 bg-[#03130E]/82 px-3 py-1 font-ui text-[11px] font-bold text-[#F4DC96]">
                      <Sparkles className="h-3.5 w-3.5 text-[#DFB963]" />
                      {f.gatewayBadge}
                    </span>
                    <DxnOfficialLogo className="h-8 w-auto" />
                  </div>

                  <div className="flex items-center gap-4">
                    <img
                      src={BRAND_CONFIG.logoPath}
                      alt={t.meta.ownerName}
                      className="h-20 w-20 shrink-0 rounded-2xl border-2 border-[#DFB963]/60 object-cover shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
                    />
                    <div>
                      <h2 className="font-display text-2xl font-bold text-[#F6F2E9] sm:text-3xl">
                        {t.meta.ownerName}
                      </h2>
                      <p className="latin-tracking mt-0.5 font-ui text-[11px] font-semibold uppercase text-[#DFB963]">
                        {BRAND_CONFIG.ownerNameEn}
                      </p>
                      <p className="mt-1 font-ui text-xs text-[#28D49E]">{f.ownerRole}</p>
                    </div>
                  </div>

                  <p className="mt-5 font-body text-[15px] leading-[1.85] text-[#DCE7E1] sm:text-[16px]">
                    {f.ownerBio}
                  </p>

                  {/* Dual Direct Contact Options: WhatsApp/Phone + Email + Share */}
                  <div className="mt-6 grid grid-cols-2 gap-2.5">
                    <a
                      href={buildWhatsAppUrl(f.directMessageText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1BC48E]/40 bg-[#0E7C5B]/25 px-3.5 py-2.5 font-ui text-xs font-bold text-[#F6F2E9] transition-colors hover:bg-[#0E7C5B]/45"
                    >
                      <Phone className="h-4 w-4 text-[#28D49E]" />
                      <span>{f.directMessageBtn}</span>
                    </a>

                    <a
                      href={buildMailtoUrl(f.directEmailSubject, f.directMessageText)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DFB963]/38 bg-[#DFB963]/14 px-3.5 py-2.5 font-ui text-xs font-bold text-[#F4DC96] transition-colors hover:bg-[#DFB963]/25"
                    >
                      <Mail className="h-4 w-4 text-[#DFB963]" />
                      <span>{f.directEmailBtn}</span>
                    </a>
                  </div>

                  {/* Direct Contact Info Bar + Share */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DFB963]/16 bg-[#03130E]/65 px-3.5 py-2.5 text-[11px] font-ui text-[#C8DBD2]">
                    <a
                      href={`mailto:${BRAND_CONFIG.email}`}
                      dir="ltr"
                      className="inline-flex items-center gap-1.5 text-[#F4DC96] transition-colors hover:text-[#F6F2E9]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#DFB963]" />
                      <span>{BRAND_CONFIG.email}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleShare}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#28D49E] transition-colors hover:text-[#F6F2E9] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>{f.copiedBtn}</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="h-3.5 w-3.5" />
                          <span>{f.shareBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Smart Google Meet Application Form — FIRST on mobile for faster conversion */}
            <div className="luxury-border-glow order-1 lg:order-2 lg:col-span-7">
              <div className="luxury-border-inner glass-emerald-strong p-6 sm:p-8">
                <div className="mb-6">
                  <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#1BC48E]/30 bg-[#03130E]/75 px-3 py-1 font-ui text-[11px] font-semibold text-[#28D49E]">
                    <CalendarClock className="h-3.5 w-3.5" />
                    <span>{f.formBadge}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#F6F2E9] sm:text-3xl">
                    {f.formTitle}
                  </h3>
                  <p className="mt-1.5 font-body text-[15px] leading-[1.85] text-[#C8DBD2] sm:text-[16px]">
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

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-1.5 block font-ui text-xs font-semibold text-[#C8DBD2]"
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
                        className="w-full rounded-xl border border-[#DFB963]/22 bg-[#03130E]/85 px-4 py-3 font-body text-sm text-[#F6F2E9] placeholder-[#A4BCB2]/50 outline-none transition-colors focus:border-[#DFB963]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="country"
                        className="mb-1.5 block font-ui text-xs font-semibold text-[#C8DBD2]"
                      >
                        {f.countryLabel}
                      </label>
                      <select
                        id="country"
                        value={countryIdx}
                        onChange={(e) => setCountryIdx(Number(e.target.value))}
                        className="w-full rounded-xl border border-[#DFB963]/22 bg-[#03130E]/85 px-4 py-3 font-body text-sm text-[#F6F2E9] outline-none transition-colors focus:border-[#DFB963]"
                      >
                        {f.countries.map((c, idx) => (
                          <option key={c} value={idx} className="bg-[#03130E]">
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="accountUrl"
                      className="mb-1.5 block font-ui text-xs font-semibold text-[#C8DBD2]"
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
                      placeholder="https://instagram.com/username"
                      className="w-full rounded-xl border border-[#DFB963]/22 bg-[#03130E]/85 px-4 py-3 text-left font-ui text-sm text-[#F6F2E9] placeholder-[#A4BCB2]/50 outline-none transition-colors focus:border-[#DFB963]"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="niche"
                        className="mb-1.5 block font-ui text-xs font-semibold text-[#C8DBD2]"
                      >
                        {f.nicheLabel}
                      </label>
                      <select
                        id="niche"
                        value={nicheIdx}
                        onChange={(e) => setNicheIdx(Number(e.target.value))}
                        className="w-full rounded-xl border border-[#DFB963]/22 bg-[#03130E]/85 px-4 py-3 font-body text-sm text-[#F6F2E9] outline-none transition-colors focus:border-[#DFB963]"
                      >
                        {f.niches.map((n, idx) => (
                          <option key={n} value={idx} className="bg-[#03130E]">
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="mb-1.5 block font-ui text-xs font-semibold text-[#C8DBD2]">
                        {f.followersLabel}
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {f.followerTiers.map((tier, idx) => {
                          const active = followersIdx === idx;
                          return (
                            <button
                              key={tier}
                              type="button"
                              onClick={() => {
                                triggerHaptic(8);
                                setFollowersIdx(idx);
                              }}
                              className={`rounded-xl border px-2.5 py-2.5 font-ui text-xs font-semibold transition-all cursor-pointer ${
                                active
                                  ? 'border-[#DFB963] bg-[#DFB963]/18 text-[#F4DC96]'
                                  : 'border-[#DFB963]/18 bg-[#03130E]/75 text-[#A4BCB2] hover:border-[#DFB963]/40'
                              }`}
                            >
                              {tier}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Google Meet Preferred Day & Time */}
                  <div className="rounded-2xl border border-[#1BC48E]/22 bg-[#03130E]/65 p-4">
                    <div className="mb-3 flex items-center gap-2 font-ui text-xs font-bold text-[#28D49E]">
                      <Video className="h-4 w-4" />
                      <span>{f.meetSectionTitle}</span>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <span className="mb-1.5 block font-ui text-[11px] text-[#A4BCB2]">
                          {f.meetDayLabel}
                        </span>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {f.meetDays.map((day, idx) => {
                            const active = meetDayIdx === idx;
                            return (
                              <button
                                key={day}
                                type="button"
                                onClick={() => {
                                  triggerHaptic(8);
                                  setMeetDayIdx(idx);
                                }}
                                className={`rounded-xl border px-2.5 py-2 font-ui text-xs font-semibold transition-all cursor-pointer ${
                                  active
                                    ? 'border-[#1BC48E] bg-[#1BC48E]/18 text-[#F6F2E9]'
                                    : 'border-[#DFB963]/16 bg-[#062018]/75 text-[#A4BCB2] hover:border-[#1BC48E]/40'
                                }`}
                              >
                                {day}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <span className="mb-1.5 block font-ui text-[11px] text-[#A4BCB2]">
                          {f.meetTimeLabel}
                        </span>
                        <div className="grid gap-2 sm:grid-cols-3">
                          {f.meetTimes.map((time, idx) => {
                            const active = meetTimeIdx === idx;
                            return (
                              <button
                                key={time}
                                type="button"
                                onClick={() => {
                                  triggerHaptic(8);
                                  setMeetTimeIdx(idx);
                                }}
                                className={`rounded-xl border px-2.5 py-2 font-ui text-xs font-semibold transition-all cursor-pointer ${
                                  active
                                    ? 'border-[#DFB963] bg-[#DFB963]/18 text-[#F4DC96]'
                                    : 'border-[#DFB963]/16 bg-[#062018]/75 text-[#A4BCB2] hover:border-[#DFB963]/40'
                                }`}
                              >
                                {time}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Preferred Contact Channel Selector: WhatsApp/Phone vs Email */}
                  <div>
                    <span className="mb-2 block font-ui text-xs font-semibold text-[#C8DBD2]">
                      {f.contactChannelLabel}
                    </span>
                    <div className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => {
                          triggerHaptic(8);
                          setContactChannel('whatsapp');
                        }}
                        className={`flex items-center gap-3 rounded-2xl border p-3 transition-all cursor-pointer ${
                          isRtl ? 'text-right' : 'text-left'
                        } ${
                          contactChannel === 'whatsapp'
                            ? 'border-[#1BC48E] bg-[#0E7C5B]/25 shadow-[0_0_20px_rgba(27,196,142,0.16)]'
                            : 'border-[#DFB963]/18 bg-[#03130E]/70 hover:border-[#1BC48E]/45'
                        }`}
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1BC48E]/18 text-[#28D49E]">
                          <MessageCircle className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="block truncate font-ui text-xs font-bold text-[#F6F2E9]">
                            {f.channelPhoneLabel}
                          </span>
                          <span
                            className="block truncate font-ui text-[10px] text-[#A4BCB2]"
                            dir="ltr"
                          >
                            {f.channelPhoneSub}
                          </span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          triggerHaptic(8);
                          setContactChannel('email');
                        }}
                        className={`flex items-center gap-3 rounded-2xl border p-3 transition-all cursor-pointer ${
                          isRtl ? 'text-right' : 'text-left'
                        } ${
                          contactChannel === 'email'
                            ? 'border-[#DFB963] bg-[#DFB963]/18 shadow-[0_0_20px_rgba(223,185,99,0.16)]'
                            : 'border-[#DFB963]/18 bg-[#03130E]/70 hover:border-[#DFB963]/45'
                        }`}
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DFB963]/18 text-[#F4DC96]">
                          <Mail className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <span className="block truncate font-ui text-xs font-bold text-[#F6F2E9]">
                            {f.channelEmailLabel}
                          </span>
                          <span
                            className="block truncate font-ui text-[10px] text-[#F4DC96]/85"
                            dir="ltr"
                          >
                            {f.channelEmailSub}
                          </span>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Conditional Creator Email Field when Email channel is selected */}
                  <AnimatePresence initial={false}>
                    {contactChannel === 'email' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-0.5">
                          <label
                            htmlFor="applicantEmail"
                            className="mb-1.5 block font-ui text-xs font-semibold text-[#F4DC96]"
                          >
                            {f.applicantEmailLabel}
                          </label>
                          <input
                            id="applicantEmail"
                            type="email"
                            required={contactChannel === 'email'}
                            dir="ltr"
                            value={applicantEmail}
                            onChange={(e) => setApplicantEmail(e.target.value)}
                            placeholder={f.applicantEmailPlaceholder}
                            className="w-full rounded-xl border border-[#DFB963]/38 bg-[#03130E]/90 px-4 py-3 text-left font-ui text-sm text-[#F6F2E9] placeholder-[#A4BCB2]/50 outline-none transition-colors focus:border-[#F4DC96]"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Collapsible Live Message Preview */}
                  <div className="overflow-hidden rounded-2xl border border-[#1BC48E]/22 bg-[#03130E]/60">
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic(8);
                        setShowPreview((v) => !v);
                      }}
                      aria-expanded={showPreview}
                      className="flex w-full items-center justify-between gap-2 px-4 py-3 font-ui text-xs font-semibold text-[#28D49E] transition-colors hover:bg-[#0A3024]/45 cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2">
                        {contactChannel === 'email' ? (
                          <Mail className="h-4 w-4 text-[#DFB963]" />
                        ) : (
                          <MessageCircle className="h-4 w-4" />
                        )}
                        <span>
                          {showPreview
                            ? f.previewToggleHide
                            : contactChannel === 'email'
                              ? f.previewToggleShowEmail
                              : f.previewToggleShow}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#DFB963] transition-transform duration-200 ${
                          showPreview ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {showPreview && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                        >
                          <div className="border-t border-[#1BC48E]/16 p-4">
                            <div
                              className={`rounded-2xl border border-[#1BC48E]/28 bg-gradient-to-bl from-[#0B3B2B]/90 to-[#06241A]/95 p-4 shadow-inner ${
                                isRtl ? 'rounded-tr-sm' : 'rounded-tl-sm'
                              }`}
                            >
                              <pre className="whitespace-pre-wrap font-body text-[12px] leading-relaxed text-[#E7F0EC]">
                                {formattedPreviewMessage}
                              </pre>
                              <div className="mt-2.5 flex items-center justify-end gap-1 font-ui text-[10px] text-[#28D49E]/85">
                                <span>
                                  {contactChannel === 'email'
                                    ? f.previewReadyEmailPrefix
                                    : f.previewReadyPrefix}
                                </span>
                                <Check className="h-3 w-3" />
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="pt-1">
                    <MagneticButton
                      type="submit"
                      className={`gold-shimmer-sweep flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-l from-[#DFB963] via-[#F4DC96] to-[#C89B3C] px-6 py-4 font-ui text-sm font-extrabold text-[#03130E] shadow-[0_14px_34px_rgba(223,185,99,0.3)] transition-all hover:brightness-105 cursor-pointer sm:text-base ${
                        isSendingEmail ? 'pointer-events-none opacity-80' : ''
                      }`}
                    >
                      {isSendingEmail ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : contactChannel === 'email' ? (
                        <Mail className="h-4 w-4" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                      <span>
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
                        {submittedChannel === 'email' ? f.submittedEmailNotice : f.submittedNotice}
                      </span>
                    </div>
                  )}
                </form>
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
                  : `${BRAND_CONFIG.ownerNameEn} — ${BRAND_CONFIG.taglineEn}`}
              </p>
              <p className="font-body text-[11px] text-[#A4BCB2]">{f.footerTagline}</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-1 sm:items-end">
            <a
              href={`mailto:${BRAND_CONFIG.email}`}
              dir="ltr"
              className="font-ui text-xs font-medium text-[#DFB963] transition-colors hover:text-[#F4DC96]"
            >
              {BRAND_CONFIG.email}
            </a>
            <p className="font-ui text-[11px] text-[#A4BCB2]/80">
              © {new Date().getFullYear()} {t.meta.ownerName}. {f.footerRights}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
