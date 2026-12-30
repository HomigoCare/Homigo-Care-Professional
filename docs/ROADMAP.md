# HOMIGO CARE — Phased Development Roadmap & Guidelines

> **Fixed Technical Stack (per AI Studio Handoff Guide, Priority 1):**
> - **Frontend:** Vite + React + TypeScript (Responsive dual UI: Android mobile-first `360px+` & Desktop `1280px+`)
> - **Backend:** **Supabase** (Auth, PostgreSQL, private Storage buckets, Edge Functions, deny-by-default Row-Level Security)
> - **Hosting:** **Cloudflare Pages** (Vercel free plan disallows commercial use)
> - **Future Mobile App:** Flutter (separate repo/project sharing the same Supabase project)
> - *(Explicitly ignore Firebase/Next.js references in older PDFs.)*

---

## Delivery Phases & Release Gates

Work proceeds **one stage at a time**, in small verifiable parts. Never switch on an unfinished module just because it appears in a blueprint.

### Phase 0 — Preparation & Cleanup *(Current Phase — DONE / Awaiting Approval)*
- [x] Clone & audit `Homigo-Care-Professional` repo (5 PDFs = 137 pages, 2 ZIPs, 6 MDs, 1 HTML prototype, 18 JPGs).
- [x] Organize all uploaded files cleanly under `docs/reference/` and extract zips into `docs/reference/extracted/`.
- [x] Produce `docs/FEATURES.md` (136 features), `docs/SCREENS.md` (112 screens), `docs/ROADMAP.md`, `docs/reference/INDEX.md`, and update `PROJECT.md`.
- [ ] **Founder sign-off** on open Stage 1b/R1 decisions before writing UI/code.

---

### Phase 1 — Stage 1b / R0: Public Presence *(Priority: P0 — Next Stage)*
- **Screens (15):** `W00, O01, W01, W02, W03, W05, W07, W08, W10, W11, W18, P01, P02, P03, P04` (+ basic `D08` CMS later or static typed content initially).
- **Deliverables:**
  1. Replace Stage 1 `/logo.jpg` & text wordmark with official assets from `extracted/assets/HOMIGO_assets/website/` (WebP logos, SVG wordmark, favicons, PWA icons, OG image `1200x630`).
  2. Dual responsive layout: Android mobile (`360/390/412px`, sticky bottom CTA, touch targets `>= 48px`) + Desktop (`1280/1440px`, sticky top header, 2-col hero, 4-step timeline).
  3. Complete public pages: Home, About & Vision (Current vs Planned clearly labelled), Who Can Join, Team & Founder (approved bios only), For Families interest list (NOT booking/emergency), FAQ & Contact, Policies Hub (`P01–P04`), Accessibility (`W18`).
  4. Bilingual English (LTR) & Urdu (RTL) with `Poppins`, `Inter`, `Noto Nastaliq Urdu` (+2px, line-height 1.9).
  5. Contact & Interest Form connected to Supabase `enquiries` table (`001_enquiries.sql`, insert-only RLS) + **spam protection (Cloudflare Turnstile + rate limit)** + confidential safeguarding route note.
  6. SEO basics (`sitemap.xml`, `robots.txt`, meta/OG tags, block portal/admin routes).
  7. All 7 UI states (loading, empty, success, error, offline, expired, permission-denied).
- **Gate to move on:** All claims honest/reviewed; domain, email & enquiry form tested against real Supabase project; works on Android & Desktop at `360px` & `1280px` in EN & UR; first page `< 500 KB`, `< 3s` on 4G.

---

### Phase 2 — Stage 2 / R1a: Accounts, Roles, Category Profiles & Autosave *(Priority: P0)*
- **Screens (16):** `W04, A01–A05, M01–M04, M16–M19, M10, M23, S10, P05`.
- **Deliverables:**
  1. Numbered SQL migration `002_auth_profiles_roles.sql`: `users`, `role_assignments`, `profiles`, `public_profiles`, `applications`, `consents`, `audit_events` — all with deny-by-default RLS.
  2. Sign up, 6-digit OTP verification, sign in, password recovery (invalidates other sessions), mandatory MFA for privileged admins.
  3. Unified category selector & profile steps (Personal, Academic + 3 achievements, Clinical exposure, Nurse/Doctor/Allied/Core Team pathways).
  4. Step autosave + offline draft recovery (`Not saved yet` indicator).
  5. Member Dashboard shell (`M10`: bottom tab bar on Android, dark-teal sidebar on Desktop), Privacy/Visibility controls (`M23`), Data Requests (`P05`), Settings (`S10`).
  6. Base geographical zoning (Pakistan -> Province -> City -> Zone; Islamabad/Rawalpindi first).
- **Gate to move on:** A user can ONLY read/edit their own records; RLS positive & negative tests pass; draft survives refresh & dropped connection.

---

### Phase 3 — Stage 3 / R1b: Private Document Vault, Admin Review & Audit Log *(Priority: P0)*
- **Screens (14):** `M05, M06 (if approved), M07, M08, M15, D01, D02, D08, D09, D10, D11, D13, D14`.
- **Prerequisite before real documents:** **Paid Supabase plan** (free plan pauses projects, lacks backups, caps files at 50 MB), tested backup/restore, malware scanning pipeline, and Pakistani legal review of Privacy/Terms/Age rule.
- **Deliverables:**
  1. Migration `003_documents_verification.sql`: `documents`, `document_versions`, `verifications`, `notifications`.
  2. Private Supabase Storage bucket (NO public URLs), MIME/signature/size validation, malware scan status, optional client image compression, version history, expiry tracking.
  3. Supabase Edge Functions: `createUploadUrl`, `getDocumentLink` (short-lived signed URL, logged), `submitApplication`, `setVerification`, `grantRole` (re-auth required).
  4. Review & Submit (`M07`), Application Status timeline (`M08`), Notifications (`M15`).
  5. Admin Queue (`D01`), Split-pane Application Review (`D02`), Logged Document Viewer (`D11`), Role Manager (`D09`), Immutable Audit Log (`D10`), Module Feature Flags (`D13`), Translations (`D14`).
- **Gate to move on:** **10 test applications** processed end-to-end with correct permissions; assigned verifier cannot view unassigned files or grant membership; every file view logged; guessed/expired link returns error.

---

### Phase 4 — Stage 4 / R2: Assessment Engine, Student Video, Interviews & Membership ID/QR *(Priority: P0/P1)*
- **Screens (24):** `W09, W09b, M09, M11–M14, M20, M22, Q01–Q07, P06, S06, S09, D03, D03b, D04–D07, D16, D22`.
- **Deliverables:**
  1. Migration `004_assessments_interviews_memberships.sql`: `questions` (server-only answer keys), `attempts`, `interviews`, `memberships`, `tickets`.
  2. Edge Functions: `startAttempt`, `submitAnswer` (server timer + 2s grace), `decideMembership`, `verifyMember` (rate-limited, consented fields only).
  3. Peer-reviewed Question Bank (`D03/D03b` — author ≠ reviewer), distraction-free timed Exam UI (`M11`, `Q01–Q07`), Stage 5 manual rubric (`D04`).
  4. Student 1-minute screening video (`M13` — per founder's final decision on Drive vs direct private upload).
  5. Interview scheduling & structured evaluation (`M14, D06, D22`).
  6. Final Membership Decision (`D05`), Member Directory Admin (`D07`, immediate revoke), Support Tickets (`M22, S09, D16`), Emergency Contact (`S06`).
  7. Digital Membership ID & QR (`M20`) + Public Verification lookup (`W09/W09b`).
- **Gate to move on:** Senior nurse reviews every question; answer keys NEVER reach browser; accessibility & appeal flows tested; revoked member/QR shows revoked immediately.

---

### Phase 5 — Stage 5 / R3: Community, Programmes & Digital Wallet *(Priority: P2)*
- **Screens (18):** `W06, W12, W13, W15, M21, C01–C07, S03, S04, S07, D17` (+ extended news/library CMS).
- **Gate to enter:** **50 approved members** and a named community moderator.
- **Deliverables:** Activity Feed (`C01`), Groups (`C02`), Direct Messaging (`C03` w/ block/report), Events & Calendar (`C04`), Resource Library (`C05`), Mentorship (`C06`), Opportunities Portal (`C07`), Polls/Surveys (`S03`), External Live Rooms (`S04`), Certificates/Portfolio (`M21`), PDF Membership Wallet (`S07`), News/Stories/Press (`W06, W12, W13, W15`), Programmes Manager (`D17`).

---

### Phase 6 — R4: Organisation, Directory, Institutions & Manual Finance *(Priority: P2)*
- **Screens (22):** `W14, W16, W17, C08–C12, S01, S02, S08, D12, D15, D19–D21, N01–N04`.
- **Gate to enter:** **150 members** and a named finance owner. *(Public Directory `C09` itself opens at **50 consenting approved members** after R3.)*
- **Deliverables:** Research Hub (`C08`), Member Directory (`C09`), Volunteering (`C10`), Scholarships/Awards/Points (`S01/S02`), Endorsements (`S08`), Institutional Portal (`N01–N04, D15`), **Manual EasyPaisa/JazzCash Finance & Reconciliation (`C11, C12, D12, D21`)**, Risk/Compliance (`D19`), Operational Analytics (`D20`), Impact Reports (`W14`).

---

### Phase 7 — R5 / Future Ecosystem *(Priority: P2 — Disabled until Funded & Legal Review Complete)*
- **Screens (3):** `C13, S05, D18`.
- **Deliverables:** Governance, Leadership & Committees (`S05`), Constituency Secret-Ballot Elections (`C13, D18` w/ 30%/20% quorum policy), HOMIGO CARE Academy/LMS, AI FAQ Assistant (cited sources only, zero clinical diagnosis), Google/Apple Wallet passes, Donations portal, API hardening for future **Flutter Patient/Provider mobile apps**.

---

## Non-Negotiable Engineering, Design & Security Guidelines
1. **No Secrets in Client Code:** Never commit `service_role` keys, account numbers, API secrets, or real CNICs to Git or frontend bundles.
2. **Database Security:** Every Supabase table has RLS enabled, **deny by default**. Test allowed AND blocked access for every role.
3. **Server-Authoritative Logic:** Scoring, answer keys, status transitions, role grants, short-lived document links, payment verification, and audit writes run ONLY in Edge Functions/Postgres — never trust the browser alone.
4. **Honesty & Voice:** Say *"Reviewed / checked against evidence"* (NOT *"Government verified"*), *"Planned"* (NOT *"Available now"*), *"Internal screening assessment"* (NOT *"Licence exam"*). Never fabricate users, partners, stats, reviews, or fees.
5. **Dual-Design Standard:** Test at `360px`, `390px`, `412px` (Android) and `768px`, `1280px`, `1440px` (Desktop). Min `48px` targets, zero sideways scroll, single `#FF7D43` orange featured CTA per screen with dark `#1F2D33` ink text.
6. **Legal & Regulatory Checkpoints (checked Dec 2026 in V3):** Confirm PECA 2016 / pending Pakistan data protection bill, PNMC Act 2026, AHPC mandatory registration rules (30 June 2026 deadline), PMDC register/renewal checks, and IHRA (Islamabad) / PHC (Rawalpindi) licensing before any future patient service.
7. **Git Workflow:** Never edit already-run SQL migrations; add new numbered migrations (`002_...`, `003_...`). Keep all reference materials cleanly inside `docs/reference/`.

---

## 12 Pending Founder Decisions (Do NOT Guess — Confirm Before Coding Affected Phase)
| # | Decision | Recommended Option (V3) | Blocks |
| --- | --- | --- | --- |
| 1 | Age boundary | 18+ self-managed; <18 guardian (lawyer confirms) | R1 |
| 2 | Student 1-min video method | Private direct upload (needs paid Supabase >50 MB) vs Drive restricted link | R2 |
| 3 | Assessment retake rule | Wait 7 days, retake failed stages only within 30 days (vs all 5) | R2 |
| 4 | Question timings | 45s knowledge / 75s scenarios (test w/ 10 students; vs 20s/30s) | R2 |
| 5 | Questions/stage & max attempts | 10 questions/stage & 2 attempts | R2 |
| 6 | Document image uploads | Allow JPG, PNG, HEIC (client-compressed) + PDF/DOC/DOCX | R1 |
| 7 | Student ID card | Recommended, not mandatory | R1 |
| 8 | Built-in CV builder (`M06`) | Add it (upload still accepted) | R1 |
| 9 | Nurse MCQ track | Define/approve separate nurse assessment track | R2 |
| 10 | Directory opening gate | 50 consenting approved members (after R3) | R4 |
| 11 | Proctoring & back navigation | No webcam initially; no back navigation | R2 |
| 12 | Emergency recovery holder | Name 1 trusted second person w/ sealed offline codes | R1 |
| + | Also pending | Legal review of Privacy/Terms, fluent Urdu copy review, official vector SVG icon from designer, Cloudflare Turnstile key, live Supabase URL/anon key, fees/receiving accounts (R4 only), election thresholds (R5 only). | Various |
