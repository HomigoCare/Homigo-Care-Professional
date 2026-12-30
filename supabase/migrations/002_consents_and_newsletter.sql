-- =====================================================================
-- HOMIGO CARE — Migration 002: Policy Consents & Analytics Preferences
-- Run AFTER 001_enquiries.sql in Supabase SQL Editor.
-- Append-only consent ledger (never overwritten or silently deleted).
-- =====================================================================

create table if not exists public.policy_consents (
  id uuid primary key default gen_random_uuid(),
  subject_ref text not null
    check (char_length(trim(subject_ref)) between 4 and 80),
  policy_key text not null
    check (policy_key in ('privacy', 'terms', 'cookies_analytics', 'contact', 'family_updates')),
  policy_version text not null
    check (char_length(trim(policy_version)) between 1 and 40),
  granted boolean not null,
  locale text not null default 'en'
    check (locale in ('en', 'ur')),
  created_at timestamptz not null default now()
);

create index if not exists policy_consents_subject_idx
  on public.policy_consents (subject_ref, policy_key, created_at desc);

alter table public.policy_consents enable row level security;
revoke all on public.policy_consents from anon, authenticated;

grant insert (subject_ref, policy_key, policy_version, granted, locale)
  on public.policy_consents to anon, authenticated;

drop policy if exists "public_insert_consents_only" on public.policy_consents;

create policy "public_insert_consents_only"
  on public.policy_consents
  for insert
  to anon, authenticated
  with check (char_length(trim(subject_ref)) between 4 and 80);

-- Newsletter opt-in (optional; used from R0/R3)
create table if not exists public.newsletter_subscriptions (
  id uuid primary key default gen_random_uuid(),
  email text not null unique
    check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 254),
  locale text not null default 'en'
    check (locale in ('en', 'ur')),
  policy_version text not null default 'draft-2026-12',
  consent boolean not null check (consent = true),
  status text not null default 'active'
    check (status in ('active', 'unsubscribed')),
  created_at timestamptz not null default now()
);

alter table public.newsletter_subscriptions enable row level security;
revoke all on public.newsletter_subscriptions from anon, authenticated;

grant insert (email, locale, policy_version, consent)
  on public.newsletter_subscriptions to anon, authenticated;

drop policy if exists "public_insert_newsletter_only" on public.newsletter_subscriptions;

create policy "public_insert_newsletter_only"
  on public.newsletter_subscriptions
  for insert
  to anon, authenticated
  with check (consent = true);
