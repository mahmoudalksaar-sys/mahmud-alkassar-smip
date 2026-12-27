import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Send,
  MessageCircle,
  CheckCircle2,
  Share2,
  Check,
  Sparkles,
  Video,
  ClipboardCheck,
  BadgeCheck,
  CalendarClock,
} from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config';
import { useLanguage } from '../i18n/LanguageContext';
import { DxnOfficialLogo } from './DxnOfficialLogo';
import { MagneticButton } from './MagneticButton';
import { Reveal } from './Reveal';
import { triggerHaptic } from '../utils/haptics';

const ADMISSION_ICONS = [Video, ClipboardCheck, BadgeCheck];

export function FaqApplySection() {
  const { t, isRtl } = useLanguage();
  const f = t.faqApply;

  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [fullName, setFullName] = useState('');
  const [countryIdx, setCountryIdx] = useState(0);
  const [accountUrl, setAccountUrl] = useState('');
  const [nicheIdx, setNicheIdx] = useState(0);
  const [followersIdx, setFollowersIdx] = useState(1);
  const [meetDayIdx, setMeetDayIdx] = useState(0);
  const [meetTimeIdx, setMeetTimeIdx] = useState(2);
  const [submitted, setSubmitted] = useState(false);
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
    `• ${f.whatsappFieldCountry}: ${selectedCountry}`,
    `• ${f.whatsappFieldAccount}: ${accountUrl.trim() || 'https://instagram.com/yourhandle'}`,
    `• ${f.whatsappFieldNiche}: ${selectedNiche}`,
    `• ${f.whatsappFieldFollowers}: ${selectedFollowers}`,
    `• ${f.whatsappFieldMeet}: ${selectedMeetDay} — ${selectedMeetTime}`,
    '',
    f.whatsappClosing,
  ].join('\n');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    triggerHaptic([12, 30, 12]);
    setSubmitted(true);
    window.open(buildWhatsAppUrl(formattedPreviewMessage), '_blank', 'noopener,noreferrer');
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

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          {/* 3-Step Official Admission & Google Meet Flow */}
          <Reveal className="mb-10">
            <div className="mb-6 text-center">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#1BC48E]/35 bg-[#062018]/85 px-4 py-1.5">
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

            <div className="grid gap-4 md:grid-cols-3">
              {f.admissionSteps.map((step, idx) => {
                const Icon = ADMISSION_ICONS[idx % ADMISSION_ICONS.length];
                return (
                  <div
                    key={step.num}
                    className="glass-emerald relative rounded-2xl p-5 transition-colors hover:border-[#DFB963]/38"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1BC48E]/30 bg-[#0A3024]/80 text-[#28D49E]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className="rounded-full border border-[#DFB963]/30 bg-[#03130E]/80 px-2.5 py-0.5 font-ui text-xs font-bold text-[#F4DC96]"
                        dir="ltr"
                      >
                        {step.num}
                      </span>
                    </div>
                    <h3 className="font-ui text-base font-bold text-[#F6F2E9]">{step.title}</h3>
                    <p className="mt-1.5 font-body text-[14.5px] leading-[1.8] text-[#D7E5DE] sm:text-[15.5px]">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="grid gap-8 lg:grid-cols-12">
            {/* Owner Bio & Live WhatsApp Preview */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="glass-emerald-strong rounded-3xl p-6 sm:p-7">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFB963]/32 bg-[#03130E]/80 px-3 py-1 font-ui text-[11px] font-bold text-[#F4DC96]">
                    <Sparkles className="h-3.5 w-3.5 text-[#DFB963]" />
                    {f.gatewayBadge}
                  </span>
                  <DxnOfficialLogo className="h-8 w-auto" />
                </div>

                <div className="flex items-center gap-4">
                  <img
                    src={BRAND_CONFIG.logoPath}
                    alt={t.meta.ownerName}
                    className="h-20 w-20 shrink-0 rounded-2xl border-2 border-[#DFB963]/55 object-cover shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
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

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(f.directMessageText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#1BC48E]/40 bg-[#0E7C5B]/25 px-4 py-2.5 font-ui text-xs font-bold text-[#F6F2E9] transition-colors hover:bg-[#0E7C5B]/45"
                  >
                    <MessageCircle className="h-4 w-4 text-[#28D49E]" />
                    <span>{f.directMessageBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DFB963]/35 bg-[#03130E]/75 px-4 py-2.5 font-ui text-xs font-bold text-[#F4DC96] transition-colors hover:bg-[#DFB963]/16 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#28D49E]" />
                        <span>{f.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-4 w-4" />
                        <span>{f.shareBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Live WhatsApp Message Preview Card */}
              <div className="glass-emerald rounded-3xl p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-ui text-xs font-bold text-[#28D49E]">
                    <MessageCircle className="h-4 w-4" />
                    <span>{f.previewTitle}</span>
                  </div>
                  <span className="rounded-full bg-[#1BC48E]/15 px-2.5 py-0.5 font-ui text-[10px] font-semibold text-[#F4DC96]">
                    {f.previewBadge}
                  </span>
                </div>

                <div
                  className={`rounded-2xl border border-[#1BC48E]/28 bg-gradient-to-bl from-[#0B3B2B]/90 to-[#06241A]/95 p-4 shadow-inner ${
                    isRtl ? 'rounded-tr-sm' : 'rounded-tl-sm'
                  }`}
                >
                  <pre className="whitespace-pre-wrap font-body text-[12px] leading-relaxed text-[#E7F0EC]">
                    {formattedPreviewMessage}
                  </pre>
                  <div className="mt-2.5 flex items-center justify-end gap-1 font-ui text-[10px] text-[#28D49E]/85">
                    <span>{f.previewReadyPrefix}</span>
                    <Check className="h-3 w-3" />
                  </div>
                </div>
              </div>
            </div>

            {/* Smart Google Meet Application Form */}
            <div className="luxury-border-glow lg:col-span-7">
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

                  <div className="pt-2">
                    <MagneticButton
                      type="submit"
                      className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-l from-[#DFB963] via-[#F4DC96] to-[#C89B3C] px-6 py-4 font-ui text-sm font-extrabold text-[#03130E] shadow-[0_14px_34px_rgba(223,185,99,0.3)] transition-all hover:brightness-105 cursor-pointer sm:text-base"
                    >
                      <Send className="h-4 w-4" />
                      <span>{f.submitBtn}</span>
                    </MagneticButton>
                  </div>

                  {submitted && (
                    <div className="flex items-center gap-2 rounded-xl border border-[#1BC48E]/40 bg-[#0E7C5B]/20 px-4 py-3 font-body text-xs text-[#E3ECE8]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#28D49E]" />
                      <span>{f.submittedNotice}</span>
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
          className={`mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 ${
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

          <p className="font-ui text-[11px] text-[#A4BCB2]/80">
            © {new Date().getFullYear()} {t.meta.ownerName}. {f.footerRights}
          </p>
        </div>
      </footer>
    </>
  );
}
