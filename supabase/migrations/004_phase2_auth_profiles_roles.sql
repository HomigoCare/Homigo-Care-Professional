-- =====================================================================
-- HOMIGO CARE — Migration 004 (Phase 2 / R1a: Accounts, Roles, Profiles)
-- Run in Supabase Dashboard > SQL Editor AFTER 001 and 002.
-- Default posture: DENY BY DEFAULT (RLS enabled on every table).
-- =====================================================================

create extension if not exists pgcrypto;

-- 1. Role helper enum-like check values
--    Allowed roles: 'applicant', 'reviewer', 'admin', 'super_admin', 'auditor'

create table if not exists public.role_assignments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null check (role in ('applicant', 'reviewer', 'admin', 'super_admin', 'auditor')),
  scope text not null default 'global' check (char_length(scope) between 2 and 64),
  granted_by uuid references auth.users (id) on delete set null,
  reason text not null default '' check (char_length(reason) <= 500),
  expires_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists role_assignments_user_idx on public.role_assignments (user_id);

-- Security-definer role check (prevents RLS recursion & keeps search_path locked)
create or replace function public.has_role(target_uid uuid, role_name text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.role_assignments ra
    where ra.user_id = target_uid
      and ra.role = role_name
      and ra.revoked_at is null
      and (ra.expires_at is null or ra.expires_at > now())
  );
$$;

revoke all on function public.has_role(uuid, text) from public;
grant execute on function public.has_role(uuid, text) to authenticated;

create or replace function public.is_staff(target_uid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.role_assignments ra
    where ra.user_id = target_uid
      and ra.role in ('reviewer', 'admin', 'super_admin', 'auditor')
      and ra.revoked_at is null
      and (ra.expires_at is null or ra.expires_at > now())
  );
$$;

revoke all on function public.is_staff(uuid) from public;
grant execute on function public.is_staff(uuid) to authenticated;

-- 2. Profiles table (1:1 with auth.users; verified fields immutable by owner)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '' check (char_length(full_name) <= 120),
  phone text check (phone is null or char_length(phone) <= 24),
  pathway text not null default 'student' check (pathway in ('student', 'nursing', 'doctor', 'allied', 'core_team')),
  province text not null default 'Islamabad Capital Territory',
  city text not null default 'Islamabad',
  zone text not null default '',
  preferred_lang text not null default 'en' check (preferred_lang in ('en', 'ur')),
  date_of_birth date,
  bio text not null default '' check (char_length(bio) <= 800),
  -- Server-controlled verification columns (locked from owner edits by trigger below)
  is_identity_verified boolean not null default false,
  is_education_verified boolean not null default false,
  is_registration_verified boolean not null default false,
  is_experience_verified boolean not null default false,
  membership_status text not null default 'none' check (membership_status in ('none', 'pending', 'active', 'suspended', 'revoked')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Prevent profile owners from tampering with server-verified columns
create or replace function public.protect_profile_verified_fields()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() = old.id and not (public.has_role(auth.uid(), 'admin') or public.has_role(auth.uid(), 'super_admin')) then
    if new.is_identity_verified is distinct from old.is_identity_verified
      or new.is_education_verified is distinct from old.is_education_verified
      or new.is_registration_verified is distinct from old.is_registration_verified
      or new.is_experience_verified is distinct from old.is_experience_verified
      or new.membership_status is distinct from old.membership_status then
      raise exception 'Verified and membership fields can only be updated by authorised reviewers.';
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_protect_profile_verified on public.profiles;
create trigger trg_protect_profile_verified
  before update on public.profiles
  for each row execute function public.protect_profile_verified_fields();

-- Auto-create profile row + default applicant role when a new auth user signs up
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, preferred_lang)
  values (
    new.id,
    coalesce(left(new.raw_user_meta_data ->> 'full_name', 120), ''),
    case when (new.raw_user_meta_data ->> 'preferred_lang') = 'ur' then 'ur' else 'en' end
  )
  on conflict (id) do nothing;

  insert into public.role_assignments (user_id, role, scope, reason)
  values (new.id, 'applicant', 'self', 'Auto-assigned on account creation')
  on conflict do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

-- 3. Applications (draft autosave + pathway-specific JSON data)
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  pathway text not null check (pathway in ('student', 'nursing', 'doctor', 'allied', 'core_team')),
  status text not null default 'draft' check (status in ('draft', 'submitted', 'under_review', 'info_requested', 'approved', 'rejected', 'withdrawn')),
  reference_code text not null unique check (reference_code ~ '^HC-APP-[A-Z0-9]{6,10}$'),
  step_data jsonb not null default '{}'::jsonb,
  completion_pct integer not null default 0 check (completion_pct between 0 and 100),
  assigned_reviewer_id uuid references auth.users (id) on delete set null,
  submitted_at timestamptz,
  decided_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists applications_user_idx on public.applications (user_id);
create index if not exists applications_status_idx on public.applications (status);
create index if not exists applications_reviewer_idx on public.applications (assigned_reviewer_id);

-- Lock status transitions from direct owner edits (only draft/withdrawn allowed directly; submit/review via Edge Function)
create or replace function public.protect_application_status()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() = old.user_id and not public.is_staff(auth.uid()) then
    if new.status is distinct from old.status and not (old.status = 'draft' and new.status = 'withdrawn') then
      raise exception 'Application status transitions must be processed by the server workflow.';
    end if;
    if new.assigned_reviewer_id is distinct from old.assigned_reviewer_id then
      raise exception 'Reviewer assignment is restricted to administrators.';
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_protect_application_status on public.applications;
create trigger trg_protect_application_status
  before update on public.applications
  for each row execute function public.protect_application_status();

-- 4. Privacy & visibility consents
create table if not exists public.profile_consents (
  user_id uuid primary key references auth.users (id) on delete cascade,
  show_in_future_directory boolean not null default false,
  show_city_only boolean not null default true,
  allow_email_updates boolean not null default false,
  allow_sms_updates boolean not null default false,
  updated_at timestamptz not null default now()
);

-- 5. Data Subject Requests (P05: export, correction, account deletion)
create table if not exists public.data_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  request_type text not null check (request_type in ('export', 'correction', 'deletion')),
  notes text not null default '' check (char_length(notes) <= 1000),
  status text not null default 'open' check (status in ('open', 'in_progress', 'completed', 'declined')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists data_requests_user_idx on public.data_requests (user_id);

-- 6. Immutable Append-Only Audit Log
create table if not exists public.audit_events (
  id bigserial primary key,
  actor_id uuid references auth.users (id) on delete set null,
  action text not null check (char_length(action) between 2 and 80),
  target_type text not null check (char_length(target_type) between 2 and 64),
  target_id text not null default '' check (char_length(target_id) <= 128),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists audit_events_created_idx on public.audit_events (created_at desc);

-- =====================================================================
-- Row-Level Security (Deny by Default)
-- =====================================================================
alter table public.role_assignments enable row level security;
alter table public.profiles enable row level security;
alter table public.applications enable row level security;
alter table public.profile_consents enable row level security;
alter table public.data_requests enable row level security;
alter table public.audit_events enable row level security;

-- role_assignments: users see own roles; admins/super_admins see all; ONLY service_role/Edge Function mutates
drop policy if exists "ra_read_own_or_admin" on public.role_assignments;
create policy "ra_read_own_or_admin" on public.role_assignments
  for select to authenticated
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin') or public.has_role(auth.uid(), 'super_admin') or public.has_role(auth.uid(), 'auditor'));

-- profiles
drop policy if exists "profiles_select_own_or_staff" on public.profiles;
create policy "profiles_select_own_or_staff" on public.profiles
  for select to authenticated
  using (
    auth.uid() = id
    or public.has_role(auth.uid(), 'admin')
    or public.has_role(auth.uid(), 'super_admin')
    or exists (
      select 1 from public.applications a
      where a.user_id = profiles.id and a.assigned_reviewer_id = auth.uid()
    )
  );

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- applications
drop policy if exists "apps_select_own_or_assigned_or_admin" on public.applications;
create policy "apps_select_own_or_assigned_or_admin" on public.applications
  for select to authenticated
  using (
    auth.uid() = user_id
    or assigned_reviewer_id = auth.uid()
    or public.has_role(auth.uid(), 'admin')
    or public.has_role(auth.uid(), 'super_admin')
  );

drop policy if exists "apps_insert_own_draft" on public.applications;
create policy "apps_insert_own_draft" on public.applications
  for insert to authenticated
  with check (auth.uid() = user_id and status = 'draft');

drop policy if exists "apps_update_own_draft" on public.applications;
create policy "apps_update_own_draft" on public.applications
  for update to authenticated
  using (auth.uid() = user_id and status in ('draft', 'info_requested'))
  with check (auth.uid() = user_id);

-- profile_consents
drop policy if exists "consents_rw_own" on public.profile_consents;
create policy "consents_rw_own" on public.profile_consents
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- data_requests
drop policy if exists "data_requests_select_own_or_admin" on public.data_requests;
create policy "data_requests_select_own_or_admin" on public.data_requests
  for select to authenticated
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin') or public.has_role(auth.uid(), 'super_admin'));

drop policy if exists "data_requests_insert_own" on public.data_requests;
create policy "data_requests_insert_own" on public.data_requests
  for insert to authenticated
  with check (auth.uid() = user_id and status = 'open');

-- audit_events: read-only for admin/super_admin/auditor; NO client insert/update/delete
drop policy if exists "audit_read_staff" on public.audit_events;
create policy "audit_read_staff" on public.audit_events
  for select to authenticated
  using (
    public.has_role(auth.uid(), 'admin')
    or public.has_role(auth.uid(), 'super_admin')
    or public.has_role(auth.uid(), 'auditor')
  );
