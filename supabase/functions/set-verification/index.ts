// Supabase Edge Function: set-verification
// Enforces reviewer/admin role, blocks self-review (reviewer !== applicant),
// updates one separate verification claim, writes immutable audit event & notifies applicant.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const allowedOrigin = Deno.env.get('ALLOWED_ORIGIN') ?? '';
const corsHeaders = {
  'Access-Control-Allow-Origin': allowedOrigin || 'http://localhost:3000',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const CLAIM_TYPES = new Set(['identity', 'education', 'registration', 'experience']);
const STATUS_TYPES = new Set(['pending', 'verified', 'rejected', 'needs_info', 'not_applicable']);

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
  const claimType = typeof body?.claimType === 'string' ? body.claimType : '';
  const status = typeof body?.status === 'string' ? body.status : '';
  const note = typeof body?.note === 'string' ? body.note.trim().slice(0, 1000) : '';

  if (!/^[0-9a-f-]{36}$/i.test(applicationId) || !CLAIM_TYPES.has(claimType) || !STATUS_TYPES.has(status)) {
    return Response.json({ error: 'Invalid verification payload' }, { status: 400, headers: corsHeaders });
  }

  const admin = createClient(url, serviceKey);
  const { data: roles } = await admin
    .from('role_assignments')
    .select('role')
    .eq('user_id', userRes.user.id)
    .is('revoked_at', null);
  const roleSet = new Set((roles ?? []).map((r: { role: string }) => r.role));
  const isAdmin = roleSet.has('admin') || roleSet.has('super_admin');
  const isReviewer = roleSet.has('reviewer');
  if (!isAdmin && !isReviewer) {
    return Response.json({ error: 'Forbidden' }, { status: 403, headers: corsHeaders });
  }

  const { data: app } = await admin
    .from('applications')
    .select('id, user_id, assigned_reviewer_id, reference_code')
    .eq('id', applicationId)
    .single();
  if (!app) {
    return Response.json({ error: 'Application not found' }, { status: 404, headers: corsHeaders });
  }

  // Separation of duties: no reviewer may verify their own application
  if (app.user_id === userRes.user.id) {
    return Response.json({ error: 'Self-review is prohibited' }, { status: 403, headers: corsHeaders });
  }
  if (!isAdmin && app.assigned_reviewer_id !== userRes.user.id) {
    return Response.json({ error: 'Application is not assigned to you' }, { status: 403, headers: corsHeaders });
  }

  const { error: upErr } = await admin.from('verifications').upsert(
    {
      application_id: app.id,
      claim_type: claimType,
      status,
      reviewer_id: userRes.user.id,
      decision_note: note,
      decided_at: new Date().toISOString(),
    },
    { onConflict: 'application_id,claim_type' },
  );
  if (upErr) {
    return Response.json({ error: 'Failed to save verification' }, { status: 500, headers: corsHeaders });
  }

  // Sync corresponding read-only verified flag on public.profiles
  const flagMap: Record<string, string> = {
    identity: 'is_identity_verified',
    education: 'is_education_verified',
    registration: 'is_registration_verified',
    experience: 'is_experience_verified',
  };
  await admin
    .from('profiles')
    .update({ [flagMap[claimType]]: status === 'verified' })
    .eq('id', app.user_id);

  await admin.from('audit_events').insert({
    actor_id: userRes.user.id,
    action: `verification.${claimType}.${status}`,
    target_type: 'application',
    target_id: app.id,
    metadata: { note_present: note.length > 0 },
  });

  await admin.from('notifications').insert({
    user_id: app.user_id,
    title: `Review update: ${claimType}`,
    body: `Status for ${app.reference_code} (${claimType}) is now ${status}.`,
    tone: status === 'verified' ? 'success' : status === 'rejected' ? 'error' : 'warning',
    link_path: '/portal/status',
  });

  return Response.json({ ok: true, claimType, status }, { headers: corsHeaders });
});
