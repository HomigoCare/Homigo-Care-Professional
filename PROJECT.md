# PROJECT.md — HOMIGO CARE Website

> **Master project tracker.** Keep updated after every task: plan, design tokens, conflicts, done, pending, bugs/risks.

## 1. Product Summary
- **Name:** HOMIGO CARE — *"Because Care Begins at Home."*
- **Scope:** Pre-launch healthcare workforce recruitment, credential verification, screening assessment, and professional community website (Islamabad & Rawalpindi first).
- **NOT in scope:** Patient booking, home-care dispatch, EHR, pharmacy/lab/equipment marketplace, or emergency services (separate future mobile app).
- **Dual Design:** Android mobile-first (`360/390/412px`, bottom tabs & thumb-friendly CTAs) + Desktop/Laptop (`768/1280/1440px`, top nav & sidebars).
- **Repository:** `https://github.com/HomigoCare/Homigo-Care-Professional.git`

## 2. Fixed Architecture (per AI Studio Handoff Guide, Priority 1)
- **Frontend:** Vite + React + TypeScript
- **Backend:** Supabase (Auth, PostgreSQL, private Storage, Edge Functions, deny-by-default RLS)
- **Hosting:** Cloudflare Pages
- **Documentation & Assets:**
  - `docs/FEATURES.md` — 136 website features + 8 explicit exclusions
  - `docs/SCREENS.md` — 112 unique screens (70 HTML + 42 extended 62p PDF) & 18 flows
  - `docs/ROADMAP.md` — Phased plan (Stage 1b/R0 -> R5), release gates & 12 pending decisions
  - `docs/reference/INDEX.md` — Archive inventory & priority rules
  - `docs/reference/` — All original imported PDFs, HTML, MDs, JPGs, ZIPs, and extracted assets/Stage 1 code

## 3. Active Design System ("Meridian" — Zero-Meter Custom SVG-First)
*(Replaces the legacy PDF `#065664` + `#FF7D43` palette, raster photos, and floating `Design 1 · 6 Styles` drawer.)*
| Token | Value | Usage |
| --- | --- | --- |
| `--hc-canvas` | `#F6F7F6` (Dark: `#0A0F14`) | Calm warm off-white canvas / deep slate dark mode |
| `--hc-surface` | `#FFFFFF` (Dark: `#111820`) | Cards, architectural sidebars, schematic panels |
| `--hc-ink` / `--hc-ink-muted` | `#0F172A` / `#475569` (Dark: `#E9EEF2` / `#94A3B8`) | High-contrast body and muted text |
| `--hc-line` | `#E2E8E5` (Dark: `#212C38`) | Crisp 1px hairlines & blueprint grid |
| `--hc-accent` presets | **Emerald** `#0B6E5C` (default) · **Sapphire** `#1E4E8C` · **Plum** `#5C3A78` | Live switchable accent applied to UI + all SVGs |
| `--hc-brass` / `--hc-ok` / `--hc-err` | Status semantics paired with icon + text | Honest setup/connected/error feedback |
| Fonts | `Bricolage Grotesque` (display), `DM Sans` (body), `IBM Plex Mono` (IDs/steps), `Noto Nastaliq Urdu` (RTL) | Bilingual EN (LTR) / UR (RTL) |
| Custom Settings | Accent palette, Light/Dark, EN/UR, Density (`Comfortable`/`Compact`), Motion (`Smooth`/`Reduced`) | Live controls on `/settings` & `/portal/settings` |
| Imagery | **Official HOMIGO CARE logos** (`BrandMark.tsx` → `/brand/img/logo-horizontal*.webp`, `logo-stacked*.webp`, `icon-256.webp`, official favicons & OG card) + custom inline SVG schematics (`SvgArtwork.tsx`) — no other raster photos | Crisp at every DPR, instant Light/Dark switch |

## 4. Key Conflicts Found During Full Audit
1. **Stack conflict:** Older Blueprints & V3 propose Firebase (+ Next.js in legacy plan); **Handoff Guide overrides -> Supabase + Vite + React + Cloudflare Pages**.
2. **Screen count:** Older `.md` / `prototype.html` = **70 screens**; 62p Blueprint Sec 36A = **112 screens** (+42 screens); V3 summary table = 22 grouped rows.
3. **Marketplace flow images vs Website scope:** `IMG-20260926-WA0055–61` & `IMG-20261124-WA0021–23` show a future patient-booking marketplace ("Hire Nurses 24/7", pharmacy/lab/equipment). **Strictly excluded from website.**
4. **React version mismatch:** Stage 1 zip uses React 18 + plain CSS + React Router v6; current AI Studio workspace template uses React 19 + Tailwind v4 + Lucide. Must confirm before coding Stage 1b.
5. **12 Pending rules:** Age boundary, student video method (Drive vs private upload; free Supabase limit 50 MB), retake rule, question timing, image upload formats, Student ID, CV builder, nurse MCQ, directory gate (50), proctoring/back-nav, recovery holder, legal/Urdu reviews.

## 5. Done
- [x] Cloned public repo `Homigo-Care-Professional` and inspected all files (5 PDFs, 6 `.md`, `prototype.html`, Stage 1 zip, 19 images).
- [x] Moved all reference materials into `docs/reference/` with `docs/reference/INDEX.md`; created `docs/FEATURES.md`, `docs/SCREENS.md`, `docs/ROADMAP.md`, and `docs/CONNECTIONS_GUIDE.md`.
- [x] **Phase 0 (Foundation & Connectors):**
  - Locked `metadata.json` and `index.html` SEO/OG/favicon/manifest metadata.
  - Installed `@supabase/supabase-js` and `react-router-dom`.
  - Copied official HOMIGO CARE website brand assets into `/public/brand/{img,svg,favicon,pwa,social}/`.
  - Created Cloudflare Pages config (`/public/_redirects`), `/public/robots.txt`, `/public/sitemap.xml`, `/public/manifest.webmanifest`, and `/.env.example`.
  - Created real Supabase SQL migrations (`/supabase/migrations/001_enquiries.sql`, `002_consents_and_newsletter.sql`, commented Phase 2/3 reference `003_phase2_auth_profiles_blueprint.sql`) with insert-only deny-by-default RLS.
  - Created Cloudflare Turnstile Edge Function (`/supabase/functions/submit-enquiry/index.ts`) with CORS allowlist, honeypot check, validation, and `service_role` insert.
- [x] **Phase 1 (Stage 1b / R0 Public Website — Dual Mobile + Desktop):**
  - Pure decoupled logic & Supabase client: `src/lib/supabase.ts`, `src/lib/validation.ts`, `src/lib/enquiries.ts`, `src/lib/validation.test.ts`.
  - Complete bilingual EN (LTR) / UR (RTL) content dictionary (`src/content/siteContent.ts`) — zero fake stats, fake team members, or booking claims.
  - Tailwind v4 light/dark theme tokens + unlayered `Noto Nastaliq Urdu` RTL typography overrides (`src/index.css`).
  - Dual layout (`src/components/Layout.tsx`): 3-zone sticky desktop top bar (`69px`), compact mobile header (`53px`) + fixed 5-tab Android bottom bar (`61px`, 13.5% of 844px viewport), slide-over drawer, offline banner, and Dark Teal footer with real newsletter signup.
  - All Phase 1 pages: `/`, `/about`, `/join` (interactive 5-pathway tabs), `/team` (approved Founder + planned governance roles), `/families` (non-booking disclaimer + real `family_interest` form), `/contact` (searchable FAQ + routed enquiry + confidential report switch), `/policies` & `/policies/:slug` (incl. interactive opt-in cookie analytics switch), and `404`.
- [x] **Verification completed:**
  - Unit tests (`npx --yes tsx --test src/lib/validation.test.ts`): **10/10 passed**.
  - Dependency audit (`bun audit`): **0 vulnerabilities** (272 packages).
  - Browser verification (Playwright CLI, 2 rounds): Desktop `1440x900` (Light, Dark, Urdu RTL, Contact), Mobile `390x844` (EN & UR) & `360px` — `0` horizontal overflow, `0` console errors/warnings, all brand images loaded.
  - Fixed Urdu `Noto Nastaliq Urdu` heading line-height collision caught in Round 1 screenshot review, localized micro-labels (`Copy`/`Copied`/`Read`), and added `5 pathways` / `5 کیٹیگریز` label in hero card.
- [x] **AI Asset Prompt Pack (`AI-Assets/assets01.md`):** Created **120** complete production-grade prompts (`HC-A001`–`HC-A120`).
- [x] **AI Assets Bundle Downloaded & Audited (`AI-Assets/Output/`):** Downloaded `HOMIGO-CARE-AI-Assets-Master-FINAL-120-of-120.zip` (`59 MB`, `152` files, `0` unsafe paths, `0` script tags in SVGs). Verified **120/120 asset IDs complete**:
  - `65/66` PNGs are genuine `RGBA` transparent cutouts (only `hc-a065-separate-checks.png` is intentionally `RGB` on `#FFFFFF`).
  - All 5 Design System hero kits (`D1 Editorial`, `D2 Swiss`, `D3 Humanist`, `D4 Executive`, `D5 Glass`) visually inspected — crisp magazine-grade white-first quality.
  - `02-animated/` uses 6 transparent PNG sprite sheets + 7 animated pure-CSS SVG + 7 GIF loops (zero `.webm` videos needed to build smooth animations; optional upgrade later).

- [x] **6-Design Live Theme System (1 Classic Default + 5 New White-First Luxury Designs):**
  - Optimized curated subset from `AI-Assets/Output/` (`59 MB`) into **`/public/assets/` (`3.4 MB`)** with FFmpeg `libwebp_anim` + ImageMagick (`5` transparent ping-pong animated WebP character guides + static reduced-motion posters, `6` pure-CSS animated SVGs, `20` design hero/section WebPs, `12` transparent Pakistani cutouts, `13` workflow visuals, `7` state illustrations, `7` 3D studio objects, `5` ecosystem visuals, `6` backgrounds).
  - Built `/src/config/designs.ts`, `/src/components/AnimatedSvgs.tsx`, `/src/components/DesignSwitcher.tsx` (floating unobtrusive slide-over drawer keeping top bar strictly 3 zones), and `/src/components/HomeDesigns.tsx` (`DefaultHomeView`, `EditorialHomeView`, `SwissHomeView`, `HumanistHomeView`, `ExecutiveHomeView`, `GlassHomeView`).
  - Synced `Layout.tsx`, `AboutPage.tsx`, `JoinPage.tsx`, `TeamPage.tsx`, `FamiliesPage.tsx`, `ContactPage.tsx`, `PoliciesPage.tsx`, and `NotFoundPage.tsx` with active `designMeta` styles, official brand logos, transparent cutouts, `guide-student-video`, `guide-doctor-review`, and state illustrations (`state-empty-search`, `state-confidential`, `state-pending`, `state-success`, `state-404`).
  - Added static Tailwind `after:bg-*` lookup table in `Layout.tsx`, hid duplicate native webkit search cancel `×` button in `ContactPage.tsx`, and grounded caption bars/guides flush in `JoinPage.tsx` & `ContactPage.tsx`.
  - **Verification (Playwright CLI + unit tests):** `default` + all 5 new designs (`editorial`, `swiss`, `humanist`, `executive`, `glass`), `/join?track=student`, `/contact` empty FAQ, Urdu RTL Dark Mode, Mobile `390x844` — `0` broken images, `0` horizontal overflow, `0` console errors/warnings; unit tests **10/10 passed**.
  - **Live Supabase Check:** `POST` to `public.enquiries` succeeded live with **HTTP `201 Created`** and returned tracking reference `HC-E080578E` (delete this diagnostic row from Supabase Table Editor when convenient).

- [x] **Phase 2 & Phase 3 (Accounts, Profiles, Private Document Vault, Verification Queue, Roles, Audit Log, Feature Flags):**
  - **SQL Migrations (ready for Supabase SQL Editor):**
    - `/supabase/migrations/004_phase2_auth_profiles_roles.sql` — `role_assignments`, `has_role()`, `is_staff()` (duplicate invalid `revoke` signature fixed), `profiles` (column-locking `BEFORE UPDATE` trigger + `on_auth_user_created` auto-provisioning), `applications` (status transition lock trigger), `profile_consents`, `data_requests`, immutable append-only `audit_events`. Deny-by-default RLS.
    - `/supabase/migrations/005_phase3_documents_verification.sql` — `documents`, `document_versions`, `verifications` (4 separate claims: `identity`, `education`, `registration`, `experience`), `notifications`, `module_flags` (seeded safe defaults, future modules locked `false`), plus commented owner-folder `storage.objects` policies for private buckets `private-documents` & `private-videos`.
  - **Supabase Edge Functions (ready to deploy):**
    - `submit-application`, `get-document-link` (short-lived 300s signed URL + audit log), `set-verification` (blocks self-review + syncs read-only profile flag + logs audit/notification), `grant-role` (enforces `super_admin` escalation rules + mandatory audit reason).
  - **Connector Setup Guide:** `/docs/CONNECTOR_GUIDE_PHASE_2_3.md` covering SQL `002`/`004`/`005`, Auth/OTP email templates & redirects, private Storage buckets, Edge Function secrets & CLI deploy, founder `super_admin` bootstrap SQL, 7-step re-test checklist, and pre-real-CNIC checklist.
  - **Pure Logic & Unit Tests:** `/src/lib/portalLogic.ts` & `/src/lib/portalLogic.test.ts` (password strength, 6-digit OTP, CNIC format, age eligibility, Islamabad/Rawalpindi zones, council hints, dynamic completion %, strict file validation blocking double extensions/traversal/SVG/executables, SHA-256 helper, separation-of-duties review guard) — **10/10 passed** (**20/20 total** across Phase 1 + Phase 2/3).
  - **Frontend Modules (EN LTR & UR RTL, Dual Mobile/Desktop):**
    - `/src/lib/portalService.ts`, `/src/context/AuthContext.tsx`, `/src/content/portalCopy.ts`, `/src/components/PortalShell.tsx`.
    - `/src/pages/AuthPage.tsx` (`/auth`: Sign in, Create account, 6-digit OTP verify, Password recovery).
    - `/src/pages/MemberPortalPage.tsx` (`/portal/*`: Dashboard, Profile & Steps w/ local draft autosave, Document Vault w/ strict validation & Web Crypto SHA-256, Review Status, Notifications, Privacy & Data w/ JSON export & data request form, Settings).
    - `/src/pages/AdminConsolePage.tsx` (`/admin/*`: strict RBAC gate — zero mock admin bypass, Review Queue + separate-claim reviewer, Role Manager, Immutable Audit Log, Module Feature Flags).
    - Wired routes in `/src/App.tsx`, `<AuthProvider>` in `/src/main.tsx`, and `Sign in` / `Portal` / `Admin` links in `/src/components/Layout.tsx`.
  - **Live Verification & Fixes (Playwright CLI + Security Grep + Build/Lint):**
    - Fixed real bug caught in Round 1 live test: `probePhaseTables()` used `HEAD` count which returned empty body on HTTP `404` and falsely reported `"Live"`; replaced with `select('id').limit(1)` checking HTTP status & error code (`404`/`0`/network -> `false`, `200`/`42501` -> `true`). Re-verified live in Round 2: `/auth`, `/portal`, and `/admin` now honestly display `"Setup"` / `"Run SQL 004/005 to enable sync"`.
    - Polished desktop footer bottom padding (`lg:pb-12` -> `lg:pb-20`) so footer `Subscribe` button and copyright bar cleanly clear the floating `Design 1 · 6 Styles` button.
    - Verified local draft autosave survives reload, `shell.php.pdf` blocked, `BSN_Transcript_2026.pdf` SHA-256 rendered, `/admin` locked unauthenticated, mobile `390x844` `0` overflow, desktop `0` overflow, security grep (`0` unsafe HTML/eval/service_role/secret matches).

- [x] **Brand-New "Meridian" SVG-First Redesign & Wayfinding Overhaul:**
  - Deleted legacy PDF design modules (`HomeDesigns.tsx`, `DesignSwitcher.tsx`, `AnimatedSvgs.tsx`, `designs.ts`) and removed all raster `<img>` / `/assets/` references (**`0` `<img>` tags in `src/`**).
  - Replaced brand logo & favicon with bespoke geometric inline SVG (`BrandMark.tsx`, `/public/brand/favicon/favicon.svg`) and created 13 theme-aware animated inline SVG schematics (`src/components/SvgArtwork.tsx`) that adapt automatically to Light/Dark & Emerald/Sapphire/Plum accents.
  - Added explicit wayfinding across every route: route-sweep progress bar + page entrance transitions (`Layout.tsx`), `PageContextHeader` breadcrumbs/purpose bars, and `NextStepBar` forward/back navigation (`src/components/PageContext.tsx`).
  - Added dedicated `/roadmap` (all Phases 0–5 mapped honestly with live DB status) and `/settings` (`AppearanceControls.tsx`: Accent, Light/Dark, EN/UR, Density, Motion, Reset).
  - Rebuilt Member Dashboard (`/portal`) around a single clear `"Your next step right now"` banner, interactive 5-step journey map (`01 Account` -> `05 Decision`), 4 separate review claim rows, and `VaultSchematicSvg`.
  - Fixed Round 1 critique defect (duplicate `"Local draft mode"` line in `PortalShell.tsx` sidebar -> `"Guest preview · sign in to sync"`), tightened hero padding so the 5-step cards peek above the 900px laptop fold, and added `direction="ltr"` to schematic SVGs so monospace badges stay aligned in Urdu RTL.
  - **Verification (Round 2 Playwright CLI + Unit Tests):** Unit tests **20/20 passed** (`validation.test.ts` 10/10 + `portalLogic.test.ts` 10/10). Verified Desktop `1440x900` (`/`, `/portal`, `/settings` Deep Sapphire Dark Mode, `/portal` Urdu RTL) and Mobile `390x844` (`/`, `/portal`): **`imgs: 0`**, **`overflowX: 0`**, combined mobile sticky chrome **`120px` (`14.2%` of `844px`)**, and **`Database: Connected`** (live PostgREST probe confirmed `profiles`/`documents` return HTTP `401` / `42501` RLS-protected).

## 6. Pending (Action Required / Next Phases)
- [x] **AI Studio Secrets connected (`VITE_*` verified live in Vite dev server):** `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_TURNSTILE_SITE_KEY` are set and active; `VITE_ENABLE_EDGE_ENQUIRY` is currently `false` (direct insert-only RLS mode).
- [x] **Live `enquiries` table verified (`HTTP 201 Created`):** Form submissions on `/contact` persist into Supabase.
- [x] **Phase 2/3 tables detected live (`42501` permission denied = tables exist & RLS is locked):** `profiles` and `documents` no longer return `404`; the sidebar reports `Database: Connected` once the async probe completes.
- [ ] **Complete remaining Auth, Storage buckets & Edge Functions** per `/docs/CONNECTOR_GUIDE_PHASE_2_3.md`: configure Auth/OTP email templates & redirects, create private buckets (`private-documents`, `private-videos`), deploy Edge Functions (`submit-enquiry`, `submit-application`, `get-document-link`, `set-verification`, `grant-role`) with server-only secrets (`SUPABASE_SERVICE_ROLE_KEY`, `TURNSTILE_SECRET_KEY`, `ALLOWED_ORIGIN`).
- [ ] **Bootstrap founder `super_admin` role & re-test authenticated end-to-end flows** using the 7-step checklist in `/docs/CONNECTOR_GUIDE_PHASE_2_3.md`.
- [ ] **Delete diagnostic row `HC-E080578E`** from `public.enquiries` in Supabase Table Editor when convenient.
- [ ] **Cloudflare Pages Env Vars & GitHub sync:** Mirror the client `VITE_*` variables in Cloudflare Pages, push updates via GitHub panel, and clean up old root clutter.
- [ ] **Human reviews before real public launch / real CNIC uploads:** Formal Pakistani legal review of draft Policies (PECA 2016 / data protection), native clinical Urdu copy review, and pre-real-CNIC checklist in Connector Guide.
- [ ] **Phase 4+:** 5-stage screening assessments, practical/video review pipeline, QR membership IDs, approved public directory gate.

## 7. Bugs / Risks
- **Unauthenticated `401` console logs from live RLS probe:** Because `profiles` and `documents` are RLS-protected, signed-out visits trigger HTTP `401` (`42501`) in browser devtools while verifying table existence. This is expected security behavior when anon cannot read private applicant rows; full authenticated sign-in, profile sync, upload, and staff review flows remain **unverified live** until Auth/buckets/Edge Functions are tested with a signed-in account.
- **Diagnostic row in Supabase:** Test submission `HC-E080578E` (`Connectivity Diagnostic` / `diagnostic@homigocare.test`) was inserted into `public.enquiries` during live verification — delete it in Supabase Table Editor when convenient.
- **Unverified optional tables & Edge Functions:** `policy_consents`, `newsletter_subscriptions`, and all 5 Edge Functions have not been executed live yet.
- **Legal / Urdu drafts:** Privacy Policy, Terms of Use, Code of Conduct, and Urdu text are drafts awaiting formal review before launch.
- **Remote GitHub cleanup:** Reference files are organized inside `docs/reference/` locally; remote repo root still reflects previous push until synced.
