-- =====================================================================
-- HOMIGO CARE — Migration 001: Public Enquiries & Family Interest Table
-- Run this FIRST in Supabase Dashboard -> SQL Editor.
-- Security model: STRICT DENY-BY-DEFAULT Row-Level Security (RLS).
-- Visitors may ONLY insert validated rows. Nobody can read/update/delete
-- rows through the public website (view submissions in Supabase Table
-- Editor or via an authenticated Admin backend in Phase 3).
-- =====================================================================

create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique
    check (reference ~ '^HC-[A-Z0-9]{8}$'),
  kind text not null
    check (kind in (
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
      'confidential'
    )),
  is_confidential boolean not null default false,
  name text not null
    check (char_length(trim(name)) between 2 and 100),
  contact text not null
    check (char_length(trim(contact)) between 5 and 150),
  message text not null default ''
    check (char_length(message) <= 2000),
  locale text not null default 'en'
    check (locale in ('en', 'ur')),
  policy_version text not null default 'draft-2026-12',
  consent boolean not null
    check (consent = true),
  status text not null default 'new'
    check (status in ('new', 'acknowledged', 'in_review', 'closed')),
  created_at timestamptz not null default now(),
  constraint confidential_kind_sync
    check ((kind = 'confidential') = is_confidential)
);

-- Helpful index for oldest-first review queues in Admin Phase 3
create index if not exists enquiries_status_created_idx
  on public.enquiries (status, created_at asc);

create index if not exists enquiries_confidential_idx
  on public.enquiries (is_confidential, created_at desc);

-- Enable Row-Level Security
alter table public.enquiries enable row level security;

-- Lock down all privileges first, then grant ONLY column-scoped INSERT
revoke all on public.enquiries from anon, authenticated;

grant insert (
  reference,
  kind,
  is_confidential,
  name,
  contact,
  message,
  locale,
  policy_version,
  consent
) on public.enquiries to anon, authenticated;

-- Drop & recreate policy cleanly if re-run
drop policy if exists "public_insert_enquiries_only" on public.enquiries;

create policy "public_insert_enquiries_only"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (
    consent = true
    and char_length(trim(name)) between 2 and 100
    and char_length(trim(contact)) between 5 and 150
    and char_length(message) <= 2000
    and (kind = 'confidential') = is_confidential
  );

-- Explicit reminder:
-- NO SELECT, UPDATE, or DELETE policies exist for anon/authenticated.
-- Only Supabase service_role (Dashboard / secure Edge Functions) can read.
