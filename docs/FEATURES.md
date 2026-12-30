# HOMIGO CARE — Complete Website Features List

> **Source of truth:** `HOMIGO CARE AI Studio Handoff Guide.pdf` (Priority 1) + `HOMIGO_CARE_Website_Blueprint_V3.pdf` (Priority 2) + `HOMIGO_CARE_Website_Blueprint.pdf` (62 pp.) + `HOMIGO CARE design prototype.html`.
> **Product boundary:** Pre-launch healthcare workforce recruitment, credential verification, screening assessment, and professional community website (Islamabad & Rawalpindi first). **NOT** a live patient booking, telemedicine, pharmacy, lab, or emergency dispatch service.

---

## Executive Feature Count Summary

| Category | Features | Release Scope |
| --- | ---: | --- |
| 1. Public Website & Brand Presence | 15 | R0 (9), R2 (1), R3 (3), R4 (2) |
| 2. Global UX, Dual Design (Mobile + Desktop) & Accessibility | 9 | R0–R1 |
| 3. Account, Identity, Auth & Consent | 9 | R1 |
| 4. Applicant Categories & Profile Pathways | 8 | R1 |
| 5. Document Vault & Granular Verification | 8 | R1 |
| 6. Assessment Engine & Student Screening Video | 9 | R2 |
| 7. Application Workflow, Interviews & Decisions | 7 | R1–R2 |
| 8. Member Dashboard, Digital ID & Privacy Controls | 9 | R1–R3 |
| 9. Community, Networking & Communication | 7 | R3–R4 |
| 10. Programmes (Research, Mentorship, Opportunities, Library, Volunteering) | 7 | R3–R4 |
| 11. Institutional Partnerships & MoU Management | 5 | R4 |
| 12. Geographical Zoning, Governance, Leadership & Elections | 5 | R1 (base), R5 (elections) |
| 13. Administration, RBAC, Audit & Operations | 13 | R0–R5 |
| 14. Manual Finance, Payments & Reconciliation | 7 | R4 |
| 15. Notifications, Support, Safeguarding & Search | 6 | R0–R3 |
| 16. Security, Reliability, Privacy & Legal Foundations | 8 | R0–R2 |
| 17. Advanced / Future Phase Website Features | 4 | R5 / Future |
| **TOTAL WEBSITE FEATURES** | **136** | **R0–R5** |

### Exact Totals by Release & Status (parsed from rows below)
- **By Release:** R0 (`19`), R0–R1 (`3`), R1 (`46`), R1/R5 (`1`), R2 (`21`), R2–R3 (`1`), R3 (`17`), R3–R4 (`1`), R4 (`19`), R5 / Future (`8`: `3` R5 + `4` R5/P3 + `1` Future) = **136 total**
- **By Status:** CONFIRMED (`124`), PROPOSED (`5`), PENDING (`2`), FUTURE (`5`) = **136 total**

*(Separately listed at the bottom: **8 Explicitly Excluded / Marketplace App Features** — NOT counted in the 136 website features.)*

---

## 1. Public Website & Brand Presence (15 features)
| # | Feature | Release | Status | Notes |
| --- | --- | --- | --- | --- |
| F-001 | Dual-layout Homepage (Hero, Mission, 4-step joining flow, Planned ecosystem clearly labelled, Team teaser, FAQ teaser) | R0 | CONFIRMED | Headline: *"Building a More Connected Healthcare Future — Together."* |
| F-002 | About, Vision & Mission page (current vs planned roadmap clearly separated) | R0 | CONFIRMED | No *"Pakistan's first"* claims without legal evidence |
| F-003 | Who Can Join category overview (Students, Nurses, Doctors/Dentists, Allied Health, Core Team) | R0 | CONFIRMED | Plain-language eligibility cards |
| F-004 | Category Requirements pre-signup checklist (documents, steps, student-only video notice) | R1 | CONFIRMED | States review is internal, not a govt licence |
| F-005 | Team & Founder page (approved bios, roles, photos, content owner & review date) | R0 | CONFIRMED | Never publish private contacts or CNICs |
| F-006 | FAQ & Contact / Enquiry Form with category routing & unique `HC-XXXXXXXX` reference ID | R0 | CONFIRMED | Stage 1 form exists; needs spam protection (Turnstile) + confidential route |
| F-007 | Confidential safeguarding / clinical safety / misconduct / data-breach reporting route | R0 | CONFIRMED | Separate restricted inbox from general enquiries |
| F-008 | "For Families" interest list page (explicitly NOT booking / NOT emergencies) | R0 | PROPOSED | Waitlist/news opt-in only |
| F-009 | Policies hub (Privacy Policy, Terms of Use, Code of Conduct, Cookies/Analytics notice, Accessibility statement) | R0 | CONFIRMED | Draft awaiting Pakistani legal review |
| F-010 | Public Member Verification lookup by Membership ID or QR scan (`W09/W09b`) | R2 | CONFIRMED | Rate-limited; consented fields + valid/revoked status only |
| F-011 | News, Updates & Monthly Newsletter archive + consent-based subscribe/unsubscribe | R3 | CONFIRMED | Web archive & PDF edition |
| F-012 | Member Stories & Community Impact (consent, editorial review, photo/video permission) | R3 | CONFIRMED | No patient identifiers |
| F-013 | Public Healthcare Resource & Patient Education Centre + Blog/Editorial platform | R3 | CONFIRMED | Clinical reviewer, references, publish/review dates required |
| F-014 | Transparency & Impact Reports + Brand, Media & Press Centre | R3–R4 | CONFIRMED | Reporting period, methodology, verified flag |
| F-015 | Public Institutional Partnerships & Research Overview pages | R4 | CONFIRMED | Apply CTA links to `N01` |

## 2. Global UX, Dual Design (Mobile + Desktop) & Accessibility (9 features)
| # | Feature | Release | Status | Notes |
| --- | --- | --- | --- | --- |
| F-016 | **Android Mobile-first UI (360/390/412 px):** single column, sticky bottom primary CTA, 5-item bottom tab bar for signed-in users, bottom sheets, numeric keyboards | R0 | CONFIRMED | Min 48 px touch targets; zero horizontal overflow |
| F-017 | **Desktop / Laptop UI (768/1280/1440 px):** sticky top navigation bar, collapsible left sidebar for Member/Admin portals, side-by-side review & multi-column grids | R0 | CONFIRMED | Unified visual system across breakpoints |
| F-018 | Bilingual English (LTR) & Urdu (RTL) with centralized translation keys & persisted choice | R0 | CONFIRMED | `Noto Nastaliq Urdu` (+2 px size, line-height 1.9); human review required |
| F-019 | Official brand assets integration (transparent PNG/WebP logos, SVG wordmarks, favicons, OG 1200x630) | R0 | CONFIRMED | Assets ready in `docs/reference/extracted/assets/`; white logo on teal |
| F-020 | Installable PWA (manifest, service worker, brand splash, icons 192/512/maskable) | R1 | CONFIRMED | Never cache private documents or sensitive API payloads |
| F-021 | Complete 7 standard screen states (Loading skeleton, Empty, Success, Error, Offline, Expired session, No permission / 404 / Maintenance) | R0 | CONFIRMED | Plain English & Urdu wording |
| F-022 | WCAG 2.1 AA accessibility (contrast rules, focus ring 3px `#FF7D43`, semantic HTML, keyboard nav, screen-reader labels, status never colour-only) | R0 | CONFIRMED | Ink text on `#FF7D43` orange buttons |
| F-023 | Low-bandwidth optimisation & motion rules (100–350ms transform/opacity only, `prefers-reduced-motion`, first page <500 KB, <3s on 4G) | R0 | CONFIRMED | No heavy 3D libraries |
| F-024 | SEO foundation (unique titles/descriptions, `sitemap.xml`, `robots.txt`, separate Urdu URLs, block portal/admin indexing) | R0 | PROPOSED | Organization JSON-LD with verified facts only |

## 3. Account, Identity, Auth & Consent (9 features)
| # | Feature | Release | Status | Notes |
| --- | --- | --- | --- | --- |
| F-025 | Unified single account (one person, multiple approved roles; UUID primary key — never CNIC/phone/email) | R1 | CONFIRMED | Via Supabase Auth |
| F-026 | Sign up with email/mobile + strong password (10–64 chars) & mandatory policy consent | R1 | CONFIRMED | Records policy version + timestamp |
| F-027 | 6-digit OTP verification (email/SMS; WhatsApp conditional on lawful integration & consent) | R1 | CONFIRMED | Resend timer & rate limiting |
| F-028 | Sign in, session management, sign out everywhere | R1 | CONFIRMED | Secure sessions |
| F-029 | Password recovery flow (OTP -> new password -> invalidate all other sessions + security notice) | R1 | CONFIRMED | Server-verified reset |
| F-030 | Privileged Admin MFA (mandatory) & optional Member MFA | R1 | CONFIRMED | Required before real data collection |
| F-031 | Age & guardian handling model | R1 | PENDING | Original: <12 / 12–20 guardian, >21 self; V3 Proposed: 18+ self, <18 guardian (lawyer to confirm) |
| F-032 | Declarations & consent ledger (append-only policy version, timestamp, withdrawal history) | R1 | CONFIRMED | Accuracy, no patient data, Code of Conduct |
| F-033 | Emergency contact & trusted person module (separate explicit consent, restricted access) | R2 | CONFIRMED | Optional |

## 4. Applicant Categories & Profile Pathways (8 features)
| # | Feature | Release | Status | Notes |
| --- | --- | --- | --- | --- |
| F-034 | Configurable shared applicant record with category-specific sections & reviewer routing | R1 | CONFIRMED | No duplicate disconnected forms |
| F-035 | Personal details step with autosave & offline draft preservation (`Not saved yet` indicator) | R1 | CONFIRMED | Legal name, DOB, location, optional WhatsApp/photo |
| F-036 | Student Academic Profile (programme, institution, semester, GPA/scale, top 3 achievements, first-semester transcript exception) | R1 | CONFIRMED | Student ID card mandatory/recommended = PENDING |
| F-037 | Student Clinical Exposure Portfolio (repeatable placement entries, hours, reflection, optional evidence; zero patient identifiers) | R1 | CONFIRMED | Labels entries Self-reported vs Evidence-verified |
| F-038 | Mandatory CV upload (all categories) + downloadable templates | R1 | CONFIRMED | Built-in CV Builder (`M06`) = PROPOSED |
| F-039 | Nursing Professionals pathway (BSN, Post-RN BSN, Diploma, LHV, CMW, CNA, Midwife, Specialty; PNMC verification) | R1 | CONFIRMED | Distinct scopes; experience bands = PENDING |
| F-040 | Doctors & Dental pathway (MBBS, House Officer, GP, MO, Specialist, Surgeon, Consultant, BDS; PMDC register check) | R1 | CONFIRMED | No doctor MCQ approved by default |
| F-041 | Allied Health & Core Team pathways (DPT, Pharm-D, MLT, Imaging, OT, etc. w/ AHPC checks; non-clinical Core Team roles w/ portfolio link) | R1 | CONFIRMED | Explicit scope limits (e.g., Pharm Tech B ≠ Pharmacist) |

## 5. Document Vault & Granular Verification (8 features)
| # | Feature | Release | Status | Notes |
| --- | --- | --- | --- | --- |
| F-042 | Private object storage vault (Supabase private buckets, encrypted at rest/transit, zero public URLs) | R1 | CONFIRMED | Never use Google Drive as vault |
| F-043 | Upload validation (extension, MIME, file signature, size limit, malware scan before staff access) | R1 | CONFIRMED | PDF/DOC/DOCX confirmed; JPG/PNG/HEIC w/ compression = PROPOSED |
| F-044 | Resumable/retry uploads with progress %, file preview, replacement & full version history | R1 | CONFIRMED | Old versions retained for audit |
| F-045 | Short-lived signed URLs for authorised viewers only (e.g., 5-min expiry, every view logged) | R1 | CONFIRMED | Rejects un-scanned or unauthorised requests |
| F-046 | Document expiry tracking & renewal reminders | R1 | CONFIRMED | Reusing a doc does NOT auto-verify it |
| F-047 | Granular document status workflow (`Not uploaded -> Submitted -> Under review -> Verified / Rejected / Evidence required / Expired`) | R1 | CONFIRMED | Captures reviewer, timestamp, reason, issuer checked |
| F-048 | Independent 5-dimension verification status (Identity, Academic, Registration, Specialist, Exposure/Experience) | R1 | CONFIRMED | Never show one generic "Verified" badge for all |
| F-049 | Automated completeness checker on application submission & draft resume | R1 | CONFIRMED | Highlights exact missing items |

## 6. Assessment Engine & Student Screening Video (9 features)
| # | Feature | Release | Status | Notes |
| --- | --- | --- | --- | --- |
| F-050 | 5-stage mandatory student assessment (General, Academic, Discipline, Clinical Scenarios, Patient Education) | R2 | CONFIRMED | 7/10 pass per stage; no compensation |
| F-051 | Proposed Nursing assessment track (foundational, professional, scenarios, optional specialty) | R2 | PROPOSED | Doctors explicitly excluded from MCQs |
| F-052 | Server-authoritative timed exam engine (one question at a time, shuffled order, answer keys never sent to browser) | R2 | CONFIRMED | Timings: 20s/30s original vs 45s/75s V3 PROPOSED |
| F-053 | Retake cooldown & policy enforcement (7-day wait) | R2 | CONFIRMED | All 5 stages (confirmed) vs failed-only within 30 days (PROPOSED) |
| F-054 | Connection-loss handling, technical fault voiding, and accessibility time-multiplier accommodations | R2 | CONFIRMED | Dropped connection never silently fails a stage |
| F-055 | Integrity signals (watermark, tab-switch logging, rate limits, single open attempt) | R2 | CONFIRMED | Human review required; never auto-fail from AI/1 flag |
| F-056 | Versioned Question Bank with peer-review (author ≠ reviewer), explanations, sources & status lifecycle | R2 | CONFIRMED | Assessment Admin only |
| F-057 | Stage 5 manual evaluation rubric (Accuracy/safety 4, Clarity 2, Professionalism 2, Referral limits 2) + conflict declaration | R2 | CONFIRMED | Unsafe statement fails stage regardless of score |
| F-058 | Student 1-minute screening video (intro or patient education; Urdu/English/bilingual; pending/submitted/review/accepted/resubmit) | R2 | PENDING | Drive link (confirmed) vs private direct upload 60–75s (V3 PROPOSED; note 50 MB free-tier limit) |

## 7. Application Workflow, Interviews & Decisions (7 features)
| # | Feature | Release | Status | Notes |
| --- | --- | --- | --- | --- |
| F-059 | Full 13-status application state machine (`Draft` through `Approved / Rejected / Withdrawn`) with permission-checked transitions | R1 | CONFIRMED | Every transition server-validated & logged |
| F-060 | Review & Submit summary page with missing-item blockers & mandatory declarations | R1 | CONFIRMED | Allows Save Draft anytime |
| F-061 | Application status timeline & "Next Action" guidance card | R1 | CONFIRMED | Shows exact evidence/video/interview tasks |
| F-062 | Role-based interview scheduling (online/in-person, PKT timezone, venue/link, calendar export, reschedule/cancel history) | R2 | CONFIRMED | Required by category/role/reviewer |
| F-063 | Structured interview evaluation form (communication, professionalism, notes, recommendation, conflict declaration) | R2 | CONFIRMED | Interviewers recommend only; cannot approve |
| F-064 | Separate Final Membership Decision (Admin/Super Admin only; distinct from credential review & clinical eligibility) | R2 | CONFIRMED | Reason required; triggers audit & notice |
| F-065 | Appeal & additional evidence resubmission workflow + withdrawal from any open status | R2 | CONFIRMED | Retains full history |

## 8. Member Dashboard, Digital ID & Privacy Controls (9 features)
| # | Feature | Release | Status | Notes |
| --- | --- | --- | --- | --- |
| F-066 | Member Dashboard (welcome, profile completion %, pending actions, verification by dimension, upcoming items, notices) | R1 | CONFIRMED | Bottom tab bar on Android; left sidebar on Desktop |
| F-067 | Customisable Member Profile (bio, skills, research, publications, exposure, volunteering) with section visibility | R1 | CONFIRMED | Public / Members only / Private; verified fields locked |
| F-068 | Privacy & Consent settings (directory opt-in, newsletter, WhatsApp, cookies/analytics) | R1 | CONFIRMED | Separate explicit consents |
| F-069 | Data export, correction, deactivation & deletion request workflows (`P05`) | R1 | CONFIRMED | Explains lawful retention limits |
| F-070 | Unique Membership ID Card & QR Code (`M20`) with explicit "not a professional licence" disclaimer | R2 | CONFIRMED | Links to public verification `W09b` |
| F-071 | Downloadable Web Membership Wallet & PDF card (`S07`) | R3 | CONFIRMED | Google/Apple Wallet = Phase 3/R5 |
| F-072 | Digital Certificates (events, workshops, volunteering, research, leadership) with unique ID & QR verification | R3 | CONFIRMED | Status: valid / revoked / superseded |
| F-073 | Digital Professional Portfolio (achievements, research, volunteering, publications) | R3 | CONFIRMED | Distinguishes self-reported vs verified |
| F-074 | Endorsements & Recommendations module (`S08`) | R4 | CONFIRMED | Displayed only with consent |

## 9. Community, Networking & Communication (7 features)
| # | Feature | Release | Status | Notes |
| --- | --- | --- | --- | --- |
| F-075 | Permission-gated community access (approved members only; non-approved applicants blocked server-side) | R3 | CONFIRMED | Can be restricted/revoked by Admin |
| F-076 | Activity Feed & Discussion Forum (posts, threaded replies, reactions, pins, moderation queue, report & appeal) | R3 | CONFIRMED | Bans patient data, misinformation, harassment |
| F-077 | Interest-based Groups (ICU, nursing students, public health, research, AI; open or restricted; moderators) | R3 | CONFIRMED | Never exposes private documents |
| F-078 | Direct Messaging (1:1 & group, connection requests, block/report, file scanning, rate limits, retention) | R3 | CONFIRMED | Do NOT claim E2E encryption unless implemented & tested |
| F-079 | Events & Personal Calendar (day/week/month, RSVP, reminders, timezone, export) | R3 | CONFIRMED | Covers webinars, interviews, deadlines, meetings |
| F-080 | Live Audio/Video Rooms (journal clubs, Q&A, speaker/host roles, waiting room, consent-only recording) | R3 | CONFIRMED | Uses external provider; not built from scratch |
| F-081 | Informal Polls & Research Surveys (distinct from official elections; ethics/consent required for surveys) | R3 | CONFIRMED | Research surveys need ethics review |

## 10. Programmes (7 features)
| # | Feature | Release | Status | Notes |
| --- | --- | --- | --- | --- |
| F-082 | Knowledge & Resource Library (guidelines, career guides, templates; metadata, access levels, search, bookmark, report outdated) | R3 | CONFIRMED | Clinical reviewer required for clinical items |
| F-083 | Mentorship & Career Guidance (mentor profiles, mentee requests, 1:1/group scheduling, feedback, admin oversight) | R3 | CONFIRMED | Not clinical supervision, therapy, or job guarantee |
| F-084 | Opportunities & Career Portal (internships, placements, jobs, fellowships, courses, conferences; filters, bookmarks, source labels) | R3 | CONFIRMED | Labels: origin-verified / HOMIGO-reviewed / member-shared |
| F-085 | Research & Innovation Hub (project listings, team formation, collaborator discovery, ethics status tracking) | R4 | CONFIRMED | Listing ≠ ethics approval or funding guarantee |
| F-086 | Consent-based Public/Member Directory (`C09`) | R4 | CONFIRMED | Opens at **50 consenting approved members** (after R3) |
| F-087 | Volunteer Management (applications, tasks, attendance, hours, supervisor review, certificates) | R4 | CONFIRMED | Clinical volunteering requires legal/supervision compliance |
| F-088 | Scholarships, Financial Support, Recognition Awards & Contribution Points (`S01/S02`) | R4 | CONFIRMED | Verified contributions only; never for likes/posting volume; levels/amounts PENDING |

## 11. Institutional Partnerships & MoU Management (5 features)
| # | Feature | Release | Status | Notes |
| --- | --- | --- | --- | --- |
| F-089 | Institutional Partnership Application (universities, hospitals, labs, NGOs, clinics; legal & representative verification) | R4 | CONFIRMED | Applying ≠ verified partner |
| F-090 | Institutional Status Tracking (`Pending -> Under review -> Evidence required -> Verified / Rejected / Suspended / Expired / Terminated`) | R4 | CONFIRMED | Clear progress timeline |
| F-091 | Verified Institutional Dashboard (org profile, authorised representatives, proposals, history) | R4 | CONFIRMED | Views member apps only with explicit member consent |
| F-092 | Institutional Opportunity / Training / Event Submission (routes to admin approval) | R4 | CONFIRMED | Never auto-published |
| F-093 | MoU & Agreement Management (parties, scope, versions, signatures, renewal/expiry reminders, audit trail) | R4 | CONFIRMED | MoU ≠ statutory accreditation |

## 12. Geographical Zoning, Governance, Leadership & Elections (5 features)
| # | Feature | Release | Status | Notes |
| --- | --- | --- | --- | --- |
| F-094 | Geographical Zoning hierarchy (Pakistan -> Province -> City/District -> Zone; Islamabad/Rawalpindi first; relocation requests) | R1 | CONFIRMED | Separate from profession; displays general zone only |
| F-095 | Leadership structure & distinction between Founder/Executive authority vs elected authority | R5 | CONFIRMED | 1-year elected term; no default private-data access |
| F-096 | Committees management (Research, Nursing, Medical, Allied, Student, Events, Ethics, Career, Scholarships) | R5 | CONFIRMED | Activate only with real mandate, lead & work plan |
| F-097 | Election system (separate constituencies, frozen voter list, secret ballot, 1 vote/position, 30% quorum -> 7d extend -> 30d fresh w/ 20% quorum) | R5 | CONFIRMED | Detailed nomination/tie/threshold rules = PENDING |
| F-098 | International leadership & membership expansion | Future | FUTURE | After operational capacity |

## 13. Administration, RBAC, Audit & Operations (13 features)
| # | Feature | Release | Status | Notes |
| --- | --- | --- | --- | --- |
| F-099 | Admin Content Manager (`D08`: draft -> review -> publish -> archive, edit history, preview) | R0 | CONFIRMED | Covers Home, Team, News, Policies |
| F-100 | Admin Application Queue (`D01`: counts, filters, oldest-first sorting, tablet-usable) | R1 | CONFIRMED | Desktop-first |
| F-101 | Split-pane Application Review (`D02`: dimensions, short-lived file preview, required reason; cannot approve membership if verifier) | R1 | CONFIRMED | Separation of duties |
| F-102 | Granular RBAC & User/Role Management (`D09`: Founder Super Admin, Platform Super Admin, App Admin, Verifier, Assessment, Interview, Community, Events, Research, Institutional, Finance, Security, Compliance) | R1 | CONFIRMED | Scoped, expiring grants; re-auth required; no self-grant |
| F-103 | Immutable Read-Only Audit Log (`D10`: auth, roles, file views, decisions, exports, settings) + export | R1 | CONFIRMED | No passwords/OTPs; admins cannot edit/delete |
| F-104 | Settings & Module Feature Flags (`D13`: enable/disable Community, Research, Finance, Elections; active receiving account config) | R1 | CONFIRMED | Keeps unfinished modules hidden |
| F-105 | Translation Manager (`D14`: manage centralized EN/UR strings) | R1 | CONFIRMED | Supports fluent Urdu review |
| F-106 | Admin Question Bank & Video/Stage-5 Review Queue (`D03/D03b/D04`) | R2 | CONFIRMED | Peer review + conflict check |
| F-107 | Admin Interviews & Membership Decision Console (`D05/D06/D22`) | R2 | CONFIRMED | Approve/Request evidence/Reject |
| F-108 | Members Directory Admin (`D07`: search, status, suspend/revoke immediately) | R2 | CONFIRMED | Revoked role loses access immediately |
| F-109 | Moderation Reports, Tickets & Programmes Manager (`D16/D17`) | R2–R3 | CONFIRMED | Content moderation + programme approvals |
| F-110 | Institution Verification, Risk/Compliance Register & Analytics Dashboards (`D15/D19/D20`) | R4 | CONFIRMED | Tracks KPIs separately (registered/active/approved/verified) |
| F-111 | Election Manager & Emergency Admin Recovery Account (`D18`) | R1/R5 | CONFIRMED | Independent recovery creds/MFA + second trusted holder (PROPOSED) |

## 14. Manual Finance, Payments & Reconciliation (7 features)
| # | Feature | Release | Status | Notes |
| --- | --- | --- | --- | --- |
| F-112 | Dynamic authorised fee categories, discounts, waivers & optional instalments | R4 | CONFIRMED | **No payment gateway at launch;** no fee currently confirmed |
| F-113 | Admin-managed EasyPaisa / JazzCash receiving accounts (effective dates, approval, audit) | R4 | CONFIRMED | Never hardcoded in public source code |
| F-114 | Manual payment proof submission (method, amount, TXN ID, date, receipt screenshot) | R4 | CONFIRMED | Screenshot alone ≠ verified proof |
| F-115 | Finance verification against actual receiving account + duplicate TXN / mismatch flagging | R4 | CONFIRMED | Separation of duties (Verify / Refund / Audit) |
| F-116 | Digital acknowledgement receipt & PDF (issued ONLY after verification) | R4 | CONFIRMED | Not a tax/donation receipt unless legally configured |
| F-117 | Refund & dispute workflow (`D21`) | R4 | CONFIRMED | Refund policy/timelines = PENDING |
| F-118 | Reconciliation reports (CSV/XLSX import, matched/unmatched/duplicate/disputed) & Budget/Expense/Audit tracking | R4 | CONFIRMED | Daily/monthly/annual reports |

## 15. Notifications, Support, Safeguarding & Search (6 features)
| # | Feature | Release | Status | Notes |
| --- | --- | --- | --- | --- |
| F-119 | Multi-channel Notifications (in-app, email; SMS configured; WhatsApp future w/ consent) | R1 | CONFIRMED | Critical security/application notices cannot be disabled |
| F-120 | Notification Centre & category preferences (`M15/S10`) | R1 | CONFIRMED | Read/unread + delivery status |
| F-121 | Support Ticketing System (`M22/S09`: ref #, category, priority, assignee, attachments, escalation, closure reason) | R2 | CONFIRMED | Publish SLA only when staffed |
| F-122 | Feedback, Feature Suggestions & Organisational Proposals routing | R2 | CONFIRMED | Anonymous option where appropriate |
| F-123 | Unified Global Search (public content vs member content; permission-aware) | R3 | CONFIRMED | Private files & chats NEVER indexed |
| F-124 | Privacy-aware cookie/analytics consent banner & anonymous stats tracking | R0 | PROPOSED | Off until user consents; never sends PII |

## 16. Security, Reliability, Privacy & Legal Foundations (8 features)
| # | Feature | Release | Status | Notes |
| --- | --- | --- | --- | --- |
| F-125 | Database Row-Level Security (Supabase RLS, deny by default) + server-side Edge Function guards | R0–R1 | CONFIRMED | Positive & negative permission tests required |
| F-126 | Spam protection (honeypot + Cloudflare Turnstile / rate limiting + attachment limits) | R0 | CONFIRMED | Stage 1 only has honeypot; Turnstile pending |
| F-127 | Web security baseline (HTTPS, XSS/CSRF/SQLi/SSRF/brute-force protection, secret management) | R0–R1 | CONFIRMED | Never put `service_role` key in client bundle |
| F-128 | Automated encrypted backups + tested staging restore (PROPOSED RPO 24h / RTO 48h) | R1 | CONFIRMED | Requires paid Supabase plan before real docs |
| F-129 | Monitoring, alerting, uptime/error tracking & maintenance mode | R1 | CONFIRMED | Actionable alerts, no fake telemetry UI |
| F-130 | Dev / Staging (UAT) / Production environments with versioned SQL migrations & rollback | R0–R1 | CONFIRMED | Never edit already-run migrations |
| F-131 | Data classification (Public / Member-only / Confidential / Highly restricted) & retention defaults | R1 | CONFIRMED | Lawyer to confirm retention periods |
| F-132 | Documented 6-step Data Breach Response plan (contain, preserve, assess, decide 72h, notify, fix) | R1 | PROPOSED | Governed by Security/Compliance + Legal |

## 17. Advanced / Future Phase Website Features (4 features)
| # | Feature | Release | Status | Notes |
| --- | --- | --- | --- | --- |
| F-133 | HOMIGO CARE Academy / LMS | R5 / P3 | FUTURE | Explicitly NOT Phase 1 |
| F-134 | Public AI FAQ & Member Assistant (EN/UR, cited approved sources, human escalation, zero clinical diagnosis) | R5 / P3 | FUTURE | Clearly identifies itself as AI |
| F-135 | Google / Apple Wallet Membership Pass | R5 / P3 | FUTURE | After web card & PDF wallet |
| F-136 | Donations / Fundraising Portal & shared API readiness for future Flutter apps | R5 / P3 | FUTURE | Reuses same Supabase project & identity |

---

## Explicitly EXCLUDED from the Website (8 items — Do NOT Build)
*(Per Handoff Guide Priority 1, Blueprint V3 Sec 33, and Master Blueprint Sec 30)*

1. **Patient & Family Care Booking / Home-care Dispatch Portal** (from `IMG-20260926-WA0055/59/61` — belongs to separate future mobile marketplace app, pending IHRA/PHC licensing).
2. **EHR / Patient Profiles / Prescriptions / Medical Records / Diagnosis / Clinical Decision Support** (never collect identifiable patient data on the website).
3. **Commercial Vendor Marketplace** (Pharmacy Store, Diagnostic Lab booking, Medical Equipment Rental, Wellness Store from `IMG-20260926-WA0060/61` — future app only).
4. **Live Go-Live Pricing / GPS OTP Visit Tracking / Care Support Worker Booking** (`IMG-20260926-WA0056/57/58/59` — future app only).
5. **Pre-launch False Claims** ("Hire Verified Nurses 24/7", "Medicines & Tests at Your Door", "Consult Doctors from Home" from `IMG-20261124-WA0021–23`).
6. **Online Payment Gateway at Launch** (use approved manual EasyPaisa/JazzCash proof verification only).
7. **Standalone "Developer Agreement & Technical Handover Checklist" Website Module** (explicitly rejected by owner).
8. **Standalone "Incident & Emergency Management Centre" Module** (explicitly rejected; keep confidential reporting + Risk/Compliance instead).
