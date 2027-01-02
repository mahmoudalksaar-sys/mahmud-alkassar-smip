interface AssetFetcher {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: AssetFetcher;
  RECIPIENT_EMAIL?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  WEB3FORMS_ACCESS_KEY?: string;
  ADMIN_INVITE_PASSCODE?: string;
}

interface ContactPayload {
  fullName?: string;
  applicantEmail?: string;
  country?: string;
  accountUrl?: string;
  niche?: string;
  followers?: string;
  meetDay?: string;
  meetTime?: string;
  lang?: 'ar' | 'en';
  formattedMessage?: string;
  website_hp?: string;
}

interface InvitePayload {
  passcode?: string;
  creatorName?: string;
  creatorEmail?: string;
  meetUrl?: string;
  meetDate?: string;
  meetTime?: string;
  timezone?: string;
  personalNote?: string;
  lang?: 'ar' | 'en';
}

const WHATSAPP_URL = 'https://wa.me/905350167355';

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function timingSafeEqual(a: string, b: string): boolean {
  const maxLen = Math.max(a.length, b.length);
  let mismatch = a.length === b.length ? 0 : 1;
  for (let i = 0; i < maxLen; i++) {
    mismatch |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return mismatch === 0;
}

function getFontStack(isAr: boolean): string {
  return isAr
    ? "'Segoe UI', Tahoma, 'Helvetica Neue', Arial, sans-serif"
    : "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif";
}

/**
 * Email #1: Admin Notification sent to Coach Mahmud Alkassar (mk@mkdxn1.com)
 * Includes a 1-tap golden button to open the pre-filled VIP /invite panel!
 */
function buildAdminNotificationHtml(data: {
  fullName: string;
  applicantEmail: string;
  country: string;
  accountUrl: string;
  niche: string;
  followers: string;
  meetDay: string;
  meetTime: string;
  lang: 'ar' | 'en';
  siteOrigin: string;
}): string {
  const isAr = data.lang === 'ar';
  const dir = isAr ? 'rtl' : 'ltr';
  const align = isAr ? 'right' : 'left';
  const fontStack = getFontStack(isAr);

  const safeAccountHref = /^https?:\/\//i.test(data.accountUrl)
    ? data.accountUrl
    : `https://${data.accountUrl}`;

  const inviteParams = new URLSearchParams({
    name: data.fullName,
    email: data.applicantEmail,
    day: data.meetDay,
    time: data.meetTime,
    lang: data.lang,
  });
  const vipInvitePanelUrl = `${data.siteOrigin}/invite?${inviteParams.toString()}`;

  const fields: { label: string; value: string; isLtr?: boolean; href?: string }[] = isAr
    ? [
        { label: 'الاسم الكامل', value: data.fullName },
        {
          label: 'البريد الإلكتروني للمؤثر',
          value: data.applicantEmail,
          isLtr: true,
          href: `mailto:${data.applicantEmail}`,
        },
        { label: 'الدولة', value: data.country },
        {
          label: 'رابط الحساب الرئيسي',
          value: data.accountUrl,
          isLtr: true,
          href: safeAccountHref,
        },
        { label: 'مجال المحتوى', value: data.niche },
        { label: 'عدد المتابعين التقريبي', value: data.followers, isLtr: true },
      ]
    : [
        { label: 'Full Name', value: data.fullName },
        {
          label: 'Creator Email',
          value: data.applicantEmail,
          isLtr: true,
          href: `mailto:${data.applicantEmail}`,
        },
        { label: 'Country', value: data.country },
        {
          label: 'Main Social Account',
          value: data.accountUrl,
          isLtr: true,
          href: safeAccountHref,
        },
        { label: 'Content Niche', value: data.niche },
        { label: 'Approximate Followers', value: data.followers, isLtr: true },
      ];

  const fieldCardsHtml = fields
    .map((f) => {
      const valueInner = f.href
        ? `<a href="${escapeHtml(f.href)}" style="color:#28d49e;text-decoration:none;font-weight:700;word-break:break-all;">${escapeHtml(f.value)}</a>`
        : escapeHtml(f.value);

      const valueBlock = f.isLtr
        ? `<span dir="ltr" style="display:inline-block;direction:ltr;unicode-bidi:embed;">${valueInner}</span>`
        : valueInner;

      return `
        <tr>
          <td dir="${dir}" align="${align}" style="padding:0 0 12px 0;direction:${dir};text-align:${align};">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:separate;background-color:#08271d;border:1px solid #184938;border-radius:14px;direction:${dir};">
              <tr>
                <td dir="${dir}" align="${align}" style="padding:14px 18px;direction:${dir};text-align:${align};font-family:${fontStack};">
                  <div dir="${dir}" style="font-size:12px;line-height:1.5;color:#dfb963;font-weight:700;margin:0 0 6px 0;direction:${dir};text-align:${align};">
                    ${escapeHtml(f.label)}
                  </div>
                  <div dir="${dir}" style="font-size:16px;line-height:1.7;color:#f6f2e9;font-weight:600;margin:0;direction:${dir};text-align:${align};">
                    ${valueBlock}
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>`;
    })
    .join('');

  return `<!doctype html>
<html dir="${dir}" lang="${data.lang}">
  <head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
  <body dir="${dir}" style="margin:0;padding:0;background-color:#03130e;font-family:${fontStack};direction:${dir};text-align:${align};">
    <div dir="${dir}" style="width:100%;background-color:#03130e;padding:28px 14px;box-sizing:border-box;direction:${dir};text-align:${align};">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" align="center" style="max-width:600px;width:100%;margin:0 auto;border-collapse:separate;background-color:#051d15;border:1px solid #3c3a23;border-radius:22px;overflow:hidden;direction:${dir};">
        <tr>
          <td style="height:4px;background:linear-gradient(90deg,#0e7c5b,#dfb963,#f4dc96,#dfb963,#0e7c5b);font-size:0;line-height:0;">&nbsp;</td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:28px 26px 22px 26px;background-color:#07261c;border-bottom:1px solid #174434;direction:${dir};text-align:${align};font-family:${fontStack};">
            <div dir="${dir}" style="display:inline-block;padding:5px 14px;border-radius:999px;background-color:#0d3a2b;border:1px solid #2b6852;color:#f4dc96;font-size:12px;font-weight:700;margin:0 0 14px 0;">
              ${isAr ? 'المدرب محمود الكسار • برنامج دعم المؤثرين DXN SMIP' : 'COACH MAHMUD ALKASSAR • DXN SMIP'}
            </div>
            <h1 dir="${dir}" style="margin:0 0 10px 0;font-size:23px;line-height:1.5;color:#f6f2e9;font-weight:700;direction:${dir};text-align:${align};">
              ${isAr ? 'طلب حجز لقاء تعريفي جديد عبر Google Meet' : 'New Google Meet Briefing Request'}
            </h1>
            <p dir="${dir}" style="margin:0;font-size:14px;line-height:1.8;color:#b8cfc5;direction:${dir};text-align:${align};">
              ${
                isAr
                  ? 'وصلتك بيانات مؤثر جديد يرغب بحجز لقاء تعريفي كامل للبرنامج، وقد تم إرسال رسالة استلام فخمة تلقائياً إلى بريده.'
                  : 'A new content creator submitted a briefing request. An automatic confirmation card has already been delivered to their inbox.'
              }
            </p>
          </td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:22px 26px 10px 26px;direction:${dir};text-align:${align};">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:separate;background-color:#0b3527;border:1px solid #dfb963;border-radius:16px;direction:${dir};">
              <tr>
                <td dir="${dir}" align="${align}" style="padding:16px 20px;direction:${dir};text-align:${align};font-family:${fontStack};">
                  <div dir="${dir}" style="font-size:12px;line-height:1.5;color:#28d49e;font-weight:700;margin:0 0 6px 0;direction:${dir};text-align:${align};">
                    ${isAr ? 'الموعد المفضّل للقاء Google Meet' : 'Preferred Google Meet Schedule'}
                  </div>
                  <div dir="${dir}" style="font-size:18px;line-height:1.6;color:#f4dc96;font-weight:700;margin:0;direction:${dir};text-align:${align};">
                    ${escapeHtml(data.meetDay)} &nbsp;•&nbsp; ${escapeHtml(data.meetTime)}
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:12px 26px 14px 26px;direction:${dir};text-align:${align};">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:collapse;direction:${dir};">
              ${fieldCardsHtml}
            </table>
          </td>
        </tr>
        <tr>
          <td dir="${dir}" align="center" style="padding:10px 26px 26px 26px;text-align:center;font-family:${fontStack};">
            <a href="${escapeHtml(vipInvitePanelUrl)}" style="display:inline-block;padding:15px 28px;border-radius:999px;background-color:#dfb963;color:#03130e;font-size:15px;font-weight:700;text-decoration:none;line-height:1.4;">
              ${isAr ? 'إرسال بطاقة دعوة Google Meet الفخمة للمؤثر ✦' : 'Send Luxury Google Meet VIP Card ✦'}
            </a>
            <div dir="${dir}" style="margin:12px 0 0 0;font-size:12px;color:#9eb9ad;">
              ${
                isAr
                  ? 'يفتح لك لوحتك الخاصة ببيانات المؤثر جاهزة للصق رابط Google Meet وإرسال بطاقة دعوة VIP بضغطة زر.'
                  : 'Opens your private VIP console pre-filled with the creator’s details so you can paste the Google Meet link and send in one click.'
              }
            </div>
          </td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:16px 26px;background-color:#03130e;border-top:1px solid #163b2d;direction:${dir};text-align:${align};font-family:${fontStack};">
            <p dir="${dir}" style="margin:0;font-size:12px;line-height:1.8;color:#8faea1;direction:${dir};text-align:${align};">
              ${
                isAr
                  ? 'بوابة المدرب محمود الكسار الرسمية لبرنامج دعم المؤثرين (DXN SMIP).'
                  : 'Coach Mahmud Alkassar’s Official DXN SMIP Portal.'
              }
            </p>
          </td>
        </tr>
      </table>
    </div>
  </body>
</html>`;
}

/**
 * Email #2: Automatic Instant Confirmation sent to the Influencer upon submitting the form.
 */
function buildCreatorAutoConfirmHtml(data: {
  fullName: string;
  meetDay: string;
  meetTime: string;
  lang: 'ar' | 'en';
}): string {
  const isAr = data.lang === 'ar';
  const dir = isAr ? 'rtl' : 'ltr';
  const align = isAr ? 'right' : 'left';
  const fontStack = getFontStack(isAr);

  return `<!doctype html>
<html dir="${dir}" lang="${data.lang}">
  <head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
  <body dir="${dir}" style="margin:0;padding:0;background-color:#03130e;font-family:${fontStack};direction:${dir};text-align:${align};">
    <div dir="${dir}" style="width:100%;background-color:#03130e;padding:28px 14px;box-sizing:border-box;direction:${dir};text-align:${align};">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" align="center" style="max-width:600px;width:100%;margin:0 auto;border-collapse:separate;background-color:#051d15;border:1px solid #3c3a23;border-radius:22px;overflow:hidden;direction:${dir};">
        <tr>
          <td style="height:4px;background:linear-gradient(90deg,#0e7c5b,#dfb963,#f4dc96,#dfb963,#0e7c5b);font-size:0;line-height:0;">&nbsp;</td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:30px 26px 24px 26px;background-color:#07261c;border-bottom:1px solid #174434;direction:${dir};text-align:${align};font-family:${fontStack};">
            <div dir="${dir}" style="display:inline-block;padding:5px 14px;border-radius:999px;background-color:#0d3a2b;border:1px solid #2b6852;color:#f4dc96;font-size:12px;font-weight:700;margin:0 0 14px 0;">
              ${isAr ? 'المدرب محمود الكسار • برنامج دعم المؤثرين DXN SMIP' : 'COACH MAHMUD ALKASSAR • DXN SMIP'}
            </div>
            <h1 dir="${dir}" style="margin:0 0 12px 0;font-size:24px;line-height:1.5;color:#f6f2e9;font-weight:700;direction:${dir};text-align:${align};">
              ${isAr ? `أهلاً بك ${escapeHtml(data.fullName)} — تم استلام طلبك بنجاح` : `Welcome, ${escapeHtml(data.fullName)} — Request Received`}
            </h1>
            <p dir="${dir}" style="margin:0;font-size:15px;line-height:1.9;color:#d7e5de;direction:${dir};text-align:${align};">
              ${
                isAr
                  ? 'شكراً لتواصلك ورغبتك في التعرف على برنامج دعم المؤثرين من DXN (SMIP). وصلتنا بياناتك بالكامل، وسنرسل لك قريباً بطاقة الدعوة الرسمية التي تحتوي على رابط لقاء Google Meet.'
                  : 'Thank you for your interest in the DXN Social Media Influencer Program (SMIP). We have received your details and will send your official Google Meet VIP invitation card shortly.'
              }
            </p>
          </td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:22px 26px 16px 26px;direction:${dir};text-align:${align};">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:separate;background-color:#0b3527;border:1px solid #dfb963;border-radius:16px;direction:${dir};">
              <tr>
                <td dir="${dir}" align="${align}" style="padding:16px 20px;direction:${dir};text-align:${align};font-family:${fontStack};">
                  <div dir="${dir}" style="font-size:12px;color:#28d49e;font-weight:700;margin:0 0 6px 0;">
                    ${isAr ? 'الموعد الذي اخترته مبدئياً' : 'Your Preferred Time Slot'}
                  </div>
                  <div dir="${dir}" style="font-size:18px;color:#f4dc96;font-weight:700;margin:0;">
                    ${escapeHtml(data.meetDay)} &nbsp;•&nbsp; ${escapeHtml(data.meetTime)}
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:6px 26px 24px 26px;direction:${dir};text-align:${align};font-family:${fontStack};">
            <div dir="${dir}" style="padding:18px 20px;background-color:#08271d;border:1px solid #184938;border-radius:16px;direction:${dir};text-align:${align};">
              <div dir="${dir}" style="font-size:13px;color:#dfb963;font-weight:700;margin:0 0 10px 0;">
                ${isAr ? 'ما هي الخطوات القادمة؟' : 'What Happens Next?'}
              </div>
              <p dir="${dir}" style="margin:0 0 8px 0;font-size:14px;line-height:1.8;color:#e3ece8;">
                ${isAr ? '1. سنرسل لك بطاقة دعوة Google Meet الرسمية مع الرابط والتوقيت المؤكّد.' : '1. You will receive your official Google Meet VIP card with the confirmed link & time.'}
              </p>
              <p dir="${dir}" style="margin:0 0 8px 0;font-size:14px;line-height:1.8;color:#e3ece8;">
                ${isAr ? '2. نشرح لك خلال اللقاء كل تفاصيل البرنامج، المتجر الشخصي، ومسارات الأرباح.' : '2. We walk through the full SMIP program, personal storefront, and earning streams.'}
              </p>
              <p dir="${dir}" style="margin:0;font-size:14px;line-height:1.8;color:#e3ece8;">
                ${isAr ? '3. بعد اللقاء يتم رفع طلبك إلى الإدارة العليا لمراجعة الحساب والقبول الرسمي.' : '3. After the session, your profile is submitted to senior management for official acceptance.'}
              </p>
            </div>
          </td>
        </tr>
        <tr>
          <td dir="${dir}" align="center" style="padding:0 26px 26px 26px;text-align:center;font-family:${fontStack};">
            <a href="${WHATSAPP_URL}" style="display:inline-block;padding:12px 24px;border-radius:999px;background-color:#0e7c5b;border:1px solid #28d49e;color:#f6f2e9;font-size:14px;font-weight:700;text-decoration:none;">
              ${isAr ? 'للاستفسار السريع عبر واتساب' : 'Quick Question on WhatsApp'}
            </a>
          </td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:16px 26px;background-color:#03130e;border-top:1px solid #163b2d;direction:${dir};text-align:${align};font-family:${fontStack};">
            <p dir="${dir}" style="margin:0;font-size:13px;line-height:1.8;color:#c8dbd2;font-weight:700;">
              ${isAr ? 'مع خالص التحية، المدرب محمود الكسار' : 'Warm regards, Coach Mahmud Alkassar'}
            </p>
            <p dir="${dir}" style="margin:4px 0 0 0;font-size:12px;color:#8faea1;">
              ${isAr ? 'ريادة الأعمال وتوجيه المؤثرين • mk@mkdxn1.com' : 'Entrepreneurship & Creator Mentorship • mk@mkdxn1.com'}
            </p>
          </td>
        </tr>
      </table>
    </div>
  </body>
</html>`;
}

/**
 * Email #3: Luxury VIP Google Meet Invitation Card sent by Coach Mahmud Alkassar via /invite!
 */
function buildVipMeetInviteHtml(data: {
  creatorName: string;
  meetUrl: string;
  meetDate: string;
  meetTime: string;
  timezone: string;
  personalNote: string;
  lang: 'ar' | 'en';
}): string {
  const isAr = data.lang === 'ar';
  const dir = isAr ? 'rtl' : 'ltr';
  const align = isAr ? 'right' : 'left';
  const fontStack = getFontStack(isAr);

  const safeMeetHref = /^https?:\/\//i.test(data.meetUrl)
    ? data.meetUrl
    : `https://${data.meetUrl}`;

  const noteBlockHtml = data.personalNote
    ? `
        <tr>
          <td dir="${dir}" align="${align}" style="padding:0 26px 16px 26px;direction:${dir};text-align:${align};font-family:${fontStack};">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:separate;background-color:#08271d;border-${isAr ? 'right' : 'left'}:3px solid #dfb963;border-radius:12px;direction:${dir};">
              <tr>
                <td dir="${dir}" align="${align}" style="padding:14px 18px;direction:${dir};text-align:${align};font-family:${fontStack};">
                  <div dir="${dir}" style="font-size:12px;color:#dfb963;font-weight:700;margin:0 0 6px 0;">
                    ${isAr ? 'رسالة شخصية من المدرب محمود الكسار' : 'Personal Note from Coach Mahmud Alkassar'}
                  </div>
                  <div dir="${dir}" style="font-size:15px;line-height:1.85;color:#f6f2e9;white-space:pre-line;margin:0;">
                    ${escapeHtml(data.personalNote)}
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>`
    : '';

  return `<!doctype html>
<html dir="${dir}" lang="${data.lang}">
  <head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
  <body dir="${dir}" style="margin:0;padding:0;background-color:#03130e;font-family:${fontStack};direction:${dir};text-align:${align};">
    <div dir="${dir}" style="width:100%;background-color:#03130e;padding:28px 14px;box-sizing:border-box;direction:${dir};text-align:${align};">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" align="center" style="max-width:600px;width:100%;margin:0 auto;border-collapse:separate;background-color:#051d15;border:1px solid #594b25;border-radius:22px;overflow:hidden;direction:${dir};">
        <!-- Metallic Gold Crown Bar -->
        <tr>
          <td style="height:5px;background:linear-gradient(90deg,#0e7c5b,#dfb963,#f7e5ae,#dfb963,#0e7c5b);font-size:0;line-height:0;">&nbsp;</td>
        </tr>

        <!-- VIP Header -->
        <tr>
          <td dir="${dir}" align="${align}" style="padding:30px 26px 24px 26px;background-color:#07261c;border-bottom:1px solid #1b4d3b;direction:${dir};text-align:${align};font-family:${fontStack};">
            <div dir="${dir}" style="display:inline-block;padding:6px 16px;border-radius:999px;background-color:#103d2e;border:1px solid #dfb963;color:#f4dc96;font-size:12px;font-weight:700;margin:0 0 16px 0;">
              ${isAr ? '✦ دعوة لقاء خاص — Google Meet' : '✦ PRIVATE VIP INVITATION — GOOGLE MEET'}
            </div>
            <h1 dir="${dir}" style="margin:0 0 12px 0;font-size:25px;line-height:1.5;color:#f6f2e9;font-weight:700;direction:${dir};text-align:${align};">
              ${isAr ? `أهلاً بك ${escapeHtml(data.creatorName)}` : `Welcome, ${escapeHtml(data.creatorName)}`}
            </h1>
            <p dir="${dir}" style="margin:0;font-size:15px;line-height:1.9;color:#d7e5de;direction:${dir};text-align:${align};">
              ${
                isAr
                  ? 'يسعدني تأكيد موعد لقائنا التعريفي الخاص عبر Google Meet لشرح كامل تفاصيل برنامج دعم المؤثرين من DXN (SMIP) والإجابة عن كافة استفساراتك بكل شفافية.'
                  : 'I am pleased to confirm our private 1-on-1 Google Meet briefing to walk through every detail of the DXN Social Media Influencer Program (SMIP) and answer all your questions.'
              }
            </p>
          </td>
        </tr>

        <!-- Confirmed Date, Time & Meet Button Card -->
        <tr>
          <td dir="${dir}" align="${align}" style="padding:24px 26px 18px 26px;direction:${dir};text-align:${align};">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:separate;background-color:#0b3527;border:1px solid #dfb963;border-radius:18px;direction:${dir};">
              <tr>
                <td dir="${dir}" align="${align}" style="padding:22px 22px 20px 22px;direction:${dir};text-align:${align};font-family:${fontStack};">
                  <div dir="${dir}" style="font-size:12px;color:#28d49e;font-weight:700;margin:0 0 8px 0;">
                    ${isAr ? 'تفاصيل الموعد المؤكّد' : 'Confirmed Session Details'}
                  </div>
                  <div dir="${dir}" style="font-size:20px;line-height:1.6;color:#f4dc96;font-weight:700;margin:0 0 6px 0;">
                    ${escapeHtml(data.meetDate)} &nbsp;•&nbsp; ${escapeHtml(data.meetTime)}
                  </div>
                  ${
                    data.timezone
                      ? `<div dir="${dir}" style="font-size:13px;color:#c8dbd2;margin:0 0 18px 0;">${escapeHtml(data.timezone)}</div>`
                      : '<div style="height:14px;"></div>'
                  }
                  <div align="center" style="text-align:center;margin:8px 0 14px 0;">
                    <a href="${escapeHtml(safeMeetHref)}" style="display:inline-block;padding:15px 34px;border-radius:999px;background-color:#dfb963;color:#03130e;font-size:16px;font-weight:700;text-decoration:none;line-height:1.4;">
                      ${isAr ? 'الدخول إلى لقاء Google Meet الآن' : 'Join Google Meet Session Now'}
                    </a>
                  </div>
                  <div dir="${dir}" style="font-size:12px;color:#a4bcb2;text-align:center;line-height:1.7;">
                    ${isAr ? 'رابط اللقاء المباشر:' : 'Direct Meeting Link:'}<br />
                    <a href="${escapeHtml(safeMeetHref)}" dir="ltr" style="display:inline-block;direction:ltr;unicode-bidi:embed;color:#28d49e;text-decoration:none;font-weight:600;word-break:break-all;margin-top:4px;">
                      ${escapeHtml(safeMeetHref)}
                    </a>
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        ${noteBlockHtml}

        <!-- Meeting Agenda Card -->
        <tr>
          <td dir="${dir}" align="${align}" style="padding:0 26px 22px 26px;direction:${dir};text-align:${align};font-family:${fontStack};">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:separate;background-color:#08271d;border:1px solid #184938;border-radius:16px;direction:${dir};">
              <tr>
                <td dir="${dir}" align="${align}" style="padding:18px 20px;direction:${dir};text-align:${align};font-family:${fontStack};">
                  <div dir="${dir}" style="font-size:13px;color:#dfb963;font-weight:700;margin:0 0 10px 0;">
                    ${isAr ? 'محاور لقائنا التعريفي:' : 'What We Will Cover Together:'}
                  </div>
                  <p dir="${dir}" style="margin:0 0 8px 0;font-size:14px;line-height:1.85;color:#e3ece8;">
                    ${isAr ? '• شرح تفصيلي لمنظومة برنامج دعم المؤثرين (SMIP) ومتجرك الشخصي الجاهز.' : '• Complete walkthrough of the DXN SMIP framework & your turnkey storefront.'}
                  </p>
                  <p dir="${dir}" style="margin:0 0 8px 0;font-size:14px;line-height:1.85;color:#e3ece8;">
                    ${isAr ? '• توضيح مسارات الأرباح بالتجزئة ونسبة أرباح تصل إلى 71% عند السفير الملكي (Crown Ambassador) بكل شفافية.' : '• Transparent breakdown of retail margins & total profits up to 71% at Crown Ambassador.'}
                  </p>
                  <p dir="${dir}" style="margin:0;font-size:14px;line-height:1.85;color:#e3ece8;">
                    ${isAr ? '• آلية رفع حسابك للإدارة العليا لمراجعته والقبول الرسمي في البرنامج.' : '• Next step to submit your profile to senior management for official acceptance.'}
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Signature & Reschedule Footer -->
        <tr>
          <td dir="${dir}" align="${align}" style="padding:20px 26px;background-color:#03130e;border-top:1px solid #163b2d;direction:${dir};text-align:${align};font-family:${fontStack};">
            <p dir="${dir}" style="margin:0 0 6px 0;font-size:15px;color:#f4dc96;font-weight:700;">
              ${isAr ? 'بانتظار لقائك بكل ترحيب — المدرب محمود الكسار' : 'Looking forward to meeting you — Coach Mahmud Alkassar'}
            </p>
            <p dir="${dir}" style="margin:0 0 14px 0;font-size:13px;line-height:1.8;color:#a4bcb2;">
              ${
                isAr
                  ? 'ريادة الأعمال وتوجيه المؤثرين • برنامج دعم المؤثرين من DXN (SMIP)'
                  : 'Entrepreneurship & Creator Mentorship • DXN Social Media Influencer Program (SMIP)'
              }
            </p>
            <a href="${WHATSAPP_URL}" style="display:inline-block;padding:9px 18px;border-radius:999px;background-color:#0a3024;border:1px solid #28d49e;color:#f6f2e9;font-size:12px;font-weight:700;text-decoration:none;">
              ${isAr ? 'للتنسيق أو تعديل الموعد عبر واتساب' : 'Need to Reschedule? Message on WhatsApp'}
            </a>
          </td>
        </tr>
      </table>
    </div>
  </body>
</html>`;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // 1. Public Creator Contact & Auto-Confirmation Endpoint
    if (url.pathname === '/api/contact') {
      if (request.method === 'OPTIONS') return new Response(null, { status: 204 });
      if (request.method !== 'POST') return jsonResponse({ ok: false, code: 'METHOD_NOT_ALLOWED' }, 405);

      let payload: ContactPayload;
      try {
        payload = (await request.json()) as ContactPayload;
      } catch {
        return jsonResponse({ ok: false, code: 'INVALID_JSON' }, 400);
      }

      if (payload.website_hp && payload.website_hp.trim().length > 0) {
        return jsonResponse({ ok: true });
      }

      const fullName = (payload.fullName || '').trim();
      const applicantEmail = (payload.applicantEmail || '').trim();
      const country = (payload.country || '').trim();
      const accountUrl = (payload.accountUrl || '').trim();
      const niche = (payload.niche || '').trim();
      const followers = (payload.followers || '').trim();
      const meetDay = (payload.meetDay || '').trim();
      const meetTime = (payload.meetTime || '').trim();
      const lang: 'ar' | 'en' = payload.lang === 'en' ? 'en' : 'ar';

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!fullName || !accountUrl || !emailRegex.test(applicantEmail)) {
        return jsonResponse({ ok: false, code: 'VALIDATION_ERROR' }, 400);
      }

      const recipientEmail = env.RECIPIENT_EMAIL?.trim() || 'mk@mkdxn1.com';
      const resendApiKey = env.RESEND_API_KEY?.trim();
      const web3formsKey = env.WEB3FORMS_ACCESS_KEY?.trim();
      const fromAddress =
        env.RESEND_FROM_EMAIL?.trim() || 'Coach Mahmud Alkassar | DXN SMIP <mk@mkdxn1.com>';

      const subject =
        lang === 'ar'
          ? `طلب لقاء Google Meet جديد (SMIP) — ${fullName}`
          : `New Google Meet Briefing Request (SMIP) — ${fullName}`;

      const plainText =
        payload.formattedMessage ||
        [
          `Name: ${fullName}`,
          `Email: ${applicantEmail}`,
          `Country: ${country}`,
          `Account: ${accountUrl}`,
          `Niche: ${niche}`,
          `Followers: ${followers}`,
          `Preferred Google Meet: ${meetDay} — ${meetTime}`,
        ].join('\n');

      const adminHtml = buildAdminNotificationHtml({
        fullName,
        applicantEmail,
        country,
        accountUrl,
        niche,
        followers,
        meetDay,
        meetTime,
        lang,
        siteOrigin: url.origin,
      });

      if (resendApiKey) {
        const adminRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromAddress,
            to: [recipientEmail],
            reply_to: applicantEmail,
            subject,
            html: adminHtml,
            text: plainText,
          }),
        });

        if (!adminRes.ok) {
          const errText = await adminRes.text();
          console.error(
            JSON.stringify({ event: 'resend_admin_error', status: adminRes.status, detail: errText }),
          );
          return jsonResponse({ ok: false, code: 'DELIVERY_FAILED' }, 502);
        }

        // Send automatic luxury confirmation card to the creator if their email differs from owner email
        if (applicantEmail.toLowerCase() !== recipientEmail.toLowerCase()) {
          const confirmSubject =
            lang === 'ar'
              ? 'تم استلام طلب لقائك التعريفي — المدرب محمود الكسار | DXN SMIP'
              : 'Your Google Meet Request Was Received — Coach Mahmud Alkassar | DXN SMIP';
          const confirmHtml = buildCreatorAutoConfirmHtml({
            fullName,
            meetDay,
            meetTime,
            lang,
          });
          const confirmText =
            lang === 'ar'
              ? `أهلاً بك ${fullName}، تم استلام طلبك بنجاح لبرنامج دعم المؤثرين من DXN (SMIP) بموعد مبدئي (${meetDay} — ${meetTime}). سنرسل لك بطاقة دعوة Google Meet الرسمية قريباً. — المدرب محمود الكسار`
              : `Welcome ${fullName}, we received your DXN SMIP briefing request (${meetDay} — ${meetTime}) and will send your official Google Meet VIP invitation shortly. — Coach Mahmud Alkassar`;

          const confirmRes = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${resendApiKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              from: fromAddress,
              to: [applicantEmail],
              reply_to: recipientEmail,
              subject: confirmSubject,
              html: confirmHtml,
              text: confirmText,
            }),
          });
          if (!confirmRes.ok) {
            console.warn(
              JSON.stringify({
                event: 'resend_autoconfirm_warn',
                status: confirmRes.status,
                detail: await confirmRes.text(),
              }),
            );
          }
        }

        return jsonResponse({ ok: true, provider: 'resend' });
      }

      if (web3formsKey) {
        const w3fRes = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3formsKey,
            subject,
            from_name: `${fullName} (DXN SMIP)`,
            replyto: applicantEmail,
            email: applicantEmail,
            name: fullName,
            message: plainText,
          }),
        });
        if (!w3fRes.ok) return jsonResponse({ ok: false, code: 'DELIVERY_FAILED' }, 502);
        return jsonResponse({ ok: true, provider: 'web3forms' });
      }

      return jsonResponse({ ok: false, code: 'NOT_CONFIGURED' }, 503);
    }

    // 2. Private Passcode-Protected VIP Google Meet Invitation Endpoint
    if (url.pathname === '/api/send-invite') {
      if (request.method === 'OPTIONS') return new Response(null, { status: 204 });
      if (request.method !== 'POST') return jsonResponse({ ok: false, code: 'METHOD_NOT_ALLOWED' }, 405);

      const expectedPasscode = env.ADMIN_INVITE_PASSCODE?.trim();
      const resendApiKey = env.RESEND_API_KEY?.trim();
      if (!expectedPasscode || !resendApiKey) {
        return jsonResponse({ ok: false, code: 'NOT_CONFIGURED' }, 503);
      }

      let payload: InvitePayload;
      try {
        payload = (await request.json()) as InvitePayload;
      } catch {
        return jsonResponse({ ok: false, code: 'INVALID_JSON' }, 400);
      }

      const providedPasscode = (payload.passcode || '').trim();
      if (!timingSafeEqual(providedPasscode, expectedPasscode)) {
        return jsonResponse({ ok: false, code: 'UNAUTHORIZED' }, 401);
      }

      const creatorName = (payload.creatorName || '').trim();
      const creatorEmail = (payload.creatorEmail || '').trim();
      const meetUrl = (payload.meetUrl || '').trim();
      const meetDate = (payload.meetDate || '').trim();
      const meetTime = (payload.meetTime || '').trim();
      const timezone = (payload.timezone || '').trim();
      const personalNote = (payload.personalNote || '').trim();
      const lang: 'ar' | 'en' = payload.lang === 'en' ? 'en' : 'ar';

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!creatorName || !emailRegex.test(creatorEmail) || !meetUrl || !meetDate || !meetTime) {
        return jsonResponse({ ok: false, code: 'VALIDATION_ERROR' }, 400);
      }

      const recipientEmail = env.RECIPIENT_EMAIL?.trim() || 'mk@mkdxn1.com';
      const fromAddress =
        env.RESEND_FROM_EMAIL?.trim() || 'Coach Mahmud Alkassar | DXN SMIP <mk@mkdxn1.com>';

      const subject =
        lang === 'ar'
          ? `دعوة لقاء خاص عبر Google Meet — المدرب محمود الكسار | DXN SMIP`
          : `Private Google Meet VIP Invitation — Coach Mahmud Alkassar | DXN SMIP`;

      const html = buildVipMeetInviteHtml({
        creatorName,
        meetUrl,
        meetDate,
        meetTime,
        timezone,
        personalNote,
        lang,
      });

      const plainText =
        lang === 'ar'
          ? [
              `أهلاً بك ${creatorName}،`,
              `يسعدني تأكيد موعد لقائنا التعريفي الخاص عبر Google Meet لبرنامج دعم المؤثرين من DXN (SMIP):`,
              `• الموعد: ${meetDate} — ${meetTime}${timezone ? ` (${timezone})` : ''}`,
              `• رابط Google Meet: ${meetUrl}`,
              ...(personalNote ? ['', personalNote] : []),
              '',
              'بانتظار لقائك بكل ترحيب،',
              'المدرب محمود الكسار',
            ].join('\n')
          : [
              `Welcome ${creatorName},`,
              `Your private Google Meet briefing for the DXN Social Media Influencer Program (SMIP) is confirmed:`,
              `• Schedule: ${meetDate} — ${meetTime}${timezone ? ` (${timezone})` : ''}`,
              `• Google Meet Link: ${meetUrl}`,
              ...(personalNote ? ['', personalNote] : []),
              '',
              'Looking forward to meeting you,',
              'Coach Mahmud Alkassar',
            ].join('\n');

      const bodyObj: Record<string, unknown> = {
        from: fromAddress,
        to: [creatorEmail],
        reply_to: recipientEmail,
        subject,
        html,
        text: plainText,
      };
      // Send a discreet BCC copy to Mahmud when sending to an external creator email
      if (creatorEmail.toLowerCase() !== recipientEmail.toLowerCase()) {
        bodyObj.bcc = [recipientEmail];
      }

      const sendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bodyObj),
      });

      if (!sendRes.ok) {
        const errText = await sendRes.text();
        console.error(
          JSON.stringify({ event: 'resend_invite_error', status: sendRes.status, detail: errText }),
        );
        return jsonResponse({ ok: false, code: 'DELIVERY_FAILED' }, 502);
      }

      const resData = (await sendRes.json()) as { id?: string };
      console.log(JSON.stringify({ event: 'vip_invite_sent', id: resData.id }));
      return jsonResponse({ ok: true, id: resData.id });
    }

    const assetRes = await env.ASSETS.fetch(request);
    // Prevent browsers from serving stale cached index.html after fresh deployments
    // and inject tailored VIP social preview metadata when crawlers inspect /vip
    const contentType = assetRes.headers.get('content-type') || '';
    if (contentType.includes('text/html')) {
      const headers = new Headers(assetRes.headers);
      headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');

      const cleanPath = url.pathname.replace(/\/+$/, '') || '/';
      if (cleanPath === '/vip') {
        const vipTitle = 'دعوة خاصة للمؤثرين | شاهد الشرح واحجز لقاء Google Meet — المدرب محمود الكسار';
        const vipDesc =
          'حوّل تأثيرك لمشروع عالمي مع DXN (SMIP) — أرباح حتى 71% وفق الخطة المالية، متجر مجاني بدون شحن أو مخزون. شاهد الشرح الكامل واحجز لقاءك الخاص الآن.';
        let html = await assetRes.text();
        html = html
          .replace(/<title>[\s\S]*?<\/title>/i, `<title>${vipTitle}</title>`)
          .replace(
            /<link rel="canonical" href="[^"]*"\s*\/>/i,
            '<link rel="canonical" href="https://smip.mkdxn1.com/vip" />',
          )
          .replace(
            /<meta property="og:url" content="[^"]*"\s*\/>/i,
            '<meta property="og:url" content="https://smip.mkdxn1.com/vip" />',
          )
          .replace(
            /<meta property="og:title" content="[^"]*"\s*\/>/i,
            `<meta property="og:title" content="${vipTitle}" />`,
          )
          .replace(
            /<meta[\s\S]*?property="og:description"[\s\S]*?\/>/i,
            `<meta property="og:description" content="${vipDesc}" />`,
          )
          .replace(
            /<meta name="twitter:title" content="[^"]*"\s*\/>/i,
            `<meta name="twitter:title" content="${vipTitle}" />`,
          )
          .replace(
            /<meta[\s\S]*?name="twitter:description"[\s\S]*?\/>/i,
            `<meta name="twitter:description" content="${vipDesc}" />`,
          );
        headers.delete('content-length');
        return new Response(html, {
          status: assetRes.status,
          statusText: assetRes.statusText,
          headers,
        });
      }

      return new Response(assetRes.body, {
        status: assetRes.status,
        statusText: assetRes.statusText,
        headers,
      });
    }
    return assetRes;
  },
};
