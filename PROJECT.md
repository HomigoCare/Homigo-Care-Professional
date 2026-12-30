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

## 3. Official Design Tokens (Winning Spec: Handoff Guide & Blueprint V3)
| Token | Value | Usage |
| --- | --- | --- |
| `--color-primary` | `#065664` | Deep Teal — buttons, headings, links (white text 8.3:1) |
| `--color-primary-pressed` | `#0A3F4A` | Dark Teal — footer, pressed states |
| `--color-teal` | `#0D8C93` | Icons, secondary accents |
| `--color-turquoise` | `#27B3BC` | Progress bars, charts (never small text on white) |
| `--color-accent` | `#FF7D43` | Orange — **one featured action per screen** (dark ink text 5.6:1; never white text!) |
| `--color-gold` | `#FEB83C` | Badges, stars |
| `--color-soft-teal` | `#E6F5F6` | Section backgrounds |
| `--color-surface` / `--color-surface-alt` | `#FFFFFF` / `#F5F8F9` | Cards / input backgrounds |
| `--color-ink` / `--color-gray` | `#1F2D33` / `#5B6B73` | Body text (14.2:1) / secondary text (5.5:1) |
| `--color-success` / `--warning` / `--error` | `#2E9E5B` / `#B7791F` / `#C62828` | Always paired with icon + text |
| Fonts | `Poppins` (600–700 headings), `Inter` (400 body), `Noto Nastaliq Urdu` (+2px, line-height 1.9) | Bilingual EN (LTR) / UR (RTL) |
| Grid / Radius / Targets | `8px` grid (`4/8/16/24/32/48px`), controls `12px`, cards `16px`, tap min `48px`, focus ring `3px solid #FF7D43` | WCAG 2.1 AA |

*(Note: Official `HOMIGO_assets/README.md` measured `#0B5764`/`#FB7A51`; outdated WA0150 screenshot shows `#0D5C6A`/`#F97E4E`. Standardizing on `#065664`/`#FF7D43` per Handoff Guide & V3 unless founder overrides.)*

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

## 6. Pending (Action Required / Next Phases)
- [x] **AI Studio Secrets connected (`VITE_*` verified live in Vite dev server):** `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_TURNSTILE_SITE_KEY` are set and active; `VITE_ENABLE_EDGE_ENQUIRY` is currently `false` (direct insert-only RLS mode).
- [ ] **5 New Professional White-First Luxury Design Switcher (assets ready! waiting for user go-ahead):** Copy optimized subset from `AI-Assets/Output/` into `public/assets/` (keep mobile bundle lean!) and build the live Design 1–5 selector transforming layout, palette accents, typography, motion, and mapped assets globally — replacing old PDF screen styling.
- [ ] **Optional `assets02.md`? Not needed for Phase 1.** 120/120 assets are already sufficient; optional later upgrades only if wanting true `.webm` alpha character videos or vector SVG official logo mark.
- [ ] **Run SQL migrations in Supabase Dashboard → SQL Editor (REQUIRED NOW):** Live check returned `404 PGRST205` (`Could not find the table 'public.enquiries' in the schema cache`) for `enquiries`, `policy_consents`, and `newsletter_subscriptions`. Paste and run `supabase/migrations/001_enquiries.sql` then `002_consents_and_newsletter.sql`.
- [ ] **Security check on server-only keys:** Ensure `SUPABASE_SERVICE_ROLE_KEY`, `TURNSTILE_SECRET_KEY`, and `ALLOWED_ORIGIN` are set inside **Supabase Dashboard → Edge Functions → Secrets** (never prefixed with `VITE_` or exposed to the frontend).
- [ ] **Optional Turnstile + Edge Function:** Deploy `supabase/functions/submit-enquiry/index.ts` (currently failing CORS preflight / not deployed) and add a frontend Turnstile widget before switching `VITE_ENABLE_EDGE_ENQUIRY=true`.
- [ ] **Re-verify live DB inserts:** After running `001` & `002`, submit test rows on `/contact`, `/families`, and footer newsletter and confirm rows appear in Supabase Table Editor.
- [ ] **Cloudflare Pages Env Vars & GitHub sync:** Mirror the client `VITE_*` variables in Cloudflare Pages, push updates via GitHub panel, and clean up old root clutter.
- [ ] **Human reviews before real public launch:** Formal Pakistani legal review of draft Policies (PECA 2016 / data protection) and native clinical Urdu copy review.
- [ ] **Phase 2 / Stage 2+:** Auth, profiles, private document vault, granular admin review, 5-stage screening assessments, QR membership IDs.

## 7. Bugs / Risks
- **Missing database tables (`PGRST205`):** Supabase connection itself is active (not a `401` key failure), but tables `enquiries`, `policy_consents`, and `newsletter_subscriptions` do not exist yet in the connected Supabase project until `001_enquiries.sql` and `002_consents_and_newsletter.sql` are executed.
- **Edge Function not deployed & Turnstile UI widget not wired yet:** `submit-enquiry` is not live on Supabase yet (CORS/fetch error on preflight), and the frontend does not yet render a Turnstile widget (safe while `VITE_ENABLE_EDGE_ENQUIRY=false`, required before setting it to `true`).
- **Asset note:** 3D house-hands-heart icon is raster PNG/WebP only; official vector SVG from designer is still pending.
- **Legal / Urdu drafts:** Privacy Policy, Terms of Use, Code of Conduct, and Urdu text are drafts awaiting formal review before launch.
- **Remote GitHub cleanup:** Reference files are organized inside `docs/reference/` locally; remote repo root still reflects previous push until synced.
- **Duplicate images:** `1798597626335.jpg` & `1798597627353.jpg` are byte-identical; `IMG-20260922-WA0003/0004/0008.jpg` are compressed copies of high-res logos.
