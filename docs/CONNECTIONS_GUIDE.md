# HOMIGO CARE — Real Connections & Deployment Guide

This website is built for **real production connections** (NOT a prototype or mock app). Follow this exact checklist to connect every external service, database, security rule, and deployment host.

---

## Which Backend Is Used? (Important Conflict Notice)
- **Website Backend:** **Supabase** (PostgreSQL, Auth, Private Storage, Edge Functions, Row-Level Security).
- **Hosting:** **Cloudflare Pages** (commercial use allowed on free/paid tiers; Vercel free plan disallows commercial use).
- **Anti-Spam:** **Cloudflare Turnstile** (free, privacy-friendly CAPTCHA alternative).
- **Source Code Sync:** **GitHub** (`https://github.com/HomigoCare/Homigo-Care-Professional.git`).
- **Why NOT Firebase?** Older Blueprints (including V3) mention Firebase, **but `HOMIGO CARE AI Studio Handoff Guide.pdf` (Priority 1) explicitly locks the website stack to Supabase + Vite + React + Cloudflare Pages**. Do not mix Firebase and Supabase in this repo unless you formally reverse that decision.

---

## File-by-File Map: Where to Paste Each Key & File

| Service | Value / Key | Exact Place to Save It | Safe in Browser? |
| --- | --- | --- | --- |
| Supabase | `Project URL` | `.env.local` & Cloudflare Pages Env Vars -> `VITE_SUPABASE_URL` | YES (public) |
| Supabase | `anon` / publishable key | `.env.local` & Cloudflare Pages Env Vars -> `VITE_SUPABASE_ANON_KEY` | YES (protected by RLS) |
| Supabase | `service_role` key | **Supabase Edge Functions Secrets ONLY** (`SUPABASE_SERVICE_ROLE_KEY`) | **NEVER in frontend/Git!** |
| Cloudflare Turnstile | `Site Key` | `.env.local` & Cloudflare Pages Env Vars -> `VITE_TURNSTILE_SITE_KEY` | YES (public) |
| Cloudflare Turnstile | `Secret Key` | **Supabase Edge Functions Secrets ONLY** (`TURNSTILE_SECRET_KEY`) | **NEVER in frontend/Git!** |
| Website URL | `https://homigocare.org` | `.env.local` & Cloudflare Pages Env Vars -> `VITE_APP_URL` and Supabase Secret `ALLOWED_ORIGIN` | YES (public) |
| Edge Function Mode | `true` or `false` | `.env.local` & Cloudflare Pages Env Vars -> `VITE_ENABLE_EDGE_ENQUIRY` (`true` once Edge Function is deployed) | YES (public) |

> **Critical Rule:** Never commit `.env` or `.env.local` to GitHub. Only `.env.example` (with blank values) belongs in Git.

---

## Step 1: Connect Supabase (Database + Security Rules)

1. Go to [supabase.com](https://supabase.com) and create a new project named `homigo-care-prod` (choose the closest region to Pakistan, e.g., **Mumbai `ap-south-1`** or **Singapore `ap-southeast-1`**).
2. Open **SQL Editor** in Supabase Dashboard.
3. Run the migration files **in exact order**:
   - First: paste & run `supabase/migrations/001_enquiries.sql`
   - Second: paste & run `supabase/migrations/002_consents_and_newsletter.sql`
   - *(Do NOT run `003_phase2_auth_profiles_blueprint.sql` yet — that is for Phase 2.)*
4. Copy your project credentials from **Settings -> API**:
   - `Project URL` -> `VITE_SUPABASE_URL`
   - `anon public` key -> `VITE_SUPABASE_ANON_KEY`
5. **Verify RLS Security (both allowed & blocked):**
   - Submit a test enquiry from the live website -> confirm it appears in **Table Editor -> `enquiries`** with status `new` and reference `HC-XXXXXXXX`.
   - Confirm from browser DevTools console that reading `supabase.from('enquiries').select('*')` returns **0 rows / permission denied** (proves visitors cannot read other people's messages!).
6. **Before collecting real CNICs / CVs / videos (Phase 3):** Upgrade to the **paid Supabase plan** (free plan pauses after inactivity, lacks automated backups, and limits uploads to 50 MB).

---

## Step 2: Connect Cloudflare Turnstile (Anti-Spam) + Edge Function

1. Go to Cloudflare Dashboard -> **Turnstile** -> **Add Widget**.
2. Add your production domain (and `localhost` for testing). Mode: **Managed**.
3. Copy:
   - **Site Key** -> `VITE_TURNSTILE_SITE_KEY`
   - **Secret Key** -> save ONLY in Supabase Secrets:
     ```bash
     supabase login
     supabase link --project-ref YOUR_PROJECT_REF
     supabase secrets set TURNSTILE_SECRET_KEY=YOUR_SECRET_KEY ALLOWED_ORIGIN=https://homigocare.org
     supabase functions deploy submit-enquiry
     ```
4. Once deployed, set `VITE_ENABLE_EDGE_ENQUIRY=true` in `.env.local` and Cloudflare Pages.
   - When `VITE_ENABLE_EDGE_ENQUIRY=false`, the form uses direct insert-only RLS into `public.enquiries` plus the built-in honeypot spam trap.

---

## Step 3: Deploy on Cloudflare Pages (Connected to GitHub)

1. Push this repository to GitHub (`HomigoCare/Homigo-Care-Professional`).
2. Go to Cloudflare Dashboard -> **Workers & Pages -> Create -> Pages -> Connect to Git**.
3. Select repository `HomigoCare/Homigo-Care-Professional`, branch `main`.
4. Build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Add **Environment Variables** (Production & Preview):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_TURNSTILE_SITE_KEY`
   - `VITE_APP_URL`
   - `VITE_ENABLE_EDGE_ENQUIRY`
6. `public/_redirects` is already configured (`/* /index.html 200`) so routes like `/about`, `/join`, `/contact`, and `/policies/privacy` work on direct reload without 404 errors.
7. Every push to `main` automatically rebuilds and deploys the live site!

---

## Step 4: Local / Termux Development Setup (Android Phone)

```bash
cp .env.example .env.local
# Edit .env.local and add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
npm install
npm run dev
```
- Minimum Node.js version: **Node 20+**.
- Run automated unit tests before pushing: `npx --yes tsx --test src/lib/validation.test.ts`.
- Run typecheck & production build: `npm run build`.

---

## Step 5: Email / Notifications & Custom Domain (Optional for R0, Needed for R1)
- **Domain:** Point `homigocare.org` DNS to Cloudflare Pages -> **Custom Domains**. Force HTTPS.
- **Email / SMTP:** For automated enquiry acknowledgements & Phase 2 OTP emails, configure **Resend** (`resend.com`) or verified domain SMTP inside **Supabase -> Authentication -> SMTP Settings**.
- **Official Contacts:** Update placeholder contact email/phone in `src/content/siteContent.ts` once your official domain mailbox is active (never invent fake phone numbers or addresses).

---

## Step 6: External Pre-Launch Checklist (Non-Code)
- [ ] Run `001_enquiries.sql` & `002_consents_and_newsletter.sql` in real Supabase project.
- [ ] Test one real submission + verify blocked SELECT.
- [ ] Have a Pakistani lawyer review Privacy Policy, Terms of Use, Code of Conduct & Age boundary (18+ vs 21).
- [ ] Have a fluent Urdu speaker review all Urdu copy in `src/content/siteContent.ts`.
- [ ] Obtain official vector SVG icon from designer (current 3D house-hands-heart mark is raster WebP/PNG).
- [ ] Configure official domain email & confidential safeguarding inbox owner.
