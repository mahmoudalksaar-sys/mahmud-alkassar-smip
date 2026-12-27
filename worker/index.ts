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
  const rows: [string, string][] = isAr
    ? [
        ['الاسم الكامل', data.fullName],
        ['البريد الإلكتروني للمؤثر', data.applicantEmail],
        ['الدولة', data.country],
        ['رابط الحساب الرئيسي', data.accountUrl],
        ['مجال المحتوى', data.niche],
        ['عدد المتابعين التقريبي', data.followers],
        ['موعد Google Meet المفضّل', `${data.meetDay} — ${data.meetTime}`],
      ]
    : [
        ['Full Name', data.fullName],
        ['Creator Email', data.applicantEmail],
        ['Country', data.country],
        ['Main Account URL', data.accountUrl],
        ['Content Niche', data.niche],
        ['Approximate Followers', data.followers],
        ['Preferred Google Meet Slot', `${data.meetDay} — ${data.meetTime}`],
      ];

  const rowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:12px 14px;border-bottom:1px solid #163d2f;color:#dfb963;font-weight:700;font-size:13px;width:38%;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:12px 14px;border-bottom:1px solid #163d2f;color:#f6f2e9;font-size:14px;word-break:break-word;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join('');

  return `<!doctype html>
<html dir="${dir}" lang="${data.lang}">
  <body style="margin:0;padding:24px;background:#03130e;font-family:Arial,Helvetica,sans-serif;color:#f6f2e9;">
    <div style="max-width:600px;margin:0 auto;background:#062018;border:1px solid rgba(223,185,99,0.35);border-radius:18px;overflow:hidden;">
      <div style="padding:22px 24px;background:linear-gradient(135deg,#093326,#03130e);border-bottom:1px solid rgba(223,185,99,0.25);text-align:${align};">
        <div style="color:#28d49e;font-size:12px;font-weight:700;margin-bottom:6px;">DXN SMIP • MAHMUD ALKASSAR</div>
        <h1 style="margin:0;font-size:20px;color:#f4dc96;">
          ${isAr ? 'طلب حجز لقاء تعريفي جديد عبر Google Meet' : 'New Google Meet Briefing Request (DXN SMIP)'}
        </h1>
      </div>
      <div style="padding:20px 24px;text-align:${align};">
        <table style="width:100%;border-collapse:collapse;">
          ${rowsHtml}
        </table>
        <p style="margin:20px 0 0;font-size:12px;color:#a4bcb2;line-height:1.7;">
          ${
            isAr
              ? 'يمكنك الرد مباشرة (Reply) على هذا البريد للتواصل مع المؤثر وإرسال رابط Google Meet.'
              : 'You can click Reply directly on this email to contact the creator and send the Google Meet link.'
          }
        </p>
      </div>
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
