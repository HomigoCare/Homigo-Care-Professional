import { supabase, isSupabaseConfigured } from './supabase';
import {
  EMPTY_PROFILE_DRAFT,
  calculateProfileCompletion,
  computeFileSha256,
  generateApplicationReference,
  validateDocumentFile,
  type ApplicationStatus,
  type ClaimStatus,
  type ClaimType,
  type DocumentCategory,
  type ProfileDraft,
  type UserRole,
} from './portalLogic';

const DRAFT_KEY = 'hc_portal_draft_v1';
const DOC_QUEUE_KEY = 'hc_portal_doc_queue_meta_v1';

export type ConnectorState = 'live' | 'needs_migration' | 'needs_auth' | 'offline' | 'not_configured';

export interface StoredDraftEnvelope {
  draft: ProfileDraft;
  savedAt: string;
  syncedToServer: boolean;
  applicationId?: string;
  referenceCode: string;
  status: ApplicationStatus;
}

export interface DocumentRecord {
  id: string;
  docCategory: DocumentCategory;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  sha256Hex: string;
  expiryDate: string | null;
  version: number;
  scanStatus: 'pending' | 'clean' | 'flagged';
  verificationStatus: 'pending' | 'verified' | 'rejected' | 'resubmit_required';
  storagePath: string;
  syncedToBucket: boolean;
  createdAt: string;
}

export interface VerificationClaim {
  claimType: ClaimType;
  status: ClaimStatus;
  decisionNote: string;
  decidedAt: string | null;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  tone: 'info' | 'success' | 'warning' | 'error';
  linkPath: string;
  readAt: string | null;
  createdAt: string;
}

export interface ModuleFlag {
  key: string;
  label: string;
  enabled: boolean;
  description: string;
}

export interface AuditEventRow {
  id: number;
  actorId: string | null;
  action: string;
  targetType: string;
  targetId: string;
  metadata: Record<string, unknown>;
  createdAt: string;
}

export interface AdminApplicationRow {
  id: string;
  userId: string;
  referenceCode: string;
  pathway: ProfileDraft['pathway'];
  status: ApplicationStatus;
  completionPct: number;
  assignedReviewerId: string | null;
  submittedAt: string | null;
  updatedAt: string;
  stepData: Partial<ProfileDraft>;
}

function isMissingTableError(err: { code?: string; message?: string } | null | undefined): boolean {
  if (!err) return false;
  return err.code === 'PGRST205' || /Could not find the table/i.test(err.message ?? '') || /does not exist/i.test(err.message ?? '');
}

export function loadLocalDraft(): StoredDraftEnvelope {
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredDraftEnvelope>;
      if (parsed.draft && typeof parsed.draft === 'object') {
        return {
          draft: { ...EMPTY_PROFILE_DRAFT, ...parsed.draft },
          savedAt: typeof parsed.savedAt === 'string' ? parsed.savedAt : new Date().toISOString(),
          syncedToServer: Boolean(parsed.syncedToServer),
          applicationId: parsed.applicationId,
          referenceCode: typeof parsed.referenceCode === 'string' ? parsed.referenceCode : generateApplicationReference(),
          status: (parsed.status as ApplicationStatus) || 'draft',
        };
      }
    }
  } catch {
    // Ignore storage read errors.
  }
  return {
    draft: { ...EMPTY_PROFILE_DRAFT },
    savedAt: '',
    syncedToServer: false,
    referenceCode: generateApplicationReference(),
    status: 'draft',
  };
}

export function saveLocalDraft(envelope: StoredDraftEnvelope): void {
  try {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(envelope));
  } catch {
    // Ignore quota/privacy-mode errors.
  }
}

export function loadLocalDocMeta(): DocumentRecord[] {
  try {
    const raw = window.localStorage.getItem(DOC_QUEUE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalDocMeta(list: DocumentRecord[]): void {
  try {
    window.localStorage.setItem(DOC_QUEUE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage errors.
  }
}

export async function probePhaseTables(): Promise<{
  phase2Ready: boolean;
  phase3Ready: boolean;
  authConfigured: boolean;
}> {
  if (!isSupabaseConfigured || !supabase) {
    return { phase2Ready: false, phase3Ready: false, authConfigured: false };
  }
  const isTableReady = (res: {
    error: { code?: string; message?: string } | null;
    status?: number;
  }): boolean => {
    const status = typeof res.status === 'number' ? res.status : 0;
    if (status === 404 || status === 0) return false;
    if (isMissingTableError(res.error)) return false;
    if (res.error) return res.error.code === '42501';
    return status >= 200 && status < 300;
  };
  try {
    const [p2, p3] = await Promise.all([
      supabase.from('profiles').select('id').limit(1),
      supabase.from('documents').select('id').limit(1),
    ]);
    return {
      authConfigured: true,
      phase2Ready: isTableReady(p2),
      phase3Ready: isTableReady(p3),
    };
  } catch {
    return { phase2Ready: false, phase3Ready: false, authConfigured: true };
  }
}

export async function fetchUserRoles(userId: string): Promise<{ roles: UserRole[]; state: ConnectorState }> {
  if (!supabase) return { roles: ['applicant'], state: 'not_configured' };
  const { data, error } = await supabase
    .from('role_assignments')
    .select('role, revoked_at, expires_at')
    .eq('user_id', userId);
  if (error) {
    if (isMissingTableError(error)) return { roles: ['applicant'], state: 'needs_migration' };
    return { roles: ['applicant'], state: 'offline' };
  }
  const now = Date.now();
  const active = (data ?? [])
    .filter((r) => !r.revoked_at && (!r.expires_at || new Date(r.expires_at).getTime() > now))
    .map((r) => r.role as UserRole);
  return { roles: active.length > 0 ? active : ['applicant'], state: 'live' };
}

export async function syncDraftToSupabase(
  userId: string,
  envelope: StoredDraftEnvelope,
): Promise<{ state: ConnectorState; envelope: StoredDraftEnvelope; error?: string }> {
  if (!supabase) return { state: 'not_configured', envelope };
  if (typeof navigator !== 'undefined' && !navigator.onLine) return { state: 'offline', envelope };

  const completion = calculateProfileCompletion(envelope.draft);
  const profilePayload = {
    id: userId,
    full_name: envelope.draft.fullName.trim(),
    phone: envelope.draft.phone.trim() || null,
    pathway: envelope.draft.pathway,
    province: envelope.draft.province,
    city: envelope.draft.city,
    zone: envelope.draft.zone,
    date_of_birth: envelope.draft.dateOfBirth || null,
    bio: envelope.draft.bio.trim(),
  };

  const { error: profErr } = await supabase.from('profiles').update(profilePayload).eq('id', userId);
  if (profErr) {
    if (isMissingTableError(profErr)) return { state: 'needs_migration', envelope };
    return { state: 'offline', envelope, error: profErr.message };
  }

  let applicationId = envelope.applicationId;
  if (!applicationId) {
    const { data: existing } = await supabase
      .from('applications')
      .select('id, reference_code, status')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    if (existing) {
      applicationId = existing.id;
    }
  }

  if (applicationId) {
    const { error: updErr } = await supabase
      .from('applications')
      .update({
        pathway: envelope.draft.pathway,
        step_data: envelope.draft,
        completion_pct: completion.pct,
      })
      .eq('id', applicationId);
    if (updErr) return { state: 'offline', envelope, error: updErr.message };
  } else {
    const { data: ins, error: insErr } = await supabase
      .from('applications')
      .insert({
        user_id: userId,
        pathway: envelope.draft.pathway,
        status: 'draft',
        reference_code: envelope.referenceCode,
        step_data: envelope.draft,
        completion_pct: completion.pct,
      })
      .select('id')
      .single();
    if (insErr) {
      if (isMissingTableError(insErr)) return { state: 'needs_migration', envelope };
      return { state: 'offline', envelope, error: insErr.message };
    }
    applicationId = ins.id;
  }

  const next: StoredDraftEnvelope = {
    ...envelope,
    applicationId,
    savedAt: new Date().toISOString(),
    syncedToServer: true,
  };
  saveLocalDraft(next);
  return { state: 'live', envelope: next };
}

export async function loadRemoteApplication(userId: string): Promise<{
  state: ConnectorState;
  envelope: StoredDraftEnvelope | null;
  claims: VerificationClaim[];
}> {
  if (!supabase) return { state: 'not_configured', envelope: null, claims: [] };
  const { data: app, error } = await supabase
    .from('applications')
    .select('id, reference_code, pathway, status, step_data, updated_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) {
    if (isMissingTableError(error)) return { state: 'needs_migration', envelope: null, claims: [] };
    return { state: 'offline', envelope: null, claims: [] };
  }
  if (!app) return { state: 'live', envelope: null, claims: [] };

  const { data: claimsData } = await supabase
    .from('verifications')
    .select('claim_type, status, decision_note, decided_at')
    .eq('application_id', app.id);

  const claims: VerificationClaim[] = (claimsData ?? []).map((c) => ({
    claimType: c.claim_type as ClaimType,
    status: c.status as ClaimStatus,
    decisionNote: c.decision_note ?? '',
    decidedAt: c.decided_at ?? null,
  }));

  const env: StoredDraftEnvelope = {
    draft: { ...EMPTY_PROFILE_DRAFT, ...(app.step_data as Partial<ProfileDraft>), pathway: app.pathway },
    savedAt: app.updated_at,
    syncedToServer: true,
    applicationId: app.id,
    referenceCode: app.reference_code,
    status: app.status as ApplicationStatus,
  };
  saveLocalDraft(env);
  return { state: 'live', envelope: env, claims };
}

export async function submitApplicationViaEdge(applicationId: string): Promise<{
  ok: boolean;
  needsConnector?: boolean;
  error?: string;
  reference?: string;
}> {
  if (!supabase) return { ok: false, needsConnector: true, error: 'Supabase not configured' };
  const { data, error } = await supabase.functions.invoke('submit-application', {
    body: { applicationId },
  });
  if (error) {
    return { ok: false, needsConnector: true, error: error.message };
  }
  return { ok: true, reference: data?.reference };
}

export async function prepareAndUploadDocument(params: {
  file: File;
  category: DocumentCategory;
  expiryDate: string;
  userId: string | null;
  applicationId?: string;
}): Promise<{ ok: boolean; record?: DocumentRecord; error?: string; connectorPending?: boolean }> {
  const check = validateDocumentFile({
    name: params.file.name,
    size: params.file.size,
    mimeType: params.file.type,
    category: params.category,
  });
  if (!check.ok || !check.sanitizedName) {
    return { ok: false, error: check.error ?? 'invalid_file' };
  }

  const sha256Hex = await computeFileSha256(params.file);
  const bucket = params.category === 'student_video' ? 'private-videos' : 'private-documents';
  const safePath = `${params.userId ?? 'pending-auth'}/${params.category}/${Date.now()}-${check.sanitizedName}`;

  const localRecord: DocumentRecord = {
    id: crypto.randomUUID(),
    docCategory: params.category,
    originalName: check.sanitizedName,
    mimeType: params.file.type || 'application/octet-stream',
    sizeBytes: params.file.size,
    sha256Hex,
    expiryDate: params.expiryDate || null,
    version: 1,
    scanStatus: 'pending',
    verificationStatus: 'pending',
    storagePath: safePath,
    syncedToBucket: false,
    createdAt: new Date().toISOString(),
  };

  if (!supabase || !params.userId) {
    // Store metadata only (NEVER raw file content in localStorage!)
    const updated = [localRecord, ...loadLocalDocMeta()].slice(0, 20);
    saveLocalDocMeta(updated);
    return { ok: true, record: localRecord, connectorPending: true };
  }

  const { error: upErr } = await supabase.storage.from(bucket).upload(safePath, params.file, {
    contentType: localRecord.mimeType,
    upsert: false,
  });
  if (upErr) {
    const updated = [localRecord, ...loadLocalDocMeta()].slice(0, 20);
    saveLocalDocMeta(updated);
    return { ok: true, record: localRecord, connectorPending: true, error: upErr.message };
  }

  const { data: inserted, error: dbErr } = await supabase
    .from('documents')
    .insert({
      user_id: params.userId,
      application_id: params.applicationId ?? null,
      doc_category: params.category,
      original_name: localRecord.originalName,
      storage_bucket: bucket,
      storage_path: safePath,
      mime_type: localRecord.mimeType,
      size_bytes: localRecord.sizeBytes,
      sha256_hex: sha256Hex,
      expiry_date: params.expiryDate || null,
      scan_status: 'pending',
      verification_status: 'pending',
    })
    .select('id, created_at')
    .single();

  if (dbErr) {
    return { ok: false, error: dbErr.message, connectorPending: isMissingTableError(dbErr) };
  }

  return {
    ok: true,
    record: { ...localRecord, id: inserted.id, createdAt: inserted.created_at, syncedToBucket: true },
  };
}

export async function fetchMyDocuments(userId: string): Promise<{ docs: DocumentRecord[]; state: ConnectorState }> {
  if (!supabase) return { docs: loadLocalDocMeta(), state: 'not_configured' };
  const { data, error } = await supabase
    .from('documents')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) {
    if (isMissingTableError(error)) return { docs: loadLocalDocMeta(), state: 'needs_migration' };
    return { docs: loadLocalDocMeta(), state: 'offline' };
  }
  const docs: DocumentRecord[] = (data ?? []).map((d) => ({
    id: d.id,
    docCategory: d.doc_category as DocumentCategory,
    originalName: d.original_name,
    mimeType: d.mime_type,
    sizeBytes: Number(d.size_bytes),
    sha256Hex: d.sha256_hex ?? '',
    expiryDate: d.expiry_date ?? null,
    version: Number(d.version ?? 1),
    scanStatus: d.scan_status,
    verificationStatus: d.verification_status,
    storagePath: d.storage_path,
    syncedToBucket: true,
    createdAt: d.created_at,
  }));
  return { docs, state: 'live' };
}

export async function requestSignedDocumentLink(documentId: string): Promise<{ url?: string; error?: string }> {
  if (!supabase) return { error: 'Supabase not configured' };
  const { data, error } = await supabase.functions.invoke('get-document-link', { body: { documentId } });
  if (error || !data?.url) return { error: error?.message ?? 'Signed link unavailable' };
  return { url: data.url };
}

export async function fetchNotifications(userId: string): Promise<{ items: NotificationItem[]; state: ConnectorState }> {
  if (!supabase) return { items: [], state: 'not_configured' };
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(30);
  if (error) {
    return { items: [], state: isMissingTableError(error) ? 'needs_migration' : 'offline' };
  }
  return {
    state: 'live',
    items: (data ?? []).map((n) => ({
      id: n.id,
      title: n.title,
      body: n.body,
      tone: n.tone,
      linkPath: n.link_path,
      readAt: n.read_at,
      createdAt: n.created_at,
    })),
  };
}

export async function markNotificationRead(id: string): Promise<void> {
  if (!supabase) return;
  await supabase.from('notifications').update({ read_at: new Date().toISOString() }).eq('id', id);
}

export async function createDataRequest(userId: string, requestType: 'export' | 'correction' | 'deletion', notes: string): Promise<{ ok: boolean; needsMigration?: boolean; error?: string }> {
  if (!supabase) return { ok: false, needsMigration: true, error: 'Supabase not configured' };
  const { error } = await supabase.from('data_requests').insert({
    user_id: userId,
    request_type: requestType,
    notes: notes.trim().slice(0, 1000),
  });
  if (error) {
    return { ok: false, needsMigration: isMissingTableError(error), error: error.message };
  }
  return { ok: true };
}

export async function fetchAdminQueue(): Promise<{ rows: AdminApplicationRow[]; state: ConnectorState }> {
  if (!supabase) return { rows: [], state: 'not_configured' };
  const { data, error } = await supabase
    .from('applications')
    .select('id, user_id, reference_code, pathway, status, completion_pct, assigned_reviewer_id, submitted_at, updated_at, step_data')
    .order('updated_at', { ascending: false })
    .limit(100);
  if (error) return { rows: [], state: isMissingTableError(error) ? 'needs_migration' : 'offline' };
  return {
    state: 'live',
    rows: (data ?? []).map((a) => ({
      id: a.id,
      userId: a.user_id,
      referenceCode: a.reference_code,
      pathway: a.pathway,
      status: a.status as ApplicationStatus,
      completionPct: a.completion_pct,
      assignedReviewerId: a.assigned_reviewer_id,
      submittedAt: a.submitted_at,
      updatedAt: a.updated_at,
      stepData: (a.step_data ?? {}) as Partial<ProfileDraft>,
    })),
  };
}

export async function submitClaimVerification(params: {
  applicationId: string;
  claimType: ClaimType;
  status: ClaimStatus;
  note: string;
}): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false, error: 'Supabase not configured' };
  const { error } = await supabase.functions.invoke('set-verification', { body: params });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function grantRoleViaEdge(params: {
  userId: string;
  role: UserRole;
  scope: string;
  reason: string;
}): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false, error: 'Supabase not configured' };
  const { error } = await supabase.functions.invoke('grant-role', { body: params });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function fetchAuditEvents(): Promise<{ events: AuditEventRow[]; state: ConnectorState }> {
  if (!supabase) return { events: [], state: 'not_configured' };
  const { data, error } = await supabase
    .from('audit_events')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(100);
  if (error) return { events: [], state: isMissingTableError(error) ? 'needs_migration' : 'offline' };
  return {
    state: 'live',
    events: (data ?? []).map((e) => ({
      id: e.id,
      actorId: e.actor_id,
      action: e.action,
      targetType: e.target_type,
      targetId: e.target_id,
      metadata: (e.metadata ?? {}) as Record<string, unknown>,
      createdAt: e.created_at,
    })),
  };
}

export async function fetchModuleFlags(): Promise<{ flags: ModuleFlag[]; state: ConnectorState }> {
  if (!supabase) return { flags: [], state: 'not_configured' };
  const { data, error } = await supabase.from('module_flags').select('*').order('key');
  if (error) return { flags: [], state: isMissingTableError(error) ? 'needs_migration' : 'offline' };
  return {
    state: 'live',
    flags: (data ?? []).map((f) => ({
      key: f.key,
      label: f.label,
      enabled: Boolean(f.enabled),
      description: f.description ?? '',
    })),
  };
}

export async function toggleModuleFlag(key: string, enabled: boolean): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false, error: 'Supabase not configured' };
  const { error } = await supabase.from('module_flags').update({ enabled }).eq('key', key);
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}
