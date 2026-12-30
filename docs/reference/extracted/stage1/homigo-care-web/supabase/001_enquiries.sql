create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique check (char_length(reference) <= 20),
  kind text not null check (kind in ('interest','general','student','professional','institution','support')),
  name text not null check (char_length(name) between 2 and 100),
  contact text not null check (char_length(contact) between 5 and 150),
  message text not null default '' check (char_length(message) <= 2000),
  consent boolean not null check (consent),
  status text not null default 'new',
  created_at timestamptz not null default now()
);
alter table public.enquiries enable row level security;
revoke all on public.enquiries from anon, authenticated;
grant insert (reference, kind, name, contact, message, consent) on public.enquiries to anon, authenticated;
-- Visitors can only add. Nobody can read through the website.
create policy "public can submit" on public.enquiries for insert to anon, authenticated with check (true);
