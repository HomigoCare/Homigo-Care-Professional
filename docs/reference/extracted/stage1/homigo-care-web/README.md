# HOMIGO CARE website: stage 1
1. Create a project at supabase.com. SQL Editor: run `supabase/001_enquiries.sql`.
2. `cp .env.example .env` and add the Project URL and anon (publishable) key. Never put the service_role key here.
3. `npm install && npm run dev` (Node 20+, works in Termux).
4. Deploy on Cloudflare Pages: build `npm run build`, output `dist`, add the two VITE_ variables.
Submissions appear in Supabase > Table Editor > enquiries.
Before launch: legal review of Privacy/Terms, Urdu review, spam protection (e.g. Turnstile), official SVG logo.
Next stage: accounts, roles and profiles.
