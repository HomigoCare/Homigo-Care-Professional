// =====================================================================
// HOMIGO CARE — Supabase Edge Function: submit-enquiry
// Verifies Cloudflare Turnstile server-side, validates input, enforces
// ALLOWED_ORIGIN CORS, and inserts safely using service_role on server.
//
// Deploy:
//   supabase functions deploy submit-enquiry
// Secrets (set in Supabase Dashboard or CLI — NEVER in frontend code):
//   supabase secrets set TURNSTILE_SECRET_KEY=... ALLOWED_ORIGIN=https://homigocare.org
// =====================================================================

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const ALLOWED_KINDS = new Set([
  'interest',
  'general',
  'student',
  'nursing',
  'doctor',
  'allied',
  'core_team',
  'institution',
  'family_interest',
  'support',
  'confidential',
]);

function corsHeaders(req: Request): Record<string, string> {
  const configuredOrigin = Deno.env.get('ALLOWED_ORIGIN') || '';
  const reqOrigin = req.headers.get('origin') || '';
  const allowed = configuredOrigin
    ? reqOrigin === configuredOrigin
      ? configuredOrigin
      : ''
    : '';

  return {
    'Access-Control-Allow-Origin': allowed || 'https://homigocare.org',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  };
}

function generateReference(): string {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  return `HC-${hex}`;
}

Deno.serve(async (req: Request) => {
  const headers = corsHeaders(req);

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...headers, 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = await req.json();

    // Honeypot trap — silently return fake-empty 200 to bots without storing
    if (typeof body?.website === 'string' && body.website.trim().length > 0) {
      return new Response(JSON.stringify({ ok: true, reference: 'HC-00000000' }), {
        status: 200,
        headers: { ...headers, 'Content-Type': 'application/json' },
      });
    }

    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const contact = typeof body?.contact === 'string' ? body.contact.trim() : '';
    const kind = typeof body?.kind === 'string' ? body.kind : 'general';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    const locale = body?.locale === 'ur' ? 'ur' : 'en';
    const consent = body?.consent === true;
    const turnstileToken = typeof body?.turnstileToken === 'string' ? body.turnstileToken : '';

    if (!consent || name.length < 2 || name.length > 100 || contact.length < 5 || contact.length > 150 || message.length > 2000 || !ALLOWED_KINDS.has(kind)) {
      return new Response(JSON.stringify({ error: 'Invalid enquiry fields' }), {
        status: 400,
        headers: { ...headers, 'Content-Type': 'application/json' },
      });
    }

    // Verify Cloudflare Turnstile when TURNSTILE_SECRET_KEY is configured
    const turnstileSecret = Deno.env.get('TURNSTILE_SECRET_KEY');
    if (turnstileSecret) {
      if (!turnstileToken) {
        return new Response(JSON.stringify({ error: 'Verification challenge required' }), {
          status: 400,
          headers: { ...headers, 'Content-Type': 'application/json' },
        });
      }
      const verifyForm = new URLSearchParams({
        secret: turnstileSecret,
        response: turnstileToken,
      });
      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        body: verifyForm,
      });
      const verifyJson = await verifyRes.json();
      if (!verifyJson?.success) {
        return new Response(JSON.stringify({ error: 'Spam verification failed' }), {
          status: 403,
          headers: { ...headers, 'Content-Type': 'application/json' },
        });
      }
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!supabaseUrl || !serviceRoleKey) {
      return new Response(JSON.stringify({ error: 'Server database is not configured' }), {
        status: 500,
        headers: { ...headers, 'Content-Type': 'application/json' },
      });
    }

    const admin = createClient(supabaseUrl, serviceRoleKey);
    const reference = generateReference();
    const { error } = await admin.from('enquiries').insert({
      reference,
      kind,
      is_confidential: kind === 'confidential',
      name,
      contact,
      message,
      locale,
      policy_version: 'draft-2026-12',
      consent: true,
    });

    if (error) {
      return new Response(JSON.stringify({ error: 'Could not save enquiry' }), {
        status: 500,
        headers: { ...headers, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ ok: true, reference }), {
      status: 201,
      headers: { ...headers, 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request payload' }), {
      status: 400,
      headers: { ...headers, 'Content-Type': 'application/json' },
    });
  }
});
