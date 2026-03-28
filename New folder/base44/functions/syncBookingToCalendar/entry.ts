import { createClientFromRequest } from 'npm:@base44/sdk@0.8.23';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json();
    const { event, data } = body;

    if (event.type !== 'create') {
      return Response.json({ status: 'ok' });
    }

    const booking = data;
    const { accessToken } = await base44.asServiceRole.connectors.getConnection('googlecalendar');

    const roomMap = {
      'shared': 'Shared Workspace',
      'meeting': 'Meeting Room',
      'training': 'Training Room',
      'office': 'Private Office',
      'garden': 'Mishkat Outdoor Garden',
    };

    const roomName = roomMap[booking.room] || booking.room;
    const startTime = new Date(`${booking.date}T${booking.time}:00`).toISOString();
    const endTime = new Date(new Date(startTime).getTime() + booking.hours * 60 * 60 * 1000).toISOString();

    const calendarEvent = {
      summary: `حجز ${roomName} - ${booking.name}`,
      description: `حجز مشكاة هب\nالقاعة: ${roomName}\nالاسم: ${booking.name}\nالهاتف: ${booking.phone}\nالبريد: ${booking.email}\nعدد الأشخاص: ${booking.people}\nالإجمالي: ${booking.total} ج.م`,
      start: { dateTime: startTime, timeZone: 'Africa/Cairo' },
      end: { dateTime: endTime, timeZone: 'Africa/Cairo' },
    };

    const response = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(calendarEvent),
    });

    if (!response.ok) {
      const err = await response.text();
      return Response.json({ error: err }, { status: response.status });
    }

    return Response.json({ status: 'success' });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});