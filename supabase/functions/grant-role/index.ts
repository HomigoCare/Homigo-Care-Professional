// Supabase Edge Function: grant-role
// Restricted to admin / super_admin. Enforces mandatory audit reason and logs every change.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const allowedOrigin = Deno.env.get('ALLOWED_ORIGIN') ?? '';
const corsHeaders = {
  'Access-Control-Allow-Origin': allowedOrigin || 'http://localhost:3000',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const VALID_ROLES = new Set(['applicant', 'reviewer', 'admin', 'super_admin', 'auditor']);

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
  const targetUserId = typeof body?.userId === 'string' ? body.userId : '';
  const role = typeof body?.role === 'string' ? body.role : '';
  const reason = typeof body?.reason === 'string' ? body.reason.trim().slice(0, 500) : '';
  const scope = typeof body?.scope === 'string' ? body.scope.trim().slice(0, 64) : 'global';

  if (!/^[0-9a-f-]{36}$/i.test(targetUserId) || !VALID_ROLES.has(role) || reason.length < 5) {
    return Response.json({ error: 'Provide valid userId, role, and audit reason (min 5 chars)' }, { status: 400, headers: corsHeaders });
  }

  const admin = createClient(url, serviceKey);
  const { data: actorRoles } = await admin
    .from('role_assignments')
    .select('role')
    .eq('user_id', userRes.user.id)
    .is('revoked_at', null);
  const actorSet = new Set((actorRoles ?? []).map((r: { role: string }) => r.role));
  const isSuper = actorSet.has('super_admin');
  const isAdmin = actorSet.has('admin') || isSuper;
  if (!isAdmin) {
    return Response.json({ error: 'Forbidden' }, { status: 403, headers: corsHeaders });
  }
  if ((role === 'super_admin' || role === 'admin') && !isSuper) {
    return Response.json({ error: 'Only super_admin can grant admin/super_admin roles' }, { status: 403, headers: corsHeaders });
  }

  const { error: insErr } = await admin.from('role_assignments').insert({
    user_id: targetUserId,
    role,
    scope,
    granted_by: userRes.user.id,
    reason,
  });
  if (insErr) {
    return Response.json({ error: 'Failed to assign role' }, { status: 500, headers: corsHeaders });
  }

  await admin.from('audit_events').insert({
    actor_id: userRes.user.id,
    action: 'role.granted',
    target_type: 'user',
    target_id: targetUserId,
    metadata: { role, scope, reason },
  });

  return Response.json({ ok: true, role, scope }, { headers: corsHeaders });
});
