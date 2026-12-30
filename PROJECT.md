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
- [x] Cloned public repo `Homigo-Care-Professional` and inspected all files.
- [x] Read all 5 PDFs (137 pages), all 6 `.md` files, full `prototype.html`, all Stage 1 source files, and all 19 images (brand logos + flowcharts + onboarding slides + WA0150 screenshot).
- [x] Extracted both zip archives (`HOMIGO_CARE_assets (1).zip`: 90 files, `homigo-care-web-stage1.zip`: 16 files).
- [x] Moved all reference materials into `docs/reference/` (clean root folder) with `docs/reference/INDEX.md`.
- [x] Created `docs/FEATURES.md`, `docs/SCREENS.md`, `docs/ROADMAP.md`, and `PROJECT.md`.

## 6. Pending
- [ ] Founder review & approval of `FEATURES.md`, `SCREENS.md`, `ROADMAP.md`, and Stage 1b plan.
- [ ] Founder confirmation on React 18 vs 19 / Tailwind v4 vs plain CSS, and Supabase project URL + anon key for testing Stage 1/1b form.
- [ ] Build **Stage 1b / R0** public dual-design website (after approval).
- [ ] Clean up original root-level clutter in the GitHub repo once synced (via GitHub panel push/sync — note: cloning locally does not auto-delete files on GitHub remote until pushed/PR'd).
- [ ] Lock `metadata.json` and `index.html` title/description to HOMIGO CARE when Stage 1b coding begins.

## 7. Bugs / Risks
- **Workspace starter files vs GitHub root:** Raw files are currently copied under `docs/reference/` in this AI Studio workspace (NOT deleted from remote GitHub yet; remote GitHub cleanup requires pushing changes from the GitHub panel).
- **Supabase not yet connected:** No `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` configured yet; Stage 1 enquiry form has NOT been tested against a live DB.
- **Asset note:** 3D house-hands-heart icon is raster PNG/WebP only; official vector SVG from designer is still pending.
- **Legal / Urdu drafts:** Privacy Policy, Terms of Use, Code of Conduct, and Urdu text are unreviewed drafts — must be reviewed before real launch.
- **Duplicate images:** `1798597626335.jpg` & `1798597627353.jpg` are byte-identical; `IMG-20260922-WA0003/0004/0008.jpg` are compressed copies of the high-res logo files.
