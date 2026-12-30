# Reference Archive Index — `docs/reference/`

All raw files imported from `https://github.com/HomigoCare/Homigo-Care-Professional.git` have been moved/copied here so the project root stays clean when pushing to GitHub.

## Source Priority (per AI Studio Handoff Guide, p.1)
When any two documents conflict, the higher priority row wins:

| Priority | Source | Use |
| --- | --- | --- |
| 1 | Founder's latest instruction & `HOMIGO CARE AI Studio Handoff Guide.pdf` | Current decisions, fixed stack (**Supabase + Vite + React + Cloudflare Pages**) |
| 2 | `HOMIGO_CARE_Website_Blueprint_V3.pdf` | Website scope, brand tokens, release gates, rules |
| 3 | `extracted/stage1/homigo-care-web/` (`homigo-care-web-stage1.zip`) | Existing Stage 1 code baseline |
| 4 | `extracted/assets/HOMIGO_assets/` (`HOMIGO_CARE_assets (1).zip`) | Official logos, WebP, SVG wordmarks, favicons, PWA icons, Android/Flutter packs |
| 5 | Technology & UI plan (referenced in Handoff Guide; screenshot `IMG-20261229-WA0150.jpg`) | UI/motion guidance only (ignore legacy Firebase/Next.js references) |
| 6 | Blueprint V2, Master Blueprint, 62-page Blueprint, design prototypes, flow images | Detailed screen specs, background, and future mobile marketplace app reference |

---

## Inventory of Files in `docs/reference/`

### 1. PDF Specifications (5 files — 137 pages total)
| File | Pages | Size | Role |
| --- | ---: | ---: | --- |
| `HOMIGO CARE AI Studio Handoff Guide.pdf` | 5 | 40 KB | **Priority 1.** Resolves conflicts (Supabase over Firebase), defines Stage 1b–5 order, security/honesty rules, and Termux workflow. |
| `HOMIGO_CARE_Website_Blueprint_V3.pdf` | 31 | 195 KB | **Priority 2.** Consolidated website baseline: brand tokens, R0–R5 releases, sitemap, roles, manual finance, Dec 2026 legal position, 20 acceptance scenarios, 12 pending decisions. *(Ignore its Firebase proposal per Handoff Guide.)* |
| `HOMIGO_CARE_Website_Blueprint.pdf` | 62 | 1.8 MB | Detailed extended spec + screenshots + **all 112 screen specs** (Sec 36A), field validation rules (Sec 36B), 11 data collections (Sec 37), 10 server functions (Sec 38), test engine rules (Sec 39), sample security rules (Sec 40). |
| `HOMIGO CARE Website Blueprint v2.pdf` | 8 | 220 KB | Intermediate audit of Master Blueprint (80/100 score), 12 identified conflicts, mobile-first rules, 26-row screen summary. |
| `HOMIGO_CARE_Website_Master_Development_Blueprint.pdf` | 31 | 119 KB | Original master baseline covering full governance, committees, zoning, elections, finance, and exclusions. |

### 2. Archives & Extracted Folders (2 zips)
| Archive | Extracted Folder | Files | Contents |
| --- | --- | ---: | --- |
| `HOMIGO_CARE_assets (1).zip` | `extracted/assets/HOMIGO_assets/` | 90 | `masters/` (9 transparent PNGs), `website/` (WebP logos, SVG wordmark/tagline, favicons, PWA icons, OG 1200x630), `android/res/` (mipmaps & drawables), `flutter/assets/brand/`, `preview.png`, `README.md`. |
| `homigo-care-web-stage1.zip` | `extracted/stage1/homigo-care-web/` | 16 | Stage 1 web app: Vite 6, React 18, TypeScript 5, React Router 6, Supabase JS v2, plain CSS, EN/UR with RTL, `supabase/001_enquiries.sql` (insert-only RLS), old `/logo.jpg`. |

### 3. HTML & Markdown Prototypes (7 files)
| File | Size | Contents |
| --- | ---: | --- |
| `HOMIGO CARE design prototype.html` | 47 KB | Interactive clickable prototype containing **70 screens**, **14 screen flows**, draft Urdu toggle for 7 core screens (`W01, A01, A03, M01, M05, M08, M10`), 6 UI states, and design system viewer. |
| `HOMIGO CARE design prototype.md` | 771 B | Markdown export of prototype showing legacy **70 screens** / `W04`. |
| `HOMIGO CARE design prototype (1).md` | 839 B | Markdown export showing **112 screens** / `D03b`. |
| `HOMIGO CARE design prototype (2).md` | 894 B | Markdown export showing **112 screens** / `W03`. |
| `HOMIGO CARE design prototype (3).md` | 1.7 KB | Markdown export showing **112 screens** / `W01` (v1). |
| `HOMIGO CARE design prototype (4).md` | 1.7 KB | Markdown export showing **112 screens** / `W01` (v2). |
| `README.md` | 329 B | Default AI Studio GitHub banner README from repo root. |

### 4. Images (18 JPG files in `docs/reference/` + `preview.png` inside assets)

#### Brand Logo Files (with duplicate check via MD5)
| File | Size | Description | Duplicate / Note |
| --- | ---: | --- | --- |
| `1798597524925.jpg` | 318 KB | 3D house + hands + heart icon on white | High-res original (`md5: 98b3ba58...`) |
| `IMG-20260922-WA0003.jpg` | 91 KB | Same 3D icon (WhatsApp compressed) | Visual duplicate of `1798597524925.jpg` |
| `1798597578666.jpg` | 151 KB | Wordmark `HOMIGO CARE` (teal/orange) | High-res original (`md5: c57e59ee...`) |
| `IMG-20260922-WA0004.jpg` | 42 KB | Same wordmark (WhatsApp compressed) | Visual duplicate of `1798597578666.jpg` |
| `1798597626335.jpg` | 152 KB | Tagline `Because Care Begins at Home` | High-res original (`md5: 4e218d02...`) |
| `1798597627353.jpg` | 152 KB | Tagline `Because Care Begins at Home` | **Exact byte-for-byte duplicate** of `1798597626335.jpg` |
| `IMG-20260922-WA0008.jpg` | 41 KB | Same tagline (WhatsApp compressed) | Visual duplicate of `1798597626335.jpg` |

#### Future Mobile Marketplace App Flow Diagrams (DO NOT add to the website!)
| File | Description | Website Status |
| --- | --- | --- |
| `IMG-20260926-WA0055.jpg` | Patient Panel Flow (One user account -> multiple family patient profiles -> booking) | **Excluded from website** (future mobile app) |
| `IMG-20260926-WA0056.jpg` | Nurse Panel Flow (5 levels: Student/Graduate/RN/Specialist/LHV -> Go Live bookings) | Level/doc ideas inform `M16`; booking/pricing/Go Live **excluded** |
| `IMG-20260926-WA0057.jpg` | Care Support Worker Flow (Hospital Companion & Hospital Navigator -> Go Live) | **Excluded from website** (future mobile app) |
| `IMG-20260926-WA0058.jpg` | Doctor Hierarchy & Onboarding Flow (House Officer, MO, GP, Specialist -> Go Live) | Hierarchy informs `M17`; booking/Go Live **excluded** |
| `IMG-20260926-WA0059.jpg` | Complete In-App User Journey (Patient/Provider/Vendor marketplace + GPS OTP) | **Excluded from website** (future mobile app) |
| `IMG-20260926-WA0060.jpg` | Vendor & Facility Onboarding Flow (Pharmacy, Lab, Equipment, Wellness Store) | **Excluded from website** (future mobile app) |
| `IMG-20260926-WA0061.jpg` | Complete Ecosystem Flowchart (8 tracks + Admin booking panel) | **Excluded from website** (future mobile app) |

#### Mobile App Onboarding Slide Mockups (DO NOT claim as live on website!)
| File | Slide Text | Website Status |
| --- | --- | --- |
| `IMG-20261124-WA0021.jpg` | "Hire Verified Nurses Anytime — 24/7" | **Excluded from website** (violates honesty/pre-launch rule) |
| `IMG-20261124-WA0022.jpg` | "Medicines & Tests at Your Door" | **Excluded from website** (not yet live) |
| `IMG-20261124-WA0023.jpg` | "Consult Doctors from Home" | **Excluded from website** (not yet live) |

#### Legacy Spec Screenshot
| File | Description | Note |
| --- | --- | --- |
| `IMG-20261229-WA0150.jpg` | Mobile screenshot of older 25-page 3-project doc (Firestore `slotLocks`, `#0D5C6A` / `#F97E4E` palette) | **Outdated** for website stack & colors; Handoff Guide + V3 win. |
