import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { env } from '@/lib/env';
import {
  checkRateLimit,
  getClientIdentifier,
  sanitizeText,
  verifySameOrigin,
} from '@/lib/security';

const contactRequestSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(80),
  business: z
    .string()
    .trim()
    .min(2, 'Please enter your business name or trade.')
    .max(120),
  contact: z
    .string()
    .trim()
    .min(5, 'Please enter an email address or phone number.')
    .max(120),
  websiteUrl: z.string().trim().max(200).optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Tell me briefly what you need help with (at least 10 characters).')
    .max(800),
});

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json(
      { error: 'Cross-origin submission rejected.' },
      { status: 403 }
    );
  }

  const clientId = getClientIdentifier(request);
  const rateLimit = checkRateLimit(`contact:${clientId}`, 10, 60_000);
  const rateHeaders = {
    'X-RateLimit-Limit': String(rateLimit.limit),
    'X-RateLimit-Remaining': String(rateLimit.remaining),
    'X-RateLimit-Reset': String(Math.ceil(rateLimit.resetInMs / 1000)),
  };

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many messages sent. Please wait a minute or email directly.' },
      { status: 429, headers: rateHeaders }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400, headers: rateHeaders }
    );
  }

  const parsed = contactRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Please check your details.' },
      { status: 400, headers: rateHeaders }
    );
  }

  const clean = {
    id: crypto.randomBytes(3).toString('hex').toUpperCase(),
    name: sanitizeText(parsed.data.name, 80),
    business: sanitizeText(parsed.data.business, 120),
    contact: sanitizeText(parsed.data.contact, 120),
    websiteUrl: parsed.data.websiteUrl
      ? sanitizeText(parsed.data.websiteUrl, 200)
      : 'None yet',
    message: sanitizeText(parsed.data.message, 800),
  };

  const summaryText = [
    `Enquiry #${clean.id}`,
    `Name: ${clean.name}`,
    `Business & trade: ${clean.business}`,
    `Best contact: ${clean.contact}`,
    `Current website: ${clean.websiteUrl}`,
    ``,
    `Notes:`,
    clean.message,
  ].join('\n');

  if (env.FORMSPREE_ENDPOINT) {
    const formspreePayload: Record<string, string> = {
      enquiryId: clean.id,
      name: clean.name,
      business: clean.business,
      contact: clean.contact,
      websiteUrl: clean.websiteUrl,
      message: clean.message,
      _subject: `Website check — ${clean.business}`,
    };

    if (z.string().email().safeParse(clean.contact).success) {
      formspreePayload._replyto = clean.contact;
    }

    try {
      const forwardResponse = await fetch(env.FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formspreePayload),
        signal: AbortSignal.timeout(8000),
      });

      if (!forwardResponse.ok) {
        return NextResponse.json(
          {
            error:
              'Could not deliver your message right now. Please try again or email directly.',
          },
          { status: 502, headers: rateHeaders }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          delivered: true,
          id: clean.id,
          summaryText,
        },
        { status: 200, headers: rateHeaders }
      );
    } catch {
      return NextResponse.json(
        {
          error:
            'Could not deliver your message right now. Please try again or email directly.',
        },
        { status: 502, headers: rateHeaders }
      );
    }
  }

  return NextResponse.json(
    {
      ok: true,
      delivered: false,
      id: clean.id,
      summaryText,
    },
    { status: 200, headers: rateHeaders }
  );
}
