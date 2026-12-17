/* Server-side Privyr CRM webhook relay for website enquiries.
   Validates lead input, applies per-IP rate limiting, verifies the configured Privyr webhook URL,
   and forwards the lead JSON payload server-side so webhook credentials never reach the browser. */
import { NextResponse } from 'next/server';

const MAX_BODY_BYTES = 10_000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;
const rateBuckets = new Map();

function getClientIp(req) {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const cutoff = now - RATE_WINDOW_MS;
  const recent = (rateBuckets.get(ip) || []).filter(t => t > cutoff);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  if (rateBuckets.size > 2000) {
    for (const [k, times] of rateBuckets) {
      if (!times.some(t => t > cutoff)) rateBuckets.delete(k);
    }
  }
  return false;
}

function cleanText(val, maxLen) {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function validatePrivyrUrl(raw) {
  let parsed;
  try {
    parsed = new URL(raw.trim());
  } catch {
    return null;
  }
  if (parsed.protocol !== 'https:') return null;
  const host = parsed.hostname.toLowerCase();
  if (host !== 'privyr.com' && !host.endsWith('.privyr.com')) return null;
  return parsed.toString();
}

export async function POST(req) {
  const contentLength = Number(req.headers.get('content-length') || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'Request payload is too large.' }, { status: 413 });
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: 'Too many enquiries submitted recently. Please try again in a few minutes.' }, { status: 429 });
  }

  let body;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: 'Request payload is too large.' }, { status: 413 });
    }
    body = JSON.parse(raw);
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('Invalid JSON');
  } catch {
    return NextResponse.json({ error: 'Invalid request format.' }, { status: 400 });
  }

  const name = cleanText(body.name, 120);
  const phone = cleanText(body.phone, 30);
  const email = cleanText(body.email, 160);
  const interest = cleanText(body.interest, 160);
  const message = cleanText(body.message, 2000);
  const page = cleanText(body.page, 200);
  const ALLOWED_SOURCES = {
    'meta ad': 'Meta Ad',
    meta: 'Meta Ad',
    'google ad': 'Google Ad',
    google: 'Google Ad',
    organic: 'Organic',
  };
  const rawSource = cleanText(body.lead_source ?? body.leadSource, 40).toLowerCase();
  const leadSource = ALLOWED_SOURCES[rawSource] || 'Organic';

  const utmInput = body.utm && typeof body.utm === 'object' && !Array.isArray(body.utm) ? body.utm : {};
  const utm = {
    utm_source: cleanText(body.utm_source ?? utmInput.utm_source, 160),
    utm_medium: cleanText(body.utm_medium ?? utmInput.utm_medium, 160),
    utm_campaign: cleanText(body.utm_campaign ?? utmInput.utm_campaign, 160),
    utm_term: cleanText(body.utm_term ?? utmInput.utm_term, 160),
    utm_content: cleanText(body.utm_content ?? utmInput.utm_content, 160),
  };
  const activeUtm = Object.fromEntries(Object.entries(utm).filter(([, v]) => Boolean(v)));

  if (name.length < 1) {
    return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
  }
  const digits = phone.replace(/\D/g, '');
  if (!/^[+\d\s().-]{6,30}$/.test(phone) || digits.length < 7) {
    return NextResponse.json({ error: 'Please enter a valid phone number.' }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  const rawWebhookUrl = (process.env.PRIVYR_WEBHOOK_URL || '').trim();
  if (!rawWebhookUrl) {
    return NextResponse.json(
      { error: 'Privyr CRM webhook is not configured yet. Add PRIVYR_WEBHOOK_URL in Settings → Secrets.' },
      { status: 503 }
    );
  }

  const webhookUrl = validatePrivyrUrl(rawWebhookUrl);
  if (!webhookUrl) {
    return NextResponse.json(
      { error: 'Configured PRIVYR_WEBHOOK_URL must be a valid https://*.privyr.com webhook URL.' },
      { status: 500 }
    );
  }

  const noteLines = [
    `Lead source: ${leadSource}`,
    interest ? `Interested in: ${interest}` : '',
    message ? `Message: ${message}` : '',
    page ? `Page: ${page}` : '',
    ...Object.entries(activeUtm).map(([k, v]) => `${k}: ${v}`),
  ].filter(Boolean);

  const payload = {
    name,
    phone,
    ...(email ? { email } : {}),
    lead_source: leadSource,
    source: leadSource,
    ...activeUtm,
    ...(interest ? { interest } : {}),
    ...(page ? { page } : {}),
    ...(noteLines.length ? { notes: noteLines.join('\n') } : {}),
  };

  const headers = { 'Content-Type': 'application/json' };
  const authToken = (process.env.PRIVYR_AUTH_TOKEN || '').trim();
  if (authToken) headers['X-TOKEN'] = authToken;

  try {
    const upstream = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });
    if (!upstream.ok) {
      return NextResponse.json(
        { error: 'Unable to deliver enquiry right now. Please try again or call +91 99898 60099.' },
        { status: 502 }
      );
    }
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: 'Could not reach Privyr CRM. Please try again or call +91 99898 60099.' },
      { status: 502 }
    );
  }
}
