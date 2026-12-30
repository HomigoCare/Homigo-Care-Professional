# HOMIGO CARE — Complete Screens Specification (`112` Unique Screens)

> **Verified Screen Count:**
> - **70 screens** implemented interactively in `docs/reference/HOMIGO CARE design prototype.html`
> - **+ 42 additional screens** specified in `docs/reference/HOMIGO_CARE_Website_Blueprint.pdf` (62 pp., Sec 36A, pp. 43–47)
> - **= 112 TOTAL unique screens** across 10 functional groups.

## Screen Count Breakdown by Group

| # | Group | Count | IDs | Source |
| --- | --- | ---: | --- | --- |
| 1 | Public Website | 19 | `W01–W09, W09b, W10–W18` | 12 in HTML + 7 in 62p PDF |
| 2 | Onboarding | 2 | `W00, O01` | 2 in 62p PDF |
| 3 | Account & Authentication | 5 | `A01–A05` | 5 in HTML |
| 4 | Applicant Flows | 17 | `M01–M09, M11–M14, M16–M19` | 17 in HTML |
| 5 | Assessment Engine (Extended) | 7 | `Q01–Q07` | 7 in 62p PDF |
| 6 | Member Portal | 6 | `M10, M15, M20–M23` | 6 in HTML |
| 7 | Community & Programmes | 13 | `C01–C13` | 13 in HTML |
| 8 | Member Services (Extended) | 10 | `S01–S10` | 10 in 62p PDF |
| 9 | Policies & Legal | 6 | `P01–P06` | 6 in 62p PDF |
| 10 | Admin Platform | 23 | `D01–D03, D03b, D04–D22` | 13 in HTML + 10 in 62p PDF |
| 11 | Institutional Portal | 4 | `N01–N04` | 4 in HTML |
| | **GRAND TOTAL** | **112** | | **70 HTML + 42 PDF** |

*(By Release: R0 = 15, R1 = 30, R2 = 24, R3 = 18, R4 = 22, R5 = 3.)*

---

## Dual-Design Rules (Android Mobile + Desktop / Laptop)

| Area | Android Mobile (`360px`, `390px`, `412px`) | Desktop / Laptop (`768px`, `1280px`, `1440px`) |
| --- | --- | --- |
| **Public Site (`W`, `P`)** | Sticky compact top bar (Logo + Login + Menu drawer), 1-column cards, sticky bottom orange CTA for thumb reach | Full top horizontal nav bar (Home, About, Who can join, News, Contact, EN/UR, Login, Join), 2-column hero, 4-step horizontal timeline, max-width `1080–1280px` |
| **Applicant / Member (`M`, `C`, `S`)** | 5-tab bottom nav (`Home`, `Apply`, `Docs`, `Alerts`, `Me`), stacked cards, bottom sheets for add/upload, numeric keyboard for OTP/phone/CNIC | Left collapsible Deep/Dark Teal sidebar (`230px`), multi-column dashboard cards & stat grid, side-by-side panels |
| **Assessment (`M11`, `Q01–Q06`)** | Full-screen distracted-free (NO bottom tabs/side menu), sticky timer bar, stacked A–D cards, bottom `Lock answer` button | Centered clean max-width `760px` card, NO side menu, top exit/timer header |
| **Admin (`D01–D22`)** | Horizontal quick-filter chips, stacked review cards (tablet-usable; warning where desktop recommended) | Fixed dark-teal left sidebar (`Queue, Review, Questions, Videos, Decisions, Interviews, Members, Content, Roles, Audit, Finance, Settings`), split-pane document viewer + review panel |
| **Universal Rules** | Touch targets `>= 48px`, no sideways scroll at `360px`, tables convert to cards on mobile, all 7 states (Loading skeleton, Empty, Success, Error, Offline, Expired session, No permission) | Keyboard accessible, `3px solid #FF7D43` focus ring, WCAG 2.1 AA contrast (Ink text on orange buttons), Urdu RTL mirrors layout cleanly |

---

## Complete 112-Screen Register

### 1. Public Website (19 screens) — Access: Anyone
| ID | Screen Name | Release | Source | Purpose, Key Contents & Actions | Navigation |
| --- | --- | --- | --- | --- | --- |
| `W01` | Home | R0 | HTML | Hero, mission, 4-step joining timeline, planned ecosystem chips, team teaser, FAQ teaser. Actions: `Join Community`, `Explore Mission`. | -> `W03, W02, W05, W07, W12, S01` |
| `W02` | About and vision | R0 | HTML | Problem, mission, separated Current (Network) vs Planned (Home care) roadmap. | -> `W03, W10` |
| `W03` | Who can join | R0 | HTML | 5 category cards (Students, Nurses, Doctors/Dentists, Allied Health, Core Team). | -> `W04` |
| `W04` | Category requirements | R1 | HTML | Pre-signup checklist (CV, transcript, 1-min video, 5-stage test) + internal-review notice. | -> `A01` |
| `W05` | Team and founder | R0 | HTML | Approved names, roles, bios & photos only (never private contact/CNIC). | -> `W07` |
| `W06` | News and resources | R3 | HTML | Filterable chips (News, Blog, Patient education, Events), reviewed badges, newsletter CTA. | -> `W07, W12` |
| `W07` | FAQ and contact | R0 | HTML | Search questions, accordion FAQs, enquiry form (type, name, email, message), spam protection, confidential safety route notice. | -> `W08` |
| `W08` | Enquiry received | R0 | HTML | Confirmation banner + unique reference ID (`HC-XXXXXXXX`). | -> `W01` |
| `W09` | Verify a member | R2 | HTML | Membership ID input (`HC-0000-XXXXXX`) or QR scan option. | -> `W09b` |
| `W09b` | Verification result | R2 | HTML | Public consented facts only, `Valid/Revoked/Expired` badge, "not a licence" disclaimer. | -> `W09` |
| `W10` | For families | R0 | HTML | **PROPOSED.** Planned home-care interest list (NOT booking / NOT emergency); name, email/mobile, consent. | -> `W08` |
| `W11` | Policies | R0 | HTML | Index cards linking to Privacy, Terms, Code of Conduct, Cookies, Data requests, Assessment rules, Accessibility. | -> `P01–P06, W18` |
| `W12` | News and newsletter | R3 | PDF | Newsletter email opt-in, consent checkbox, web archive & PDF editions. | -> `W01` |
| `W13` | Member stories | R3 | PDF | Consented stories (students, professionals, volunteers, partners). | -> `W01` |
| `W14` | Impact and transparency | R4 | PDF | Verified metrics, reporting period, methodology & status. | -> `W01` |
| `W15` | Brand and press | R3 | PDF | Approved logos, brand guidelines, bios, press kit, media enquiry form (publication, question). | -> `W08` |
| `W16` | Institutional partnerships | R4 | PDF | Public partnership overview + `Apply` CTA. | -> `N01` |
| `W17` | Research and innovation | R4 | PDF | Public overview of research mission & how to collaborate. | -> `W03, A01` |
| `W18` | Accessibility | R0 | PDF | Language/Urdu, keyboard/screen-reader, contrast/text-size & assessment accommodation options. | -> `W11` |

### 2. Onboarding (2 screens) — Access: Anyone
| ID | Screen Name | Release | Source | Purpose & Actions | Navigation |
| --- | --- | --- | --- | --- | --- |
| `W00` | Splash | R0 | PDF | Full brand mark (logo icon + wordmark + tagline) + `Get started` button (PWA/first visit). | -> `O01` |
| `O01` | Welcome slides | R0 | PDF | Intro carousel explaining the **pre-launch professional community** (use honest wording — NOT marketplace slides!). | -> `W01, W03, A01` |

### 3. Account & Authentication (5 screens) — Access: Anyone / Signing Up
| ID | Screen Name | Release | Source | Purpose, Key Fields & Validation | Navigation |
| --- | --- | --- | --- | --- | --- |
| `A01` | Sign up | R1 | HTML | Full legal name (2–80), Email (valid, unique), Mobile (`03XXXXXXXXX` / `+923XXXXXXXXX`), Password (10–64 + show/hide), Accept Terms/Privacy checkbox. | -> `A02, A03, P01` |
| `A02` | Verify code | R1 | HTML | 6-digit OTP boxes (LTR numeric keyboard), 45s resend timer. | -> `M01` |
| `A03` | Sign in | R1 | HTML | Email/mobile + password (show/hide). | -> `M10, A04, A01` |
| `A04` | Forgot password | R1 | HTML | Email/mobile -> send recovery OTP. | -> `A05` |
| `A05` | New password | R1 | HTML | 6-digit OTP + new password + repeat password; signs out all other sessions. | -> `A03` |

### 4. Applicant Flows (17 screens) — Access: Signed-in Applicant (own records only)
| ID | Screen Name | Release | Source | Purpose, Key Fields & Actions | Navigation |
| --- | --- | --- | --- | --- | --- |
| `M01` | Choose category | R1 | HTML | Large selection tiles: Student, Nurse, Doctor/Dentist, Allied Health, Core Team. | -> `M02, M16–M19` |
| `M02` | Personal details | R1 | HTML | Step 1/5 (autosaved): Legal name, DOB (age rule checked), Province, City, optional WhatsApp. | -> `M03` |
| `M03` | Academic profile | R1 | HTML | Step 2/5 (Students): Programme, Institution, Semester, GPA/scale, Top 3 achievements. | -> `M04` |
| `M04` | Clinical exposure | R1 | HTML | Step 3/5 (Students): Repeatable placements (hospital, ward, dates/hours, reflection; NO patient data warning). | -> `M05` |
| `M05` | Documents | R1 | HTML | Step 4/5: Private upload cards (CV mandatory, Transcript, CNIC, Student ID), status badges, camera/file picker, replace/versioning. | -> `M06, M07` |
| `M06` | CV builder | R1 | HTML | **PROPOSED.** Simple structured CV builder (summary, education, skills, rotations, certificates) -> preview & save. | -> `M05` |
| `M07` | Review and submit | R1 | HTML | Step 5/5: Summary cards, missing-item blockers, 3 mandatory declaration checkboxes, `Submit` / `Save draft`. | -> `M08, M10` |
| `M08` | Application status | R1 | HTML | Reference ID, top "Next step" action card, timeline (`Submitted -> Under review -> Assessment -> Video -> Interview -> Decision`). | -> `M13, M15` |
| `M09` | Assessment rules | R2 | HTML | 5 stages overview, 7/10 pass rule, question timings, retake wait, accommodation link, consent checkbox. | -> `Q01, M22` |
| `M11` | Question | R2 | HTML | **Full screen, no nav.** Progress bar, server-synced timer, 1 question, 4 cards (A–D), `Lock answer`. | -> `M12, Q02–Q04` |
| `M12` | Assessment results | R2 | HTML | Stage-by-stage score table (Stages 1–4 auto, Stage 5 manual/pending), retake date if failed. | -> `M13` |
| `M13` | One-minute video | R2 | HTML | Student-only intro / patient education (Urdu/EN/bilingual), rules, upload or link (**PENDING** method), status badge. | -> `M14` |
| `M14` | Interview | R2 | HTML | Scheduled PKT date/time, online link or venue, `Add to calendar`, `Ask to reschedule`. | -> `M22, M10` |
| `M16` | Nurse profile | R1 | HTML | Pathway (BSN/Post-RN/Diploma/LHV/CMW/CNA), institution/year, PNMC #, specialty (needs evidence), employer/ward/role. | -> `M05` |
| `M17` | Doctor profile | R1 | HTML | MBBS/BDS, institution/year, PMDC #, category/specialty (NO student MCQ by default). | -> `M05` |
| `M18` | Allied health profile | R1 | HTML | Profession, degree/diploma type, AHPC/regulator #, scope-limited skills. | -> `M05` |
| `M19` | Core team application | R1 | HTML | Non-clinical role, skills/experience, `https://` portfolio link, availability/motivation. | -> `M05` |

### 5. Assessment Engine Extended (7 screens) — Access: Eligible Signed-in Applicant
| ID | Screen Name | Release | Source | Purpose & Actions | Navigation |
| --- | --- | --- | --- | --- | --- |
| `Q01` | Stage instructions | R2 | PDF | Per-stage rules (10 Qs, seconds/Q, 7 to pass, no back-nav notice), quiet-place checkbox, `Start stage`. | -> `M11` |
| `Q02` | Stage result | R2 | PDF | Pass/fail circle (`X/10`), pass mark 7, next stage or `See retake date`. | -> `M11, Q05, Q06` |
| `Q03` | Time is up | R2 | PDF | Displayed when server timer expires on a question; auto-locks & advances. | -> `M11` |
| `Q04` | Connection lost | R2 | PDF | Offline state preserving saved answers; shows resume rule (time left vs unanswered), `Reconnect`, `Report problem`. | -> `M11, Q07` |
| `Q05` | Retake waiting period | R2 | PDF | Shows 7-day cooldown countdown & eligible retake date. | -> `M10` |
| `Q06` | Stage 5: patient education | R2 | PDF | Text explanation/prompt (10–2000 chars, no patient identifiers) for human rubric review. | -> `M12` |
| `Q07` | Accommodation and appeal | R2 | PDF | Form for time accommodations, technical interruption report, or assessment appeal. | -> `M15` |

### 6. Member Portal (6 screens) — Access: Signed-in User (own records only)
| ID | Screen Name | Release | Source | Purpose, Key Contents & Actions | Navigation |
| --- | --- | --- | --- | --- | --- |
| `M10` | Dashboard | R1 | HTML | Welcome + completion ring %, pending action card, quick action grid, verification cards by dimension, notices, bottom tab bar (mobile) / sidebar (desktop). | -> `M13, M04, M20, C01, S01–S10` |
| `M15` | Notifications | R1 | HTML | Read/unread list (evidence requests, status updates, interview reminders), link to preferences. | -> `M05, M08, M23` |
| `M20` | Membership ID | R2 | HTML | Digital card (ID, name, category, status, QR code), "Not a professional licence" disclaimer. | -> `W09b, S07, M21` |
| `M21` | Certificates and portfolio | R3 | HTML | Verified certificates w/ QR + portfolio tabs (Achievements, Research, Volunteering, Publications). | -> `W09b, S08` |
| `M22` | Support | R2 | HTML | Support ticket form (category, description 10–2000) + restricted confidential report shortcut. | -> `M15, S09, W07` |
| `M23` | Privacy and account | R1 | HTML | Visibility dropdowns (Public/Members/Private), directory/newsletter/WhatsApp toggles, `Export my data`, `Deactivate account`. | -> `P05, M15, W01` |

### 7. Community & Programmes (13 screens) — Access: Approved Members with Permission
| ID | Screen Name | Release | Source | Purpose, Key Contents & Actions | Navigation |
| --- | --- | --- | --- | --- | --- |
| `C01` | Activity feed | R3 | HTML | Tabs (Feed, Groups, Events, Mentors), pinned announcements, posts, `Write a post`, `Report a post`. | -> `C02, C04, C06, M22` |
| `C02` | Groups | R3 | HTML | Interest groups (ICU, Nursing students, Public health) open/restricted w/ moderators. | -> `C01, C03` |
| `C03` | Messages | R3 | HTML | Direct 1:1 messaging, no-patient-info warning, message input (10–2000), `Block or report`. | -> `M22` |
| `C04` | Events and calendar | R3 | HTML | Event cards (online/in-person PKT), `RSVP`, reminders, link to library. | -> `C05` |
| `C05` | Resource library | R3 | HTML | Search, category chips, clinically reviewed dates, `Report outdated`. | -> `M22, C06` |
| `C06` | Mentorship | R3 | HTML | Mentor profiles, request form, "not clinical supervision" boundary. | -> `C03, C07` |
| `C07` | Opportunities | R3 | HTML | Filter chips, source labels (`HOMIGO-reviewed` vs `Member shared`), `Save and track`. | -> `C08` |
| `C08` | Research hub | R4 | HTML | Project cards, ethics status badge, `Request to join` ("listing ≠ ethics approval"). | -> `C03, C09` |
| `C09` | Member directory | R4 | HTML | Opens at **50 consenting members**; search by profession/zone; zero phone/email/CNIC/address shown. | -> `C10` |
| `C10` | Volunteering | R4 | HTML | Total verified hours, open tasks, `Apply for task`, link to certificates. | -> `M21` |
| `C11` | Payments | R4 | HTML | Manual EasyPaisa/JazzCash proof form (method, amount, unique TXN ID, date, receipt). Shows ONLY if a fee is formally approved. | -> `C12` |
| `C12` | Payment status | R4 | HTML | Timeline (`Proof submitted -> Checked against account -> Receipt issued`). | -> `M10` |
| `C13` | Elections | R5 | HTML | Constituency secret ballot, candidate statements, one immutable vote per position. | -> `M10` |

### 8. Member Services Extended (10 screens) — Access: Approved Members with Permission
| ID | Screen Name | Release | Source | Purpose & Actions | Navigation |
| --- | --- | --- | --- | --- | --- |
| `S01` | Scholarships and support | R4 | PDF | Merit/need awards & funding requests ("Why do you need support?"). | -> `M10` |
| `S02` | Awards and contribution points | R4 | PDF | Verified contribution history & peer nomination form. | -> `M10` |
| `S03` | Polls and surveys | R3 | PDF | Informal community polls (distinct from official elections) & ethics-cleared surveys. | -> `C01` |
| `S04` | Live rooms | R3 | PDF | Journal clubs/talks list, external video room join, recording-consent checkbox. | -> `C01` |
| `S05` | Leadership and committees | R5 | PDF | Central/regional/discipline leaders & active committees directory. | -> `C13` |
| `S06` | Emergency contact | R2 | PDF | Optional trusted person (name, relationship, mobile, explicit consent checkbox). | -> `M23` |
| `S07` | Membership wallet | R3 | PDF | Web card view + `Download PDF` button (Google/Apple Wallet = Future). | -> `M20` |
| `S08` | Endorsements | R4 | PDF | Received recommendations + `Show on profile` consent toggle. | -> `M10` |
| `S09` | My support tickets | R2 | PDF | Ticket history, statuses, responses + `New ticket` button. | -> `M22` |
| `S10` | Settings | R1 | PDF | Language (EN/UR), email notification toggle, SMS reminder toggle. | -> `M23` |

### 9. Policies & Legal (6 screens) — Access: Anyone
| ID | Screen Name | Release | Source | Purpose & Actions | Navigation |
| --- | --- | --- | --- | --- | --- |
| `P01` | Privacy Policy | R0 | PDF | Full policy (draft until legal review) + `Make a data request` link. | -> `P05` |
| `P02` | Terms of Use | R0 | PDF | Platform terms (draft until legal review). | -> `W11` |
| `P03` | Code of Conduct | R0 | PDF | Respect, patient privacy, research integrity, harassment rules + `Report a concern`. | -> `M22` |
| `P04` | Cookies and analytics | R0 | PDF | Essential cookies notice + optional analytics opt-in checkbox (off by default). | -> `W01` |
| `P05` | Data requests | R1 | PDF | Correction / export / deletion request form (type, details, retention acknowledgement). | -> `M15` |
| `P06` | Assessment rules | R2 | PDF | Public copy of 5-stage screening rules, retake & fairness policy + `Ask for help`. | -> `Q07` |

### 10. Admin Platform (23 screens) — Access: Assigned Admin Roles + MFA + Logged
| ID | Screen Name | Release | Source | Purpose, Key Fields & Actions | Navigation |
| --- | --- | --- | --- | --- | --- |
| `D01` | Queue overview | R1 | HTML | Stat cards (New, Evidence, Interviews, Tickets), filterable applicant table (oldest first). | -> `D02, D05` |
| `D02` | Application review | R1 | HTML | Split-pane dimension cards, short-lived doc viewer link, decision dropdown + required reason (10–500 chars). Verifiers cannot grant membership. | -> `D11, D05, D01` |
| `D03` | Question bank | R2 | HTML | Filter by stage/discipline, status table (`Published, In review, Draft`), `New question`. | -> `D03b` |
| `D03b` | Question editor | R2 | HTML | Versioned question, A–D options, answer key (server-only), explanation/source, mandatory 2nd reviewer ≠ author. | -> `D03` |
| `D04` | Results and video review | R2 | HTML | Stage 5 rubric scoring (4/2/2/2), notes, conflict declaration checkbox, student video review. | -> `D06` |
| `D05` | Membership decision | R2 | HTML | Founder/authorised admin only: read recommendation, enter reason, `Approve membership` / `Request evidence` / `Reject`. | -> `D07, D02, D01` |
| `D06` | Interviews | R2 | HTML | Schedule table, PKT date/time/https link, evaluation notes, recommendation. | -> `D05, D22` |
| `D07` | Members | R2 | HTML | Search approved members, zone/status table, `Revoke selected` (immediate effect). | -> `D10` |
| `D08` | Content manager | R0 | HTML | Pages/news/team workflow (`Draft -> In review -> Published -> Archived`), `Preview site`. | -> `W01` |
| `D09` | Users and roles | R1 | HTML | Active role grants table, assign user/role/scope/expiry/reason, **re-enter password** gate. | -> `D10` |
| `D10` | Audit log | R1 | HTML | Immutable read-only log (timestamp, actor, action, target, result), filter & export. | — |
| `D11` | Document viewer | R1 | HTML | Logged short-lived preview (5-min expiry notice), `Mark verified`, `Ask for new file`. | -> `D02` |
| `D12` | Finance and reports | R4 | HTML | To-verify & duplicate-flag stats, TXN reconciliation table, verify against real bank/wallet account only. | -> `D21` |
| `D13` | Settings and modules | R1 | PDF | Feature flags (Community, Research hub, Finance, Elections) & receiving account config. | -> `D10` |
| `D14` | Translations | R1 | PDF | Centralized EN/UR translation key editor. | -> `D08` |
| `D15` | Institution verification | R4 | PDF | Review institution legal/rep proofs with required reason. | -> `N02` |
| `D16` | Reports and tickets | R2 | PDF | Moderation reports & support ticket queue (action + required reason). | -> `D10` |
| `D17` | Programmes manager | R3 | PDF | Approve/manage opportunities, events, mentorship & library resources. | -> `C07` |
| `D18` | Election manager | R5 | PDF | Freeze voter list, monitor quorum & audit election events. | -> `C13` |
| `D19` | Risk and compliance | R4 | PDF | Risk register, policy review cycles & compliance evidence. | -> `D10` |
| `D20` | Analytics | R4 | PDF | Operational KPIs (registered vs active vs approved vs verified; privacy-aware). | — |
| `D21` | Refunds and disputes | R4 | PDF | Refund/dispute review queue with required reason & evidence. | -> `D12` |
| `D22` | Interview evaluation | R2 | PDF | Structured interviewer rubric (communication, professionalism, notes, no-conflict declaration). | -> `D06` |

### 11. Institutional Portal (4 screens) — Access: Verified Representative
| ID | Screen Name | Release | Source | Purpose, Key Fields & Actions | Navigation |
| --- | --- | --- | --- | --- | --- |
| `N01` | Partnership application | R4 | HTML | Legal name, institution type, `https://` website/address, official rep email, objectives. | -> `N02` |
| `N02` | Institution status | R4 | HTML | Status card + timeline (`Submitted -> Checks -> Agreement -> Verified partner`). | -> `N03` |
| `N03` | Institution dashboard | R4 | HTML | Representatives count, proposals, MoU status badge, `Submit opportunity`. | -> `N04` |
| `N04` | Submit opportunity | R4 | HTML | Title, category, eligibility/deadline, how to apply -> routes to admin review (`D17`). | -> `N03` |

---

## Core Verified User Flows (14 flows from `prototype.html` + 5 extended in 62p PDF)
1. **Visitor:** `W01 -> W03 -> W04 -> A01`
2. **First visit (PWA):** `W00 -> O01 -> W01 -> W03 -> A01`
3. **Student applicant:** `A01 -> A02 -> M01 -> M02 -> M03 -> M04 -> M05 -> M07 -> M08 -> M09 -> Q01 -> M11 -> Q02 -> Q06 -> M12 -> M13 -> M14 -> M10`
4. **Nurse applicant:** `A01 -> A02 -> M01 -> M16 -> M05 -> M07 -> M08 -> M14 -> M10`
5. **Doctor / dentist:** `A01 -> A02 -> M01 -> M17 -> M05 -> M07 -> M08 -> M10`
6. **Allied health:** `A01 -> A02 -> M01 -> M18 -> M05 -> M07 -> M08 -> M10`
7. **Core team:** `A01 -> A02 -> M01 -> M19 -> M05 -> M07 -> M14 -> M10`
8. **Reviewer (non-approver):** `D01 -> D02 -> D11 -> D02 -> D05`
9. **Question author:** `D03 -> D03b -> D03`
10. **Founder / Super Admin decision:** `D01 -> D05 -> D07 -> D10`
11. **Password recovery:** `A03 -> A04 -> A05 -> A03`
12. **Public QR verification:** `M20 -> W09 -> W09b`
13. **Community:** `M10 -> C01 -> C02 -> C04 -> C06 -> C07`
14. **Manual payment:** `C11 -> C12 -> D12 -> C12`
15. **Institution:** `N01 -> N02 -> N03 -> N04`
16. **Assessment problems:** `M11 -> Q03 -> M11` / `M11 -> Q04 -> Q07`
17. **Policies & data:** `W11 -> P01 -> P05 -> M15`
18. **Recognition:** `M10 -> S01 -> S02`
