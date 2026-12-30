// Supabase Edge Function: submit-application
// Verifies JWT, checks ownership + draft status, transitions to 'submitted',
// creates the 4 separate pending verification claims, logs audit event, notifies applicant.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const allowedOrigin = Deno.env.get('ALLOWED_ORIGIN') ?? '';
const corsHeaders = {
  'Access-Control-Allow-Origin': allowedOrigin || 'http://localhost:3000',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405, headers: corsHeaders });
  }

  const authHeader = req.headers.get('Authorization') ?? '';
  if (!authHeader.startsWith('Bearer ')) {
    return Response.json({ error: 'Unauthorized' }, { status: 401, headers: corsHeaders });
  }

  const url = Deno.env.get('SUPABASE_URL') ?? '';
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY') ?? '';
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';

  const userClient = createClient(url, anonKey, { global: { headers: { Authorization: authHeader } } });
  const { data: userRes, error: authErr } = await userClient.auth.getUser();
  if (authErr || !userRes.user) {
    return Response.json({ error: 'Invalid session' }, { status: 401, headers: corsHeaders });
  }

  const body = await req.json().catch(() => null);
  const applicationId = typeof body?.applicationId === 'string' ? body.applicationId : '';
  if (!/^[0-9a-f-]{36}$/i.test(applicationId)) {
    return Response.json({ error: 'Invalid applicationId' }, { status: 400, headers: corsHeaders });
  }

  const admin = createClient(url, serviceKey);
  const { data: app, error: fetchErr } = await admin
    .from('applications')
    .select('id, user_id, status, completion_pct, reference_code')
    .eq('id', applicationId)
    .single();

  if (fetchErr || !app) {
    return Response.json({ error: 'Application not found' }, { status: 404, headers: corsHeaders });
  }
  if (app.user_id !== userRes.user.id) {
    return Response.json({ error: 'Forbidden' }, { status: 403, headers: corsHeaders });
  }
  if (app.status !== 'draft' && app.status !== 'info_requested') {
    return Response.json({ error: 'Application cannot be submitted from current status' }, { status: 409, headers: corsHeaders });
  }
  if (app.completion_pct < 70) {
    return Response.json({ error: 'Complete required profile sections before submitting' }, { status: 422, headers: corsHeaders });
  }

  const { error: updErr } = await admin
    .from('applications')
    .update({ status: 'submitted', submitted_at: new Date().toISOString() })
    .eq('id', app.id);
  if (updErr) {
    return Response.json({ error: 'Could not update application status' }, { status: 500, headers: corsHeaders });
  }

  const claimTypes = ['identity', 'education', 'registration', 'experience'];
  for (const claim of claimTypes) {
    await admin.from('verifications').upsert(
      { application_id: app.id, claim_type: claim, status: 'pending' },
      { onConflict: 'application_id,claim_type' },
    );
  }

  await admin.from('audit_events').insert({
    actor_id: userRes.user.id,
    action: 'application.submitted',
    target_type: 'application',
    target_id: app.id,
    metadata: { reference_code: app.reference_code },
  });

  await admin.from('notifications').insert({
    user_id: userRes.user.id,
    title: 'Application submitted for review',
    body: `Reference ${app.reference_code} is now queued. Each qualification is reviewed separately by a human reviewer.`,
    tone: 'success',
    link_path: '/portal/status',
  });

  return Response.json({ ok: true, status: 'submitted', reference: app.reference_code }, { headers: corsHeaders });
});
