import { NextResponse } from 'next/server';
import { toTemplateParams, validateContact, type ContactApiResponse } from '@/lib/contact';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY_BYTES = 20_000;

// Basic in-memory rate limit: 5 submissions per IP per 10 minutes.
// Serverless instances don't share memory, so this is a speed bump, not a wall.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);

  if (hits.size > 5000) {
    hits.forEach((times, key) => {
      if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(key);
    });
  }

  return recent.length > RATE_LIMIT;
}

function clientIp(request: Request) {
  const forwarded = request.headers.get('x-forwarded-for');
  return forwarded?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
}

const json = (body: ContactApiResponse, status = 200) => NextResponse.json(body, { status });

export async function POST(request: Request) {
  if (isRateLimited(clientIp(request))) {
    return json({ ok: false, error: 'rate_limited' }, 429);
  }

  const length = Number(request.headers.get('content-length') ?? 0);
  if (length > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'too_large' }, 413);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  // Honeypot filled in: almost certainly a bot. Pretend it worked and drop it.
  const honeypot = (body as { website?: unknown } | null)?.website;
  if (typeof honeypot === 'string' && honeypot.trim() !== '') {
    return json({ ok: true, delivered: true });
  }

  const result = validateContact(body);
  if (!result.ok) {
    return json({ ok: false, error: 'validation', errors: result.errors }, 400);
  }

  const templateParams = toTemplateParams(result.data);

  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;

  // Without a private key, hand the validated params back and let the browser
  // send through EmailJS exactly as before.
  if (!serviceId || !templateId || !publicKey || !privateKey) {
    return json({ ok: true, delivered: false, templateParams });
  }

  try {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        accessToken: privateKey,
        template_params: templateParams,
      }),
    });

    if (!response.ok) {
      console.error('EmailJS send failed:', response.status, await response.text());
      return json({ ok: false, error: 'send_failed' }, 502);
    }
  } catch (error) {
    console.error('EmailJS send failed:', error);
    return json({ ok: false, error: 'send_failed' }, 502);
  }

  return json({ ok: true, delivered: true });
}
