-- =====================================================================
-- HOMIGO CARE — Migration 005 (Phase 3 / R1b: Document Vault, Reviews,
-- Notifications & Feature Flags)
-- Run in Supabase Dashboard > SQL Editor AFTER 004.
-- NOTE: Before accepting REAL personal IDs/CNICs, verify Paid Supabase
-- plan (daily backups + >50 MB uploads) and Pakistani legal review.
-- =====================================================================

-- 1. Documents metadata (actual files live strictly in PRIVATE Storage buckets!)
create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  application_id uuid references public.applications (id) on delete set null,
  doc_category text not null check (doc_category in (
    'identity_cnic',
    'academic_transcript',
    'degree_certificate',
    'registration_licence',
    'experience_letter',
    'student_id',
    'cv_resume',
    'student_video',
    'other'
  )),
  original_name text not null check (char_length(original_name) between 1 and 180),
  storage_bucket text not null default 'private-documents' check (storage_bucket in ('private-documents', 'private-videos')),
  storage_path text not null unique check (char_length(storage_path) between 5 and 300),
  mime_type text not null check (char_length(mime_type) between 3 and 100),
  size_bytes bigint not null check (size_bytes > 0 and size_bytes <= 52428800),
  sha256_hex text not null default '' check (sha256_hex = '' or sha256_hex ~ '^[a-f0-9]{64}$'),
  version integer not null default 1 check (version >= 1),
  expiry_date date,
  scan_status text not null default 'pending' check (scan_status in ('pending', 'clean', 'flagged')),
  verification_status text not null default 'pending' check (verification_status in ('pending', 'verified', 'rejected', 'resubmit_required')),
  reviewer_note text not null default '' check (char_length(reviewer_note) <= 800),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists documents_user_idx on public.documents (user_id);
create index if not exists documents_app_idx on public.documents (application_id);

-- 2. Immutable Document Version History
create table if not exists public.document_versions (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references public.documents (id) on delete cascade,
  version integer not null,
  storage_path text not null,
  sha256_hex text not null default '',
  size_bytes bigint not null,
  uploaded_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

-- 3. Separate Per-Claim Verifications (Identity, Education, Registration, Experience)
create table if not exists public.verifications (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications (id) on delete cascade,
  claim_type text not null check (claim_type in ('identity', 'education', 'registration', 'experience')),
  status text not null default 'pending' check (status in ('pending', 'verified', 'rejected', 'needs_info', 'not_applicable')),
  reviewer_id uuid references auth.users (id) on delete set null,
  decision_note text not null default '' check (char_length(decision_note) <= 1000),
  decided_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (application_id, claim_type)
);

create index if not exists verifications_app_idx on public.verifications (application_id);

-- 4. In-App Notifications
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 160),
  body text not null check (char_length(body) between 1 and 600),
  tone text not null default 'info' check (tone in ('info', 'success', 'warning', 'error')),
  link_path text not null default '/portal' check (link_path ~ '^/[a-z0-9/_-]*$'),
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists notifications_user_idx on public.notifications (user_id, created_at desc);

-- 5. Module Feature Flags (Admin-controlled, locked OFF for future phases)
create table if not exists public.module_flags (
  key text primary key check (key ~ '^[a-z0-9_]{3,48}$'),
  label text not null,
  enabled boolean not null default false,
  description text not null default '',
  updated_by uuid references auth.users (id) on delete set null,
  updated_at timestamptz not null default now()
);

insert into public.module_flags (key, label, enabled, description) values
  ('portal_accounts', 'Member Portal Accounts', true, 'Allows Phase 2 account sign-up and profile drafting.'),
  ('document_vault_uploads', 'Private Document Uploads', true, 'Allows uploads into private Supabase Storage buckets.'),
  ('student_video_upload', 'Student 1-min Video Screening', false, 'Phase 4: keep off until paid storage plan & decision #2 are approved.'),
  ('public_member_directory', 'Public Member Directory', false, 'Phase 6: locked until 50 consenting approved members.'),
  ('patient_bookings_live', 'Patient Bookings Marketplace', false, 'Strictly excluded from recruitment website scope.')
on conflict (key) do nothing;

-- =====================================================================
-- Row-Level Security (Deny by Default)
-- =====================================================================
alter table public.documents enable row level security;
alter table public.document_versions enable row level security;
alter table public.verifications enable row level security;
alter table public.notifications enable row level security;
alter table public.module_flags enable row level security;

-- documents: owner or assigned reviewer or admin
drop policy if exists "docs_select_own_or_assigned_or_admin" on public.documents;
create policy "docs_select_own_or_assigned_or_admin" on public.documents
  for select to authenticated
  using (
    auth.uid() = user_id
    or public.has_role(auth.uid(), 'admin')
    or public.has_role(auth.uid(), 'super_admin')
    or exists (
      select 1 from public.applications a
      where a.id = documents.application_id and a.assigned_reviewer_id = auth.uid()
    )
  );

drop policy if exists "docs_insert_own_pending" on public.documents;
create policy "docs_insert_own_pending" on public.documents
  for insert to authenticated
  with check (
    auth.uid() = user_id
    and scan_status = 'pending'
    and verification_status = 'pending'
    and storage_path like (auth.uid()::text || '/%')
  );

-- document_versions: same read scope as documents
drop policy if exists "doc_versions_select_scoped" on public.document_versions;
create policy "doc_versions_select_scoped" on public.document_versions
  for select to authenticated
  using (
    exists (
      select 1 from public.documents d
      where d.id = document_versions.document_id
        and (
          d.user_id = auth.uid()
          or public.has_role(auth.uid(), 'admin')
          or public.has_role(auth.uid(), 'super_admin')
        )
    )
  );

-- verifications: owner can read own statuses; assigned reviewer/admin reads; mutations via Edge Function ONLY
drop policy if exists "verifications_select_scoped" on public.verifications;
create policy "verifications_select_scoped" on public.verifications
  for select to authenticated
  using (
    public.has_role(auth.uid(), 'admin')
    or public.has_role(auth.uid(), 'super_admin')
    or exists (
      select 1 from public.applications a
      where a.id = verifications.application_id
        and (a.user_id = auth.uid() or a.assigned_reviewer_id = auth.uid())
    )
  );

-- notifications: strictly owner read & mark-read
drop policy if exists "notifications_select_own" on public.notifications;
create policy "notifications_select_own" on public.notifications
  for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists "notifications_update_read_own" on public.notifications;
create policy "notifications_update_read_own" on public.notifications
  for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- module_flags: authenticated can read flags; only super_admin/admin updates
drop policy if exists "flags_read_auth" on public.module_flags;
create policy "flags_read_auth" on public.module_flags
  for select to authenticated
  using (true);

drop policy if exists "flags_update_admin" on public.module_flags;
create policy "flags_update_admin" on public.module_flags
  for update to authenticated
  using (public.has_role(auth.uid(), 'admin') or public.has_role(auth.uid(), 'super_admin'))
  with check (public.has_role(auth.uid(), 'admin') or public.has_role(auth.uid(), 'super_admin'));

-- =====================================================================
-- Private Storage Bucket Policies (Create buckets manually in Dashboard
-- with PUBLIC = OFF, names: 'private-documents' and 'private-videos')
-- =====================================================================
-- Once buckets exist, run these policies:
--
-- create policy "priv_docs_owner_insert" on storage.objects
--   for insert to authenticated
--   with check (
--     bucket_id in ('private-documents', 'private-videos')
--     and (storage.foldername(name))[1] = auth.uid()::text
--   );
--
-- create policy "priv_docs_owner_select" on storage.objects
--   for select to authenticated
--   using (
--     bucket_id in ('private-documents', 'private-videos')
--     and (storage.foldername(name))[1] = auth.uid()::text
--   );
