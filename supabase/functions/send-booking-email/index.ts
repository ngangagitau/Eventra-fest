import { createClient } from 'npm:@supabase/supabase-js@2';
import nodemailer from 'npm:nodemailer@6';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const DEFAULT_ADMIN_EMAILS = ['seling.ent@gmail.com', 'melvinjerry10@gmail.com'];
const DEFAULT_GMAIL_USER = 'shonnetworkingtechnologies@gmail.com';

const jsonResponse = (body: object, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });

const escapeHtml = (value: string) =>
  String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

async function sendViaGmail({
  gmailUser,
  gmailAppPassword,
  brandName,
  to,
  replyTo,
  subject,
  html,
  text,
}: {
  gmailUser: string;
  gmailAppPassword: string;
  brandName: string;
  to: string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
}) {
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  const info = await transporter.sendMail({
    from: `${brandName} <${gmailUser}>`,
    to: to.join(', '),
    replyTo,
    subject,
    html,
    text,
  });

  return { id: info.messageId || null };
}

async function sendViaResend({
  apiKey,
  from,
  to,
  replyTo,
  subject,
  html,
  text,
}: {
  apiKey: string;
  from: string;
  to: string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
}) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: replyTo,
      subject,
      html,
      text,
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data?.message || data?.error || `Resend request failed (${response.status})`);
  }
  return data;
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { status: 200, headers: corsHeaders });
  }
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed.' }, 405);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const gmailUser = Deno.env.get('GMAIL_USER') || DEFAULT_GMAIL_USER;
  const gmailAppPassword = Deno.env.get('GMAIL_APP_PASSWORD');
  const resendApiKey = Deno.env.get('RESEND_API_KEY');
  const fromEmail = Deno.env.get('RESEND_FROM_EMAIL') || 'Eventra Fest <onboarding@resend.dev>';
  const configuredAdmins = Deno.env.get('ADMIN_NOTIFICATION_EMAILS');
  const adminRecipients = configuredAdmins
    ? configuredAdmins.split(',').map((e) => e.trim()).filter(Boolean)
    : DEFAULT_ADMIN_EMAILS;

  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse({ error: 'Supabase environment variables are missing.' }, 500);
  }

  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON payload.' }, 400);
  }

  const type = String(payload?.type || '');
  const eventId = String(payload?.eventId || '');
  const guestName = String(payload?.guestName || '').trim();
  const guestEmail = String(payload?.guestEmail || '').trim();
  const guests = Number(payload?.guests) || 1;
  const brandName = String(payload?.brandName || 'Eventra Fest').trim();

  if (!['new_booking', 'booking_confirmed'].includes(type)) {
    return jsonResponse({ error: 'Invalid notification type.' }, 400);
  }
  if (!guestName || !guestEmail) {
    return jsonResponse({ error: 'Guest name and email are required.' }, 400);
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  if (type === 'booking_confirmed') {
    const authHeader = request.headers.get('Authorization') || '';
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();
    if (!token) {
      return jsonResponse({ error: 'Unauthorized.' }, 401);
    }

    const { data: userData, error: userError } = await adminClient.auth.getUser(token);
    if (userError || !userData?.user?.id) {
      return jsonResponse({ error: 'Unauthorized.' }, 401);
    }

    const { data: adminRow, error: adminError } = await adminClient
      .from('admin_users')
      .select('user_id')
      .eq('user_id', userData.user.id)
      .maybeSingle();

    if (adminError) {
      return jsonResponse({ error: `Admin check failed: ${adminError.message}` }, 403);
    }
    if (!adminRow) {
      return jsonResponse({ error: `Forbidden: user ${userData.user.id} is not in admin_users.` }, 403);
    }
  }

  if (!gmailAppPassword && !resendApiKey) {
    console.warn('Neither GMAIL_APP_PASSWORD nor RESEND_API_KEY is configured; skipping email delivery.');
    return jsonResponse({
      skipped: true,
      reason: 'Set GMAIL_APP_PASSWORD (or RESEND_API_KEY) in Supabase Edge Function Secrets.',
    }, 200);
  }

  let eventTitle = String(payload?.eventTitle || eventId || 'Eventra Fest Experience');
  let eventLocation = String(payload?.eventLocation || '');
  let eventDates = String(payload?.eventDates || '');
  let eventPrice = String(payload?.eventPrice || '');

  if (eventId) {
    const { data: eventRow } = await adminClient
      .from('events')
      .select('title, location, dates, price')
      .eq('id', eventId)
      .maybeSingle();
    if (eventRow) {
      eventTitle = eventRow.title || eventTitle;
      eventLocation = eventRow.location || eventLocation;
      eventDates = eventRow.dates || eventDates;
      eventPrice = eventRow.price || eventPrice;
    }
  }

  const deliverEmail = async ({
    to,
    replyTo,
    subject,
    html,
    text,
  }: {
    to: string[];
    replyTo?: string;
    subject: string;
    html: string;
    text: string;
  }) => {
    if (gmailAppPassword) {
      return sendViaGmail({
        gmailUser,
        gmailAppPassword,
        brandName,
        to,
        replyTo,
        subject,
        html,
        text,
      });
    }
    return sendViaResend({
      apiKey: resendApiKey!,
      from: fromEmail,
      to,
      replyTo,
      subject,
      html,
      text,
    });
  };

  try {
    if (type === 'new_booking') {
      const subject = `New Reservation Request: ${eventTitle} (${guestName})`;
      const html = `
        <div style="font-family:Arial,sans-serif;background:#0a0a0a;color:#ffffff;padding:28px;border-radius:12px;max-width:600px;margin:0 auto;border:1px solid #f5a623;">
          <p style="color:#f5a623;font-weight:bold;letter-spacing:2px;font-size:12px;text-transform:uppercase;margin:0 0 8px;">${escapeHtml(brandName)} • New Booking</p>
          <h2 style="margin:0 0 16px;font-size:22px;">New Reservation Request</h2>
          <p style="color:#cccccc;line-height:1.6;">A guest has just submitted a reservation request on the website.</p>
          <table style="width:100%;border-collapse:collapse;margin:18px 0;background:#141414;border-radius:8px;">
            <tr><td style="padding:10px 14px;color:#aaaaaa;">Experience</td><td style="padding:10px 14px;font-weight:bold;">${escapeHtml(eventTitle)}</td></tr>
            ${eventDates ? `<tr><td style="padding:10px 14px;color:#aaaaaa;">Dates</td><td style="padding:10px 14px;">${escapeHtml(eventDates)}</td></tr>` : ''}
            ${eventLocation ? `<tr><td style="padding:10px 14px;color:#aaaaaa;">Location</td><td style="padding:10px 14px;">${escapeHtml(eventLocation)}</td></tr>` : ''}
            ${eventPrice ? `<tr><td style="padding:10px 14px;color:#aaaaaa;">Price</td><td style="padding:10px 14px;color:#ffd000;font-weight:bold;">${escapeHtml(eventPrice)}</td></tr>` : ''}
            <tr><td style="padding:10px 14px;color:#aaaaaa;">Guest Name</td><td style="padding:10px 14px;">${escapeHtml(guestName)}</td></tr>
            <tr><td style="padding:10px 14px;color:#aaaaaa;">Guest Email</td><td style="padding:10px 14px;">${escapeHtml(guestEmail)}</td></tr>
            <tr><td style="padding:10px 14px;color:#aaaaaa;">Guests</td><td style="padding:10px 14px;">${guests}</td></tr>
          </table>
          <p style="color:#aaaaaa;font-size:13px;">Log in to your Admin Portal under Bookings to confirm or manage this reservation.</p>
        </div>
      `;
      const text = [
        `${brandName} — New Reservation Request`,
        `Experience: ${eventTitle}`,
        eventDates ? `Dates: ${eventDates}` : '',
        eventLocation ? `Location: ${eventLocation}` : '',
        eventPrice ? `Price: ${eventPrice}` : '',
        `Guest: ${guestName} (${guestEmail})`,
        `Guests: ${guests}`,
      ].filter(Boolean).join('\n');

      const result = await deliverEmail({
        to: adminRecipients,
        replyTo: guestEmail,
        subject,
        html,
        text,
      });

      return jsonResponse({ sent: true, id: result?.id || null });
    }

    const subject = `Your Reservation is Confirmed: ${eventTitle}`;
    const html = `
      <div style="font-family:Arial,sans-serif;background:#0a0a0a;color:#ffffff;padding:28px;border-radius:12px;max-width:600px;margin:0 auto;border:1px solid #f5a623;">
        <p style="color:#f5a623;font-weight:bold;letter-spacing:2px;font-size:12px;text-transform:uppercase;margin:0 0 8px;">${escapeHtml(brandName)}</p>
        <h2 style="margin:0 0 14px;font-size:24px;">Your Spot is Confirmed!</h2>
        <p style="color:#cccccc;line-height:1.6;">Hi ${escapeHtml(guestName)},</p>
        <p style="color:#cccccc;line-height:1.6;">Great news — your reservation for <strong>${escapeHtml(eventTitle)}</strong> has been confirmed by our team.</p>
        <table style="width:100%;border-collapse:collapse;margin:18px 0;background:#141414;border-radius:8px;">
          <tr><td style="padding:10px 14px;color:#aaaaaa;">Experience</td><td style="padding:10px 14px;font-weight:bold;">${escapeHtml(eventTitle)}</td></tr>
          ${eventDates ? `<tr><td style="padding:10px 14px;color:#aaaaaa;">Dates</td><td style="padding:10px 14px;">${escapeHtml(eventDates)}</td></tr>` : ''}
          ${eventLocation ? `<tr><td style="padding:10px 14px;color:#aaaaaa;">Location</td><td style="padding:10px 14px;">${escapeHtml(eventLocation)}</td></tr>` : ''}
          ${eventPrice ? `<tr><td style="padding:10px 14px;color:#aaaaaa;">Rate</td><td style="padding:10px 14px;color:#ffd000;font-weight:bold;">${escapeHtml(eventPrice)}</td></tr>` : ''}
          <tr><td style="padding:10px 14px;color:#aaaaaa;">Guests</td><td style="padding:10px 14px;">${guests}</td></tr>
          <tr><td style="padding:10px 14px;color:#aaaaaa;">Status</td><td style="padding:10px 14px;color:#2ecc71;font-weight:bold;">Confirmed</td></tr>
        </table>
        <p style="color:#cccccc;line-height:1.6;">Our team will follow up with any itinerary or payment details if needed. Simply reply to this email if you have any questions.</p>
        <p style="color:#f5a623;font-weight:bold;margin-top:20px;">More Than Events... We Create Memories!</p>
      </div>
    `;
    const text = [
      `Hi ${guestName},`,
      '',
      `Your reservation for ${eventTitle} is now CONFIRMED!`,
      eventDates ? `Dates: ${eventDates}` : '',
      eventLocation ? `Location: ${eventLocation}` : '',
      eventPrice ? `Rate: ${eventPrice}` : '',
      `Guests: ${guests}`,
      '',
      `— ${brandName}`,
    ].filter(Boolean).join('\n');

    const result = await deliverEmail({
      to: [guestEmail],
      replyTo: adminRecipients[0],
      subject,
      html,
      text,
    });

    return jsonResponse({ sent: true, id: result?.id || null });
  } catch (err) {
    console.error('Failed to send booking email:', err);
    return jsonResponse({ error: err instanceof Error ? err.message : 'Email delivery failed.' }, 500);
  }
});
