interface AssetFetcher {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: AssetFetcher;
  RECIPIENT_EMAIL?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  WEB3FORMS_ACCESS_KEY?: string;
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
  website_hp?: string; // Silent anti-spam honeypot
}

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

function buildLuxuryHtmlEmail(data: {
  fullName: string;
  applicantEmail: string;
  country: string;
  accountUrl: string;
  niche: string;
  followers: string;
  meetDay: string;
  meetTime: string;
  lang: 'ar' | 'en';
}): string {
  const isAr = data.lang === 'ar';
  const dir = isAr ? 'rtl' : 'ltr';
  const align = isAr ? 'right' : 'left';
  const fontStack = isAr
    ? "'Segoe UI', Tahoma, 'Helvetica Neue', Arial, sans-serif"
    : "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif";

  const safeAccountHref = /^https?:\/\//i.test(data.accountUrl)
    ? data.accountUrl
    : `https://${data.accountUrl}`;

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

  const replySubject = encodeURIComponent(
    isAr
      ? `تأكيد موعد لقاء Google Meet — برنامج المؤثرين DXN (SMIP)`
      : `Google Meet Briefing Confirmation — DXN SMIP`,
  );
  const replyBody = encodeURIComponent(
    isAr
      ? `السلام عليكم ${data.fullName}،\n\nشكراً لتواصلك وطلبك حجز لقاء تعريفي لبرنامج دعم المؤثرين من DXN (SMIP).\nيسعدني تأكيد موعدنا عبر Google Meet (${data.meetDay} — ${data.meetTime}).\n\nرابط اللقاء:\n\nتحياتي،\nمحمود الكسار`
      : `Hello ${data.fullName},\n\nThank you for requesting a Google Meet briefing for the DXN Social Media Influencer Program (SMIP).\nI am pleased to confirm our session (${data.meetDay} — ${data.meetTime}).\n\nGoogle Meet Link:\n\nBest regards,\nMahmud Alkassar`,
  );

  return `<!doctype html>
<html dir="${dir}" lang="${data.lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  </head>
  <body dir="${dir}" style="margin:0;padding:0;background-color:#03130e;font-family:${fontStack};direction:${dir};text-align:${align};">
    <div dir="${dir}" style="width:100%;background-color:#03130e;padding:28px 14px;box-sizing:border-box;direction:${dir};text-align:${align};">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" align="center" style="max-width:600px;width:100%;margin:0 auto;border-collapse:separate;background-color:#051d15;border:1px solid #3c3a23;border-radius:22px;overflow:hidden;direction:${dir};">
        <!-- Luxury Top Gold Hairline -->
        <tr>
          <td style="height:4px;background:linear-gradient(90deg,#0e7c5b,#dfb963,#f4dc96,#dfb963,#0e7c5b);font-size:0;line-height:0;">&nbsp;</td>
        </tr>

        <!-- Header -->
        <tr>
          <td dir="${dir}" align="${align}" style="padding:28px 26px 22px 26px;background-color:#07261c;border-bottom:1px solid #174434;direction:${dir};text-align:${align};font-family:${fontStack};">
            <div dir="${dir}" style="display:inline-block;padding:5px 14px;border-radius:999px;background-color:#0d3a2b;border:1px solid #2b6852;color:#f4dc96;font-size:12px;font-weight:700;margin:0 0 14px 0;">
              ${isAr ? 'محمود الكسار • برنامج دعم المؤثرين DXN SMIP' : 'MAHMUD ALKASSAR • DXN SMIP'}
            </div>
            <h1 dir="${dir}" style="margin:0 0 10px 0;font-size:23px;line-height:1.5;color:#f6f2e9;font-weight:700;direction:${dir};text-align:${align};">
              ${isAr ? 'طلب حجز لقاء تعريفي جديد عبر Google Meet' : 'New Google Meet Briefing Request'}
            </h1>
            <p dir="${dir}" style="margin:0;font-size:14px;line-height:1.8;color:#b8cfc5;direction:${dir};text-align:${align};">
              ${
                isAr
                  ? 'وصلتك بيانات مؤثر جديد يرغب بحجز لقاء تعريفي كامل للبرنامج، تمهيداً لمراجعة الحساب ورفعه للإدارة العليا.'
                  : 'A new content creator has submitted their details to schedule a full SMIP briefing ahead of senior management account review.'
              }
            </p>
          </td>
        </tr>

        <!-- Highlighted Google Meet Slot Banner -->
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

        <!-- Spacious Single-Column Dossier Cards -->
        <tr>
          <td dir="${dir}" align="${align}" style="padding:12px 26px 14px 26px;direction:${dir};text-align:${align};">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:collapse;direction:${dir};">
              ${fieldCardsHtml}
            </table>
          </td>
        </tr>

        <!-- One-Tap Brushed Gold Reply CTA -->
        <tr>
          <td dir="${dir}" align="center" style="padding:8px 26px 26px 26px;text-align:center;font-family:${fontStack};">
            <a href="mailto:${escapeHtml(data.applicantEmail)}?subject=${replySubject}&body=${replyBody}" style="display:inline-block;padding:14px 28px;border-radius:999px;background-color:#dfb963;color:#03130e;font-size:15px;font-weight:700;text-decoration:none;line-height:1.4;">
              ${isAr ? 'الرد على المؤثر وإرسال رابط Google Meet' : 'Reply & Send Google Meet Link'}
            </a>
          </td>
        </tr>

        <!-- Clean Footer -->
        <tr>
          <td dir="${dir}" align="${align}" style="padding:16px 26px;background-color:#03130e;border-top:1px solid #163b2d;direction:${dir};text-align:${align};font-family:${fontStack};">
            <p dir="${dir}" style="margin:0;font-size:12px;line-height:1.8;color:#8faea1;direction:${dir};text-align:${align};">
              ${
                isAr
                  ? 'أُرسلت هذه الرسالة تلقائياً من بوابة محمود الكسار الرسمية لبرنامج دعم المؤثرين (DXN SMIP). يمكنك الضغط مباشرة على «رد» للتواصل مع المؤثر.'
                  : 'Sent automatically from Mahmud Alkassar’s official DXN SMIP portal. Click Reply directly to reach the creator.'
              }
            </p>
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

    // Handle direct email submission API
    if (url.pathname === '/api/contact') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204 });
      }

      if (request.method !== 'POST') {
        return jsonResponse({ ok: false, code: 'METHOD_NOT_ALLOWED' }, 405);
      }

      let payload: ContactPayload;
      try {
        payload = (await request.json()) as ContactPayload;
      } catch {
        return jsonResponse({ ok: false, code: 'INVALID_JSON' }, 400);
      }

      // Silently accept honeypot bot submissions without sending mail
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

      const recipientEmail = env.RECIPIENT_EMAIL || 'mk@mkdxn1.com';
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

      const html = buildLuxuryHtmlEmail({
        fullName,
        applicantEmail,
        country,
        accountUrl,
        niche,
        followers,
        meetDay,
        meetTime,
        lang,
      });

      const resendApiKey = env.RESEND_API_KEY?.trim();
      const web3formsKey = env.WEB3FORMS_ACCESS_KEY?.trim();

      // Provider 1: Resend API (recommended — supports custom verified domain & instant Reply-To)
      if (resendApiKey) {
        const fromAddress =
          env.RESEND_FROM_EMAIL?.trim() || 'Mahmud Alkassar SMIP <onboarding@resend.dev>';

        const resendRes = await fetch('https://api.resend.com/emails', {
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
            html,
            text: plainText,
          }),
        });

        if (!resendRes.ok) {
          const errText = await resendRes.text();
          console.error(
            JSON.stringify({ event: 'resend_error', status: resendRes.status, detail: errText }),
          );
          return jsonResponse({ ok: false, code: 'DELIVERY_FAILED' }, 502);
        }

        const resendData = (await resendRes.json()) as { id?: string };
        console.log(
          JSON.stringify({ event: 'contact_sent', provider: 'resend', id: resendData.id }),
        );
        return jsonResponse({ ok: true, provider: 'resend' });
      }

      // Provider 2: Web3Forms API (10-second free key setup — sends directly to mk@mkdxn1.com)
      if (web3formsKey) {
        const w3fRes = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3formsKey,
            subject,
            from_name: `${fullName} (DXN SMIP)`,
            replyto: applicantEmail,
            email: applicantEmail,
            name: fullName,
            country,
            account_url: accountUrl,
            niche,
            followers,
            preferred_google_meet: `${meetDay} — ${meetTime}`,
            message: plainText,
          }),
        });

        if (!w3fRes.ok) {
          const errText = await w3fRes.text();
          console.error(
            JSON.stringify({ event: 'web3forms_error', status: w3fRes.status, detail: errText }),
          );
          return jsonResponse({ ok: false, code: 'DELIVERY_FAILED' }, 502);
        }

        console.log(JSON.stringify({ event: 'contact_sent', provider: 'web3forms' }));
        return jsonResponse({ ok: true, provider: 'web3forms' });
      }

      // Neither secret key has been configured on Cloudflare yet
      console.warn(JSON.stringify({ event: 'email_provider_not_configured' }));
      return jsonResponse({ ok: false, code: 'NOT_CONFIGURED' }, 503);
    }

    // Serve static SPA assets for all other routes
    return env.ASSETS.fetch(request);
  },
};
