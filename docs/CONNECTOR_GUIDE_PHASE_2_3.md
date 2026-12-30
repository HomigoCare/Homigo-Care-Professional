# HOMIGO CARE — Phase 2 & Phase 3 Connector Guide

> Use this step-by-step guide to connect the remaining **Supabase Auth, SQL tables, private Storage buckets, and Edge Functions**. Everything else in Phase 2 and Phase 3 is already coded and tested locally.
>
> **Important:** Never paste `SUPABASE_SERVICE_ROLE_KEY`, database passwords, or real CNICs into frontend code, chat, or GitHub.

---

## 1. Current Live Status (Verified)
- [x] `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_TURNSTILE_SITE_KEY` configured in AI Studio Secrets.
- [x] **Phase 1 `public.enquiries` table:** Verified live (`HTTP 201 Created`).
- [ ] **Phase 1 `002_consents_and_newsletter.sql`:** Confirm executed in Supabase SQL Editor (`policy_consents` and `newsletter_subscriptions`).
- [ ] **Phase 2 `004_phase2_auth_profiles_roles.sql`:** Run next (below).
- [ ] **Phase 3 `005_phase3_documents_verification.sql`:** Run right after `004` (below).
- [ ] **Private Storage Buckets:** `private-documents` & `private-videos` (PUBLIC = **OFF**).
- [ ] **Edge Functions:** `submit-enquiry`, `submit-application`, `get-document-link`, `set-verification`, `grant-role`.
- [ ] **First `super_admin` Founder Role Assignment:** Run once in SQL Editor after signing up your own account.

---

## 2. Step-by-Step Setup in Supabase Dashboard

### Step A — Run SQL Migrations (Order Matters!)
Open **Supabase Dashboard → SQL Editor → New query**, paste and click **Run**:
1. `supabase/migrations/002_consents_and_newsletter.sql` *(skip if already run)*
2. `supabase/migrations/004_phase2_auth_profiles_roles.sql`
   - Creates: `role_assignments`, `profiles` (with locked verified columns trigger), `applications` (with status transition trigger), `profile_consents`, `data_requests`, `audit_events` (append-only), plus auto-profile signup trigger.
3. `supabase/migrations/005_phase3_documents_verification.sql`
   - Creates: `documents`, `document_versions`, `verifications` (4 separate claims), `notifications`, `module_flags`.

### Step B — Configure Supabase Auth (Email / OTP)
Open **Authentication → URL Configuration**:
- **Site URL:** Your live Cloudflare Pages domain (or AI Studio dev URL while testing).
- **Redirect URLs:** Add both:
  - `https://<your-domain>/portal`
  - `https://<your-domain>/portal/settings`
  - `http://localhost:3000/portal` (for local testing)
- **Authentication → Providers → Email:** Ensure **Enable Email provider** is ON. To use **6-digit OTP codes** inside `/auth?mode=verify`, customize the *Confirm signup* email template to include `{{ .Token }}`.

*(Optional for production: connect a custom SMTP sender like Resend or Brevo under **Authentication → SMTP Settings** so emails don't hit free-tier limits or spam folders.)*

### Step C — Create Private Storage Buckets (NEVER Public!)
Open **Storage → New bucket**:
1. Name: `private-documents` — **Public bucket: OFF** — File size limit: `10 MB` — Allowed MIME types: `application/pdf, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document, image/jpeg, image/png`
2. Name: `private-videos` — **Public bucket: OFF** — File size limit: `50 MB` *(free plan max; upgrade to Pro before accepting longer/larger student videos)* — Allowed MIME types: `video/mp4, video/webm`

Then run the owner-folder storage policies commented at the bottom of `supabase/migrations/005_phase3_documents_verification.sql` in **SQL Editor**.

### Step D — Set Edge Function Secrets (Server-Only)
Open **Edge Functions → Secrets** and add:
- `ALLOWED_ORIGIN` = `https://<your-live-domain>` (comma-separate or exact origin)
- `TURNSTILE_SECRET_KEY` = *(Cloudflare Turnstile secret key, server-only)*
*(Note: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` are injected automatically by Supabase for Edge Functions.)*

### Step E — Deploy Edge Functions (via Supabase CLI)
```bash
supabase login
supabase link --project-ref <YOUR_PROJECT_REF>

supabase functions deploy submit-enquiry
supabase functions deploy submit-application
supabase functions deploy get-document-link
supabase functions deploy set-verification
supabase functions deploy grant-role
```

### Step F — Assign Your First Founder `super_admin` Role
1. Create your real account on `/auth?mode=signup` and verify your email.
2. Copy your **User UID** from **Supabase Dashboard → Authentication → Users**.
3. Run once in **SQL Editor** (replace `<YOUR_UID>`):
```sql
insert into public.role_assignments (user_id, role, scope, reason)
values ('<YOUR_UID>', 'super_admin', 'global', 'Initial founder bootstrap');
```
4. Refresh `/admin` — the full Review Queue, Role Manager, Audit Log, and Feature Flags will unlock automatically for your verified session!

---

## 3. Re-Test Checklist After Connecting
Once Steps A–F are done, reply **"connectors done"** and test:
1. Sign up + verify OTP on `/auth` -> confirm row auto-created in `public.profiles` and `applicant` role in `public.role_assignments`.
2. Edit profile fields on `/portal/profile` -> refresh browser -> confirm **Saved to Supabase** persists from server.
3. Upload a sample PDF on `/portal/documents` -> confirm object appears in **private** `private-documents` bucket and row in `public.documents` with SHA-256 hash.
4. Click **Signed link** -> confirm short-lived (300s) link works and logs `document.link_issued` in `public.audit_events`.
5. Click **Submit for human review** on `/portal/status` -> confirm 4 separate pending rows created in `public.verifications`.
6. Open `/admin` as `super_admin`, verify separate claim decision (confirm self-review is blocked if testing on your own application — use a second test applicant account!), check `public.audit_events`, and verify applicant receives in-app notification on `/portal/notifications`.
7. Test negative RLS: confirm applicant **cannot** read another applicant's profile, application, documents, or `audit_events`.

---

## 4. Before Accepting Real Public Applicant CNICs
- [ ] Upgrade Supabase to **Pro Plan** (daily backups, no auto-pause, >50 MB video support).
- [ ] Add automated malware scanning step before marking `scan_status = 'clean'`.
- [ ] Complete Pakistani legal review (PECA 2016 / data protection / age rule 18+ vs guardian consent).
- [ ] Enable **MFA (2FA)** for all `admin` / `super_admin` / `reviewer` accounts.
