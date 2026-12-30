// Supabase Edge Function: get-document-link
// Issues short-lived (300s) signed URL ONLY for owner, assigned reviewer, or admin,
// and logs every file access in public.audit_events.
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
  const documentId = typeof body?.documentId === 'string' ? body.documentId : '';
  if (!/^[0-9a-f-]{36}$/i.test(documentId)) {
    return Response.json({ error: 'Invalid documentId' }, { status: 400, headers: corsHeaders });
  }

  const admin = createClient(url, serviceKey);
  const { data: doc, error: docErr } = await admin
    .from('documents')
    .select('id, user_id, application_id, storage_bucket, storage_path, original_name')
    .eq('id', documentId)
    .single();
  if (docErr || !doc) {
    return Response.json({ error: 'Document not found' }, { status: 404, headers: corsHeaders });
  }

  let permitted = doc.user_id === userRes.user.id;
  if (!permitted) {
    const { data: roles } = await admin
      .from('role_assignments')
      .select('role')
      .eq('user_id', userRes.user.id)
      .is('revoked_at', null);
    const roleSet = new Set((roles ?? []).map((r: { role: string }) => r.role));
    if (roleSet.has('admin') || roleSet.has('super_admin')) {
      permitted = true;
    } else if (roleSet.has('reviewer') && doc.application_id) {
      const { data: app } = await admin
        .from('applications')
        .select('assigned_reviewer_id')
        .eq('id', doc.application_id)
        .single();
      permitted = app?.assigned_reviewer_id === userRes.user.id;
    }
  }

  if (!permitted) {
    return Response.json({ error: 'Forbidden' }, { status: 403, headers: corsHeaders });
  }

  const { data: signed, error: signErr } = await admin.storage
    .from(doc.storage_bucket)
    .createSignedUrl(doc.storage_path, 300);
  if (signErr || !signed?.signedUrl) {
    return Response.json({ error: 'Signed URL unavailable' }, { status: 500, headers: corsHeaders });
  }

  await admin.from('audit_events').insert({
    actor_id: userRes.user.id,
    action: 'document.link_issued',
    target_type: 'document',
    target_id: doc.id,
    metadata: { ttl_seconds: 300, original_name: doc.original_name },
  });

  return Response.json({ url: signed.signedUrl, expiresIn: 300 }, { headers: corsHeaders });
});
