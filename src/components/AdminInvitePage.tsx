import { useEffect, useState, type FormEvent } from 'react';
import {
  Lock,
  Send,
  Video,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  ArrowRight,
  CalendarClock,
  Eye,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config';

const PASSCODE_STORAGE_KEY = 'mahmud-vip-invite-passcode';

export function AdminInvitePage() {
  const [passcode, setPasscode] = useState('');
  const [rememberCode, setRememberCode] = useState(true);
  const [creatorName, setCreatorName] = useState('');
  const [creatorEmail, setCreatorEmail] = useState('');
  const [meetDate, setMeetDate] = useState('');
  const [meetTime, setMeetTime] = useState('');
  const [timezone, setTimezone] = useState('بتوقيت مكة المكرمة / إسطنبول (GMT+3)');
  const [meetUrl, setMeetUrl] = useState('');
  const [personalNote, setPersonalNote] = useState('');
  const [inviteLang, setInviteLang] = useState<'ar' | 'en'>('ar');

  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  // Pre-fill creator fields automatically when opened from the email golden button!
  useEffect(() => {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    document.title = 'لوحة إرسال دعوة Google Meet الفخمة | المدرب محمود الكسار';

    const params = new URLSearchParams(window.location.search);
    if (params.get('name')) setCreatorName(params.get('name') || '');
    if (params.get('email')) setCreatorEmail(params.get('email') || '');
    if (params.get('day')) setMeetDate(params.get('day') || '');
    if (params.get('time')) setMeetTime(params.get('time') || '');
    if (params.get('lang') === 'en') {
      setInviteLang('en');
      setTimezone('Mecca / Istanbul Time (GMT+3)');
    }

    try {
      const saved = window.localStorage.getItem(PASSCODE_STORAGE_KEY);
      if (saved) setPasscode(saved);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleLangSwitch = (next: 'ar' | 'en') => {
    setInviteLang(next);
    if (next === 'en' && timezone.includes('بتوقيت')) {
      setTimezone('Mecca / Istanbul Time (GMT+3)');
    } else if (next === 'ar' && timezone.includes('Mecca')) {
      setTimezone('بتوقيت مكة المكرمة / إسطنبول (GMT+3)');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSentTo(null);
    setSending(true);

    try {
      const res = await fetch('/api/send-invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          passcode: passcode.trim(),
          creatorName: creatorName.trim(),
          creatorEmail: creatorEmail.trim(),
          meetUrl: meetUrl.trim(),
          meetDate: meetDate.trim(),
          meetTime: meetTime.trim(),
          timezone: timezone.trim(),
          personalNote: personalNote.trim(),
          lang: inviteLang,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string };

      if (res.ok && data.ok) {
        if (rememberCode) {
          try {
            window.localStorage.setItem(PASSCODE_STORAGE_KEY, passcode.trim());
          } catch {
            // Ignore storage errors
          }
        }
        setSentTo(creatorEmail.trim());
      } else if (res.status === 401 || data.code === 'UNAUTHORIZED') {
        setErrorMsg('الرمز السري غير صحيح. يرجى التأكد من الرمز والمحاولة مرة أخرى.');
      } else if (data.code === 'VALIDATION_ERROR') {
        setErrorMsg('يرجى التأكد من ملء الاسم، البريد الإلكتروني، التاريخ، الوقت، ورابط Google Meet.');
      } else {
        setErrorMsg('تعذّر إرسال الدعوة حالياً. يرجى المحاولة مرة أخرى بعد ثوانٍ.');
      }
    } catch {
      setErrorMsg('تعذّر الاتصال بالسيرفر. تحقق من الاتصال بالإنترنت وحاول مجدداً.');
    } finally {
      setSending(false);
    }
  };

  const isPreviewAr = inviteLang === 'ar';

  return (
    <div
      dir="rtl"
      className="relative min-h-screen bg-[#03130E] px-4 py-8 text-[#F6F2E9] sm:px-6 sm:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(27,196,142,0.12),transparent_48%),radial-gradient(circle_at_80%_80%,rgba(223,185,99,0.1),transparent_48%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Top Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={BRAND_CONFIG.logoPath}
              alt={BRAND_CONFIG.ownerNameAr}
              className="h-12 w-12 rounded-xl border border-[#DFB963]/55 object-cover"
            />
            <div>
              <h1 className="font-display text-xl font-bold text-[#F6F2E9] sm:text-2xl">
                لوحة إرسال دعوة <span className="text-gold-gradient">Google Meet الفخمة</span>
              </h1>
              <p className="font-ui text-xs text-[#A4BCB2]">
                إرسال رسمي باسم {BRAND_CONFIG.ownerNameAr} •{' '}
                <span dir="ltr" className="text-[#DFB963]">
                  {BRAND_CONFIG.email}
                </span>
              </p>
            </div>
          </div>

          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#DFB963]/30 bg-[#062018]/80 px-4 py-2 font-ui text-xs font-semibold text-[#F4DC96] transition-colors hover:border-[#DFB963]"
          >
            <ArrowRight className="h-4 w-4" />
            <span>العودة للموقع الرئيسي</span>
          </a>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Form Column (7 cols) */}
          <div className="luxury-border-glow lg:col-span-7">
            <div className="luxury-border-inner glass-emerald-strong p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#1BC48E]/35 bg-[#03130E]/80 px-3.5 py-1 font-ui text-xs font-bold text-[#28D49E]">
                  <Sparkles className="h-3.5 w-3.5 text-[#DFB963]" />
                  <span>بطاقة دعوة VIP مخصّصة</span>
                </div>

                {/* Invite Email Language Toggle */}
                <div className="inline-flex rounded-full border border-[#DFB963]/28 bg-[#03130E]/80 p-1">
                  <button
                    type="button"
                    onClick={() => handleLangSwitch('ar')}
                    className={`rounded-full px-3 py-1 font-ui text-xs font-bold transition-colors cursor-pointer ${
                      inviteLang === 'ar'
                        ? 'bg-[#DFB963] text-[#03130E]'
                        : 'text-[#A4BCB2] hover:text-[#F6F2E9]'
                    }`}
                  >
                    دعوة بالعربية
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLangSwitch('en')}
                    className={`rounded-full px-3 py-1 font-ui text-xs font-bold transition-colors cursor-pointer ${
                      inviteLang === 'en'
                        ? 'bg-[#DFB963] text-[#03130E]'
                        : 'text-[#A4BCB2] hover:text-[#F6F2E9]'
                    }`}
                  >
                    English Invite
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Passcode Bar */}
                <div className="rounded-2xl border border-[#DFB963]/26 bg-[#03130E]/75 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="passcode"
                      className="inline-flex items-center gap-2 font-ui text-xs font-bold text-[#F4DC96]"
                    >
                      <Lock className="h-3.5 w-3.5 text-[#DFB963]" />
                      <span>الرمز السري الخاص بك *</span>
                    </label>
                    <label className="inline-flex items-center gap-2 font-ui text-[11px] text-[#A4BCB2] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberCode}
                        onChange={(e) => setRememberCode(e.target.checked)}
                        className="accent-[#DFB963]"
                      />
                      <span>حفظ الرمز على هذا الجهاز</span>
                    </label>
                  </div>
                  <input
                    id="passcode"
                    type="password"
                    required
                    dir="ltr"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="••••••"
                    className="mt-2.5 w-full rounded-xl border border-[#DFB963]/22 bg-[#062018] px-4 py-2.5 text-left font-ui text-sm text-[#F6F2E9] outline-none focus:border-[#DFB963]"
                  />
                </div>

                {/* Creator Name & Email */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="creatorName"
                      className="mb-1.5 block font-ui text-xs font-semibold text-[#C8DBD2]"
                    >
                      اسم المؤثر *
                    </label>
                    <input
                      id="creatorName"
                      type="text"
                      required
                      value={creatorName}
                      onChange={(e) => setCreatorName(e.target.value)}
                      placeholder="اكتب اسم المؤثر"
                      className="w-full rounded-xl border border-[#DFB963]/22 bg-[#03130E]/85 px-4 py-3 font-body text-sm text-[#F6F2E9] outline-none focus:border-[#DFB963]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="creatorEmail"
                      className="mb-1.5 block font-ui text-xs font-semibold text-[#C8DBD2]"
                    >
                      البريد الإلكتروني للمؤثر *
                    </label>
                    <input
                      id="creatorEmail"
                      type="email"
                      required
                      dir="ltr"
                      value={creatorEmail}
                      onChange={(e) => setCreatorEmail(e.target.value)}
                      placeholder="creator@gmail.com"
                      className="w-full rounded-xl border border-[#DFB963]/22 bg-[#03130E]/85 px-4 py-3 text-left font-ui text-sm text-[#F6F2E9] outline-none focus:border-[#DFB963]"
                    />
                  </div>
                </div>

                {/* Google Meet URL */}
                <div>
                  <label
                    htmlFor="meetUrl"
                    className="mb-1.5 flex items-center gap-1.5 font-ui text-xs font-semibold text-[#28D49E]"
                  >
                    <Video className="h-3.5 w-3.5" />
                    <span>رابط لقاء Google Meet *</span>
                  </label>
                  <input
                    id="meetUrl"
                    type="text"
                    required
                    dir="ltr"
                    value={meetUrl}
                    onChange={(e) => setMeetUrl(e.target.value)}
                    placeholder="https://meet.google.com/xxx-yyyy-zzz"
                    className="w-full rounded-xl border border-[#1BC48E]/40 bg-[#03130E]/90 px-4 py-3 text-left font-ui text-sm text-[#F6F2E9] placeholder-[#A4BCB2]/50 outline-none focus:border-[#28D49E]"
                  />
                </div>

                {/* Date, Time & Timezone */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="meetDate"
                      className="mb-1.5 block font-ui text-xs font-semibold text-[#C8DBD2]"
                    >
                      اليوم / التاريخ المؤكّد *
                    </label>
                    <input
                      id="meetDate"
                      type="text"
                      required
                      value={meetDate}
                      onChange={(e) => setMeetDate(e.target.value)}
                      placeholder="مثال: الاثنين 28 ديسمبر"
                      className="w-full rounded-xl border border-[#DFB963]/22 bg-[#03130E]/85 px-4 py-3 font-body text-sm text-[#F6F2E9] outline-none focus:border-[#DFB963]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="meetTime"
                      className="mb-1.5 block font-ui text-xs font-semibold text-[#C8DBD2]"
                    >
                      الساعة المؤكّدة *
                    </label>
                    <input
                      id="meetTime"
                      type="text"
                      required
                      value={meetTime}
                      onChange={(e) => setMeetTime(e.target.value)}
                      placeholder="مثال: 8:30 مساءً"
                      className="w-full rounded-xl border border-[#DFB963]/22 bg-[#03130E]/85 px-4 py-3 font-body text-sm text-[#F6F2E9] outline-none focus:border-[#DFB963]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="timezone"
                    className="mb-1.5 flex items-center gap-1.5 font-ui text-xs font-semibold text-[#C8DBD2]"
                  >
                    <CalendarClock className="h-3.5 w-3.5 text-[#DFB963]" />
                    <span>المنطقة الزمنية (اختياري)</span>
                  </label>
                  <input
                    id="timezone"
                    type="text"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="w-full rounded-xl border border-[#DFB963]/22 bg-[#03130E]/85 px-4 py-2.5 font-body text-sm text-[#F6F2E9] outline-none focus:border-[#DFB963]"
                  />
                </div>

                {/* Optional Personal Note */}
                <div>
                  <label
                    htmlFor="personalNote"
                    className="mb-1.5 block font-ui text-xs font-semibold text-[#C8DBD2]"
                  >
                    ملاحظة شخصية للمؤثر (اختياري)
                  </label>
                  <textarea
                    id="personalNote"
                    rows={3}
                    value={personalNote}
                    onChange={(e) => setPersonalNote(e.target.value)}
                    placeholder="مثال: سعدت جداً بمشاهدة محتواك الرائع، وبانتظار حديثنا الشيق في الموعد..."
                    className="w-full rounded-xl border border-[#DFB963]/22 bg-[#03130E]/85 px-4 py-3 font-body text-sm text-[#F6F2E9] placeholder-[#A4BCB2]/50 outline-none focus:border-[#DFB963]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="gold-shimmer-sweep flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-l from-[#DFB963] via-[#F4DC96] to-[#C89B3C] px-6 py-4 font-ui text-sm font-extrabold text-[#03130E] shadow-[0_14px_34px_rgba(223,185,99,0.3)] transition-all hover:brightness-105 disabled:opacity-70 cursor-pointer sm:text-base"
                >
                  {sending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>جاري إرسال بطاقة الدعوة الفخمة...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>إرسال بطاقة دعوة Google Meet الفخمة الآن</span>
                    </>
                  )}
                </button>

                {errorMsg && (
                  <div className="flex items-start gap-2 rounded-xl border border-rose-400/40 bg-rose-500/12 px-4 py-3 font-body text-xs text-rose-100">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {sentTo && (
                  <div className="flex items-start gap-2 rounded-xl border border-[#1BC48E]/45 bg-[#0E7C5B]/25 px-4 py-3 font-body text-xs text-[#E3ECE8]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#28D49E]" />
                    <span>
                      تم إرسال بطاقة دعوة Google Meet الفخمة بنجاح إلى{' '}
                      <strong dir="ltr" className="text-[#F4DC96]">
                        {sentTo}
                      </strong>{' '}
                      (مع نسخة محفوظة تلقائياً في بريدك {BRAND_CONFIG.email})!
                    </span>
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Right Live Visual Card Preview (5 cols) */}
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-2 font-ui text-xs font-bold text-[#F4DC96]">
              <Eye className="h-4 w-4 text-[#28D49E]" />
              <span>معاينة حيّة لشكل البطاقة التي ستصل إلى بريد المؤثر</span>
            </div>

            <div
              dir={isPreviewAr ? 'rtl' : 'ltr'}
              className={`overflow-hidden rounded-[22px] border border-[#594B25] bg-[#051D15] shadow-[0_24px_60px_rgba(0,0,0,0.55)] ${
                isPreviewAr ? 'text-right' : 'text-left'
              }`}
            >
              <div className="h-1.5 bg-gradient-to-r from-[#0E7C5B] via-[#F4DC96] to-[#0E7C5B]" />
              <div className="border-b border-[#1B4D3B] bg-[#07261C] p-5">
                <span className="inline-block rounded-full border border-[#DFB963] bg-[#103D2E] px-3 py-1 font-ui text-[10px] font-bold text-[#F4DC96]">
                  {isPreviewAr
                    ? '✦ دعوة لقاء خاص — Google Meet'
                    : '✦ PRIVATE VIP INVITATION — GOOGLE MEET'}
                </span>
                <h2 className="mt-3 font-display text-xl font-bold text-[#F6F2E9]">
                  {isPreviewAr
                    ? `أهلاً بك ${creatorName.trim() || '[اسم المؤثر]'}`
                    : `Welcome, ${creatorName.trim() || '[Creator Name]'}`}
                </h2>
                <p className="mt-2 font-body text-xs leading-relaxed text-[#D7E5DE]">
                  {isPreviewAr
                    ? 'يسعدني تأكيد موعد لقائنا التعريفي الخاص عبر Google Meet لشرح كامل تفاصيل برنامج دعم المؤثرين من DXN (SMIP).'
                    : 'I am pleased to confirm our private 1-on-1 Google Meet briefing for the DXN Social Media Influencer Program (SMIP).'}
                </p>
              </div>

              <div className="space-y-4 p-5">
                <div className="rounded-2xl border border-[#DFB963] bg-[#0B3527] p-4">
                  <p className="font-ui text-[11px] font-bold text-[#28D49E]">
                    {isPreviewAr ? 'تفاصيل الموعد المؤكّد' : 'Confirmed Session Details'}
                  </p>
                  <p className="mt-1 font-ui text-base font-bold text-[#F4DC96]">
                    {meetDate.trim() || (isPreviewAr ? 'اليوم / التاريخ' : 'Confirmed Date')} •{' '}
                    {meetTime.trim() || (isPreviewAr ? 'الساعة' : 'Time')}
                  </p>
                  {timezone.trim() && (
                    <p className="mt-1 font-body text-[11px] text-[#C8DBD2]">{timezone.trim()}</p>
                  )}
                  <div className="mt-4 text-center">
                    <span className="inline-block rounded-full bg-[#DFB963] px-5 py-2 font-ui text-xs font-bold text-[#03130E]">
                      {isPreviewAr
                        ? 'الدخول إلى لقاء Google Meet الآن'
                        : 'Join Google Meet Session Now'}
                    </span>
                    <p className="mt-2 truncate font-ui text-[10px] text-[#28D49E]" dir="ltr">
                      {meetUrl.trim() || 'https://meet.google.com/xxx-yyyy-zzz'}
                    </p>
                  </div>
                </div>

                {personalNote.trim() && (
                  <div
                    className={`rounded-xl bg-[#08271D] p-3.5 ${
                      isPreviewAr ? 'border-r-2 border-[#DFB963]' : 'border-l-2 border-[#DFB963]'
                    }`}
                  >
                    <p className="font-ui text-[10px] font-bold text-[#DFB963]">
                      {isPreviewAr
                        ? 'رسالة شخصية من المدرب محمود الكسار'
                        : 'Personal Note from Coach Mahmud Alkassar'}
                    </p>
                    <p className="mt-1 whitespace-pre-line font-body text-xs text-[#F6F2E9]">
                      {personalNote.trim()}
                    </p>
                  </div>
                )}

                <div className="rounded-xl border border-[#184938] bg-[#08271D] p-3.5 font-body text-[11px] leading-relaxed text-[#DCE7E1]">
                  <p className="mb-1.5 font-ui font-bold text-[#DFB963]">
                    {isPreviewAr ? 'محاور لقائنا التعريفي:' : 'What We Will Cover:'}
                  </p>
                  <p>
                    {isPreviewAr
                      ? '• شرح برنامج SMIP والمتجر الشخصي الجاهز'
                      : '• Complete SMIP & personal storefront walkthrough'}
                  </p>
                  <p>
                    {isPreviewAr
                      ? '• نسبة أرباح تصل إلى 71% عند السفير الملكي Crown Ambassador'
                      : '• Retail profit & bonuses up to 71% at Crown Ambassador'}
                  </p>
                  <p>
                    {isPreviewAr
                      ? '• خطوة رفع الحساب للإدارة العليا للقبول الرسمي'
                      : '• Submitting your profile to senior management'}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#163B2D] bg-[#03130E] px-5 py-3.5">
                <p className="font-ui text-xs font-bold text-[#F4DC96]">
                  {isPreviewAr
                    ? 'بانتظار لقائك بكل ترحيب — المدرب محمود الكسار'
                    : 'Looking forward to meeting you — Coach Mahmud Alkassar'}
                </p>
                <p className="mt-0.5 font-ui text-[10px] text-[#8FAEA1]" dir="ltr">
                  mk@mkdxn1.com • WhatsApp
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
