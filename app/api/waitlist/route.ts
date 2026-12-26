import { NextRequest, NextResponse } from 'next/server';
import { FEATURES, SITE } from '@/lib/config';

// Waitlist signup with double opt-in through Brevo. Nothing is stored here:
// Brevo adds the contact only after the link in the email was clicked.
// This is an update list only. It creates no claim to tokens.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>(); // best effort, per server instance

function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_WAITLIST_LIST_ID);
  const templateId = Number(process.env.BREVO_WAITLIST_TEMPLATE_ID);
  if (!FEATURES.WAITLIST_ENABLED) return fail('The waitlist is not open yet.', 403);
  if (!apiKey || !listId || !templateId) return fail('The waitlist is currently unavailable.', 503);

  let body: any;
  try {
    body = await req.json();
  } catch {
    return fail('Invalid request.', 400);
  }

  // Hidden field: people never fill it in. Answer as if it worked.
  if (body?.website) return NextResponse.json({ ok: true });

  const email = String(body?.email ?? '').trim().toLowerCase();
  if (email.length > 254 || !EMAIL_RE.test(email)) return fail('Please enter a valid email address.', 400);
  if (body?.consent !== true) return fail('Please agree to receive updates.', 400);

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown';
  if (limited(ip)) return fail('Too many attempts. Please try again in a few minutes.', 429);

  try {
    const res = await fetch('https://api.brevo.com/v3/contacts/doubleOptinConfirmation', {
      method: 'POST',
      headers: { 'api-key': apiKey, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        email,
        includeListIds: [listId],
        templateId,
        redirectionUrl: `${process.env.NEXT_PUBLIC_SITE_URL || `https://${SITE.domain}`}/waitlist/confirmed`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error('waitlist: Brevo returned', res.status);
      return fail('We could not send the confirmation email. Please try again later.', 502);
    }
  } catch {
    console.error('waitlist: Brevo request failed');
    return fail('We could not send the confirmation email. Please try again later.', 502);
  }
  return NextResponse.json({ ok: true });
}
