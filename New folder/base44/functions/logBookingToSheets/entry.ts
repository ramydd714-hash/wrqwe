import { createClientFromRequest } from 'npm:@base44/sdk@0.8.23';

const SHEET_ID = '1feoFKbA_f8NJG_hYVmN7wVneW2AQ04YnlWEYndBOUQo';
const SHEET_NAME = 'Sheet1';

const ROOM_MAP = {
  'shared': 'مساحة مشتركة',
  'meeting': 'قاعة اجتماعات',
  'training': 'قاعة تدريب',
  'office': 'مكتب خاص',
  'garden': 'الحديقة الخارجية',
};

const PAYMENT_MAP = {
  'vodafone': 'Vodafone Cash',
  'instapay': 'InstaPay',
  'fawry': 'Fawry',
  'credit': 'بطاقة ائتمانية',
  'cash': 'كاش في مشكاة هب',
};

const HEADERS = ['نوع الحدث', 'رقم الحجز', 'الاسم', 'الهاتف', 'البريد الإلكتروني', 'القاعة', 'التاريخ', 'الوقت', 'عدد الساعات', 'عدد الأشخاص', 'الإجمالي (ج.م)', 'طريقة الدفع', 'طالب؟', 'وقت التسجيل'];

async function ensureHeader(accessToken) {
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${SHEET_NAME}!A1:N1`,
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );
  const data = await res.json();
  if (!data.values || data.values.length === 0) {
    await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${SHEET_NAME}!A1:N1?valueInputOption=USER_ENTERED`,
      {
        method: 'PUT',
        headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ values: [HEADERS] })
      }
    );
  }
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json();
    const { event, data } = body;

    if (!data) return Response.json({ status: 'ok' });

    const { accessToken } = await base44.asServiceRole.connectors.getConnection('googlesheets');

    await ensureHeader(accessToken);

    const eventLabel = event.type === 'create' ? 'حجز جديد' : 'تحديث حجز';
    const timestamp = new Date().toLocaleString('ar-EG', { timeZone: 'Africa/Cairo' });

    const row = [
      eventLabel,
      event.entity_id || '',
      data.name || '',
      data.phone || '',
      data.email || '',
      ROOM_MAP[data.room] || data.room || '',
      data.date || '',
      data.time || '',
      data.hours || '',
      data.people || '',
      data.total || '',
      PAYMENT_MAP[data.payment] || data.payment || '',
      data.isStudent ? 'نعم' : 'لا',
      timestamp,
    ];

    const appendRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${SHEET_NAME}!A1:N1:append?valueInputOption=USER_ENTERED`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ values: [row] })
      }
    );

    if (!appendRes.ok) {
      const err = await appendRes.text();
      return Response.json({ error: err }, { status: appendRes.status });
    }

    return Response.json({ status: 'success' });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});