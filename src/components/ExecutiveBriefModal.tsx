import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Printer,
  Copy,
  Check,
  CalendarClock,
  CheckCircle2,
  Globe2,
  Mail,
  Phone,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config';
import { useLanguage } from '../i18n/LanguageContext';
import { DxnOfficialLogo } from './DxnOfficialLogo';
import { triggerHaptic } from '../utils/haptics';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

interface ExecutiveBriefModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * 30-Second Luxury Executive Brief Drawer / Printable 1-Page PDF Dossier
 * Lets busy creators & talent managers grasp every verified metric & rule instantly,
 * copy a clean executive text brief, or print/save as a clean branded PDF.
 */
export function ExecutiveBriefModal({ open, onClose }: ExecutiveBriefModalProps) {
  const { t, isRtl } = useLanguage();
  const eb = t.executiveBrief;
  const [copied, setCopied] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);

  useLockBodyScroll(open, sheetRef);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handlePrintPdf = () => {
    triggerHaptic(10);
    window.print();
  };

  const handleCopyBrief = async () => {
    triggerHaptic(10);
    const plainText = [
      `${eb.title} — ${t.meta.ownerName}`,
      '────────────────────────',
      ...eb.metrics.map((m) => `• ${m.value} — ${m.label} (${m.sub})`),
      '',
      eb.tracksHeading + ':',
      `• ${eb.track1Title}: ${eb.track1Desc}`,
      `• ${eb.track2Title}: ${eb.track2Desc}`,
      '',
      `${eb.marketsHeading}: ${eb.marketsLine}`,
      '',
      `${eb.contactHeading}:`,
      `• Email: ${BRAND_CONFIG.email}`,
      `• WhatsApp: ${BRAND_CONFIG.whatsappDisplay}`,
      `• DXN Direct Registration: ${BRAND_CONFIG.dxnRegistrationUrl}`,
      `• Portal: ${window.location.origin}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleJumpToBooking = () => {
    triggerHaptic(10);
    onClose();
    window.setTimeout(() => {
      document.getElementById('apply-gateway')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 180);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="executive-brief-backdrop fixed inset-0 z-[95] flex items-center justify-center bg-[#03130E]/86 p-3 backdrop-blur-md sm:p-5"
        >
          <motion.div
            ref={sheetRef}
            id="executive-brief-sheet"
            role="dialog"
            aria-modal="true"
            aria-label={eb.title}
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="executive-brief-card glass-emerald-strong relative max-h-[92vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl p-5 shadow-[0_32px_90px_rgba(0,0,0,0.65)] sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              aria-label={eb.closeAria}
              onClick={onClose}
              className={`no-print absolute top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#DFB963]/35 bg-[#03130E]/85 text-[#F6F2E9] transition-colors hover:border-[#DFB963] cursor-pointer sm:top-5 ${
                isRtl ? 'left-4 sm:left-5' : 'right-4 sm:right-5'
              }`}
            >
              <X className="h-4 w-4" />
            </button>

            {/* Branded Executive Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFB963]/20 pb-5">
              <div className="flex items-center gap-3.5">
                <img
                  src={BRAND_CONFIG.logoPath}
                  alt={t.meta.ownerName}
                  className="h-14 w-14 shrink-0 rounded-2xl border-2 border-[#DFB963]/60 object-cover"
                />
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1BC48E]/35 bg-[#1BC48E]/12 px-3 py-0.5 font-ui text-[11px] font-bold text-[#28D49E]">
                    <Sparkles className="h-3 w-3" />
                    <span>{eb.badge}</span>
                  </span>
                  <h2 className="mt-1.5 font-display text-xl font-bold text-[#F6F2E9] sm:text-2xl">
                    {eb.title}
                  </h2>
                  <p className="font-ui text-xs font-semibold text-[#DFB963]">
                    {t.meta.ownerName} • {BRAND_CONFIG.ownerNameEn}
                  </p>
                </div>
              </div>

              <div className={isRtl ? 'pl-10 sm:pl-12' : 'pr-10 sm:pr-12'}>
                <DxnOfficialLogo className="h-10 w-auto" />
              </div>
            </div>

            <p className="mt-4 font-body text-[14px] leading-[1.8] text-[#C8DBD2]">
              {eb.subtitle}
            </p>

            {/* 4 Key Verified Metrics Strip */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {eb.metrics.map((m) => (
                <div
                  key={m.label}
                  className="brief-metric-tile rounded-2xl border border-[#DFB963]/22 bg-[#03130E]/72 p-3.5 text-center"
                >
                  <p className="font-ui text-lg font-extrabold text-gold-gradient sm:text-xl" dir="ltr">
                    {m.value}
                  </p>
                  <p className="mt-1 font-ui text-[11.5px] font-bold text-[#F6F2E9]">{m.label}</p>
                  <p className="mt-0.5 font-body text-[10.5px] text-[#A4BCB2]">{m.sub}</p>
                </div>
              ))}
            </div>

            {/* 2-Column Executive Summary */}
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {/* Tracks & Eligibility */}
              <div className="brief-section-box rounded-2xl border border-[#DFB963]/18 bg-[#03130E]/60 p-4">
                <h3 className="font-ui text-xs font-extrabold text-[#F4DC96]">{eb.tracksHeading}</h3>
                <div className="mt-3 space-y-3">
                  <div>
                    <p className="font-ui text-xs font-bold text-[#F6F2E9]">{eb.track1Title}</p>
                    <p className="mt-1 font-body text-[12.5px] leading-[1.7] text-[#C8DBD2]">
                      {eb.track1Desc}
                    </p>
                  </div>
                  <div className="border-t border-[#DFB963]/12 pt-2.5">
                    <p className="font-ui text-xs font-bold text-[#28D49E]">{eb.track2Title}</p>
                    <p className="mt-1 font-body text-[12.5px] leading-[1.7] text-[#C8DBD2]">
                      {eb.track2Desc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Guarantees & Benefits */}
              <div className="brief-section-box rounded-2xl border border-[#DFB963]/18 bg-[#03130E]/60 p-4">
                <h3 className="font-ui text-xs font-extrabold text-[#28D49E]">
                  {eb.guaranteesHeading}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {eb.guarantees.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 font-body text-[12.5px] leading-[1.68] text-[#DCE7E1]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#28D49E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Markets + 3 Steps */}
            <div className="mt-4 grid gap-4 md:grid-cols-12">
              <div className="brief-section-box rounded-2xl border border-[#DFB963]/18 bg-[#03130E]/60 p-4 md:col-span-5">
                <div className="flex items-center gap-1.5 font-ui text-xs font-extrabold text-[#F4DC96]">
                  <Globe2 className="h-3.5 w-3.5 text-[#28D49E]" />
                  <span>{eb.marketsHeading}</span>
                </div>
                <p className="mt-2 font-body text-[12.5px] leading-[1.75] text-[#DCE7E1]">
                  {eb.marketsLine}
                </p>
              </div>

              <div className="brief-section-box rounded-2xl border border-[#DFB963]/18 bg-[#03130E]/60 p-4 md:col-span-7">
                <p className="font-ui text-xs font-extrabold text-[#F4DC96]">{eb.stepsHeading}</p>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                  {eb.steps.map((step) => (
                    <div
                      key={step.num}
                      className="rounded-xl border border-[#DFB963]/14 bg-[#062018]/70 px-3 py-2"
                    >
                      <span className="font-ui text-[10px] font-bold text-[#DFB963]" dir="ltr">
                        {step.num}
                      </span>
                      <p className="mt-0.5 font-ui text-[11.5px] font-bold leading-snug text-[#F6F2E9]">
                        {step.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Official Contact & Registration Block (Visible on Screen & Printed PDF) */}
            <div className="brief-section-box mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DFB963]/24 bg-[#03130E]/75 px-4 py-3 text-xs">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5 font-ui font-semibold text-[#F4DC96]" dir="ltr">
                  <Mail className="h-3.5 w-3.5 text-[#DFB963]" />
                  <span>{BRAND_CONFIG.email}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-ui font-semibold text-[#28D49E]" dir="ltr">
                  <Phone className="h-3.5 w-3.5" />
                  <span>{BRAND_CONFIG.whatsappDisplay}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFB963]/35 bg-[#DFB963]/12 px-2.5 py-0.5 font-ui font-bold text-[#F4DC96]" dir="ltr">
                  <span>Sponsor: {BRAND_CONFIG.sponsorCode}</span>
                </span>
              </div>
              <a
                href={BRAND_CONFIG.dxnRegistrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-ui font-bold text-[#28D49E] hover:underline"
              >
                <span>{eb.registerLinkLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <p className="mt-3 font-body text-[11px] leading-relaxed text-[#A4BCB2]">
              {eb.disclaimer}
            </p>

            {/* Interactive Royal Action Bar (Hidden when Printing PDF) */}
            <div className="no-print mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#DFB963]/16 pt-4">
              <button
                type="button"
                onClick={handleJumpToBooking}
                className="btn-royal-gold gold-shimmer-sweep inline-flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3 font-display text-sm font-bold cursor-pointer sm:text-[15px]"
              >
                <CalendarClock className="relative z-10 h-4 w-4 shrink-0" />
                <span className="relative z-10">{eb.bookNowBtn}</span>
              </button>

              <button
                type="button"
                onClick={handlePrintPdf}
                className="btn-royal-glass-gold inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 font-display text-xs font-bold cursor-pointer sm:text-[13.5px]"
              >
                <Printer className="h-4 w-4 shrink-0" />
                <span>{eb.printPdfBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="btn-royal-glass-emerald inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 font-display text-xs font-bold cursor-pointer sm:text-[13.5px]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 shrink-0" />
                    <span>{eb.copiedSummaryBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0" />
                    <span>{eb.copySummaryBtn}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
