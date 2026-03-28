import { createClientFromRequest } from 'npm:@base44/sdk@0.8.23';

const ROOM_MAP = {
  'shared': 'مساحة العمل المشتركة',
  'meeting': 'قاعة الاجتماعات',
  'training': 'قاعة التدريب',
  'office': 'المكتب الإداري',
  'garden': 'حديقة مشكاة الخارجية',
};

const PAYMENT_MAP = {
  'vodafone': 'فودافون كاش',
  'instapay': 'InstaPay',
  'fawry': 'Fawry',
  'credit': 'بطاقة ائتمانية',
  'cash': 'كاش في مشكاة هب',
};

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json();
    const { event, data } = body;

    if (event.type !== 'create') {
      return Response.json({ status: 'ignored' });
    }

    const booking = data;

    if (!booking.email) {
      return Response.json({ status: 'skipped', message: 'No email provided' });
    }

    const roomName = ROOM_MAP[booking.room] || booking.room;
    const paymentName = PAYMENT_MAP[booking.payment] || booking.payment;
    const discountNote = booking.isStudent
      ? `<tr>
          <td style="padding: 10px 16px; color: #27ae60; font-size: 14px; border-bottom: 1px solid #f0f0f0;">🎓 خصم الطلاب (40%)</td>
          <td style="padding: 10px 16px; color: #27ae60; font-size: 14px; font-weight: bold; text-align: left; border-bottom: 1px solid #f0f0f0;">مطبّق</td>
        </tr>`
      : '';

    const subject = `✅ تأكيد حجزك في مشكاة هب — ${roomName}`;

    const htmlBody = `
<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
</head>
<body style="margin:0; padding:0; background-color:#f4f6f9; font-family: Arial, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f9; padding: 40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:16px; overflow:hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); max-width:600px; width:100%;">

          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #0B132B 0%, #1a2a5e 100%); padding: 40px 30px; text-align:center;">
              <img src="https://media.base44.com/images/public/user_69752e88915695937cdeaf39/39cb161bc_WhatsAppImage2026-03-26at15919AM1.jpeg"
                   alt="مشكاة هب"
                   width="80" height="80"
                   style="border-radius:50%; border: 3px solid #FF7A00; object-fit:cover; margin-bottom:16px;" />
              <h1 style="color:#ffffff; margin:0; font-size:26px; font-weight:bold; letter-spacing:1px;">مشكاة هب</h1>
              <p style="color:#2EC4B6; margin:6px 0 0; font-size:14px;">Mishkat Hub — Nasr City</p>
            </td>
          </tr>

          <!-- Success Banner -->
          <tr>
            <td style="background-color:#FF7A00; padding: 16px 30px; text-align:center;">
              <p style="margin:0; color:#ffffff; font-size:18px; font-weight:bold;">🎉 تم استلام طلب حجزك بنجاح!</p>
            </td>
          </tr>

          <!-- Greeting -->
          <tr>
            <td style="padding: 30px 30px 10px; text-align:right;">
              <p style="margin:0; font-size:16px; color:#333333;">مرحباً <strong style="color:#0B132B;">${booking.name}</strong>،</p>
              <p style="margin:10px 0 0; font-size:14px; color:#666666; line-height:1.7;">
                يسعدنا إخبارك بأن طلب حجزك في <strong>مشكاة هب</strong> قد تم استلامه بنجاح.
                سنقوم بمراجعته وإرسال تأكيد نهائي عبر الواتساب في أقرب وقت ممكن.
              </p>
            </td>
          </tr>

          <!-- Booking Details -->
          <tr>
            <td style="padding: 20px 30px;">
              <table width="100%" cellpadding="0" cellspacing="0" style="border-radius:12px; overflow:hidden; border: 1px solid #e8e8e8;">
                <tr>
                  <td colspan="2" style="background-color:#0B132B; padding: 12px 16px;">
                    <p style="margin:0; color:#2EC4B6; font-size:13px; font-weight:bold; text-transform:uppercase; letter-spacing:1px;">📋 تفاصيل الحجز</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; color:#555; font-size:14px; border-bottom: 1px solid #f0f0f0; width:50%;">📍 القاعة</td>
                  <td style="padding: 12px 16px; color:#0B132B; font-size:14px; font-weight:bold; text-align:left; border-bottom: 1px solid #f0f0f0;">${roomName}</td>
                </tr>
                <tr style="background:#fafafa;">
                  <td style="padding: 12px 16px; color:#555; font-size:14px; border-bottom: 1px solid #f0f0f0;">📅 التاريخ</td>
                  <td style="padding: 12px 16px; color:#0B132B; font-size:14px; font-weight:bold; text-align:left; border-bottom: 1px solid #f0f0f0;">${booking.date}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; color:#555; font-size:14px; border-bottom: 1px solid #f0f0f0;">🕐 الوقت</td>
                  <td style="padding: 12px 16px; color:#0B132B; font-size:14px; font-weight:bold; text-align:left; border-bottom: 1px solid #f0f0f0;">${booking.time}</td>
                </tr>
                <tr style="background:#fafafa;">
                  <td style="padding: 12px 16px; color:#555; font-size:14px; border-bottom: 1px solid #f0f0f0;">⏱ عدد الساعات</td>
                  <td style="padding: 12px 16px; color:#0B132B; font-size:14px; font-weight:bold; text-align:left; border-bottom: 1px solid #f0f0f0;">${booking.hours} ساعة</td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; color:#555; font-size:14px; border-bottom: 1px solid #f0f0f0;">👥 عدد الأشخاص</td>
                  <td style="padding: 12px 16px; color:#0B132B; font-size:14px; font-weight:bold; text-align:left; border-bottom: 1px solid #f0f0f0;">${booking.people} أشخاص</td>
                </tr>
                <tr style="background:#fafafa;">
                  <td style="padding: 12px 16px; color:#555; font-size:14px; border-bottom: 1px solid #f0f0f0;">💳 طريقة الدفع</td>
                  <td style="padding: 12px 16px; color:#0B132B; font-size:14px; font-weight:bold; text-align:left; border-bottom: 1px solid #f0f0f0;">${paymentName}</td>
                </tr>
                ${discountNote}
                <tr>
                  <td style="padding: 14px 16px; color:#555; font-size:15px; font-weight:bold;">💰 الإجمالي</td>
                  <td style="padding: 14px 16px; text-align:left;">
                    <span style="background-color:#FF7A00; color:#ffffff; font-size:16px; font-weight:bold; padding: 4px 14px; border-radius:20px;">${booking.total} ج.م</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- WhatsApp Note -->
          <tr>
            <td style="padding: 10px 30px 20px;">
              <div style="background:#e8f8f5; border-right: 4px solid #2EC4B6; border-radius:8px; padding:14px 16px;">
                <p style="margin:0; color:#0B132B; font-size:13px; line-height:1.7;">
                  📲 <strong>ملاحظة:</strong> سيتم التواصل معك عبر الواتساب على الرقم <strong dir="ltr">+20 10 3470 0041</strong> لتأكيد الحجز نهائياً.
                  في حال الدفع عبر فودافون كاش أو InstaPay، يُرجى إرسال إيصال الدفع عبر الواتساب.
                </p>
              </div>
            </td>
          </tr>

          <!-- CTA Button -->
          <tr>
            <td style="padding: 10px 30px 30px; text-align:center;">
              <a href="https://wa.me/201034700041"
                 style="display:inline-block; background-color:#25D366; color:#ffffff; text-decoration:none; padding:14px 36px; border-radius:50px; font-size:15px; font-weight:bold;">
                💬 تواصل معنا عبر الواتساب
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#f4f6f9; padding: 20px 30px; text-align:center; border-top: 1px solid #e8e8e8;">
              <p style="margin:0 0 6px; color:#999999; font-size:12px;">مدينة نصر، القاهرة، مصر</p>
              <p style="margin:0 0 6px; color:#999999; font-size:12px;">📞 +20 10 3470 0041 &nbsp;|&nbsp; ✉️ info@mishkacompany.com</p>
              <p style="margin:10px 0 0; color:#cccccc; font-size:11px;">© ${new Date().getFullYear()} مشكاة هب. جميع الحقوق محفوظة.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>
    `.trim();

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${Deno.env.get('RESEND_API_KEY')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'مشكاة هب <onboarding@resend.dev>',
        to: [booking.email],
        subject,
        html: htmlBody,
      }),
    });

    const resendData = await resendRes.json();

    if (!resendRes.ok) {
      return Response.json({ error: resendData }, { status: resendRes.status });
    }

    return Response.json({ status: 'success', id: resendData.id });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});