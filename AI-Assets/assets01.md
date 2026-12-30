# HOMIGO CARE — AI Assets Master Prompt Pack (`assets01.md`)

> **Total Assets:** `120` complete production prompts (`HC-A001` to `HC-A120`)  
> **Purpose:** High-resolution, realistic healthcare characters, animated character sheets/loops, pure white-first hero visuals, verification concepts, UI state illustrations, textures, and icons for **HOMIGO CARE** (*"Because Care Begins at Home"*) — Islamabad & Rawalpindi, Pakistan.  
> **Important Honesty & Consent Rule:** AI-generated characters are strictly **illustrative brand visuals**. Never present an AI-generated portrait as a real named doctor, nurse, founder, or patient testimonial. All real team portraits require written consent.  
> **Scope Safety:** Do NOT generate images claiming live 24/7 bookings, fake PMDC/PNMC/AHPC seals, fake government badges, or medicine delivery advertisements.

---

## 0. Global AI Generation Guide (Read Before Generating)

### A. Master Quality & Style Rules
- **Photorealism (Characters):** Shot on `85mm` prime lens, soft natural daylight, genuine skin texture (no plastic/waxy "AI face"), relaxed authentic South Asian / Pakistani features, modest professional attire, accurate anatomy (5 natural fingers, correct stethoscope tubing path).
- **Zero Embedded Text:** NEVER let the AI generate words, brand names, fake logos, fake hospital names, watermarks, fake ID numbers, or fake PMDC/PNMC stamps inside images. All UI text is overlaid cleanly in HTML/CSS.
- **No Extreme Filters:** Avoid neon cyan/purple glows, sci-fi holograms, stock-photo cheesy thumbs-up grins, or dark gloomy hospital wards. Target **calm, luminous, pure-white editorial healthcare** quality.
- **Safe Margins:** Leave **12–18% empty breathing room** around every subject (especially head & shoulders) so CSS `object-cover` and mobile `360px` / desktop `1440px` crops never slice off hair, hands, or stethoscopes.
- **RTL Mirroring Safety:** Keep directional gestures neutral or centered where possible so assets work cleanly in both **English (LTR)** and **Urdu (RTL)**.

### B. Exact Brand Color Harmony (Use as Subtle Wardrobe / Prop / Accent Cues)
- **Primary Background:** Pure White `#FFFFFF`, Crisp Alabaster `#FAFBFB`, Soft Mist `#F5F8F9`
- **Core Brand Teal:** Deep Teal `#065664`, Dark Teal `#0A3F4A`, Secondary Teal `#0D8C93`, Soft Turquoise `#27B3BC` (accents only)
- **Warm Accent:** Warm Orange `#FF7D43` (sparingly — e.g. lanyard clip, subtle card edge, warm key highlight), Soft Gold `#FEB83C`
- **Avoid:** Harsh pure black shadows, neon green, electric purple, saturated magenta.

### C. File Format, Resolution & Transparency Standards
| Asset Type | Format | Resolution | Background Rule | Max Target Size (after optimization) |
| --- | --- | --- | --- | --- |
| Transparent Character Cutouts | `PNG` (alpha) → convert to `WebP` (alpha) | `1200×1600` (3:4) or `1024×1024` (1:1) | **True transparent `#00000000`**, clean hair edges, zero white halo | `< 280 KB` |
| Hero / Feature Visuals | `WebP` (fallback `PNG`/`JPG`) | `1600×1000` (16:10) or `1920×1080` (16:9) | Crisp white `#FFFFFF` / specified light studio | `< 240 KB` |
| Section Cards & Illustrations | `WebP` / `PNG` | `1200×900` (4:3) or `1024×1024` (1:1) | Pure white `#FFFFFF` or Transparent PNG | `< 140 KB` |
| Animated Loops / Sprites | `WebM` (alpha VP9) / `MP4` / `PNG sprite sheet` / `Lottie JSON` | `720×720` or `1080×1080`, 24–30 fps, 2–4 sec loop | Transparent alpha or exact `#FFFFFF` matching page | `< 900 KB` |
| Studio Isolated Icons / Objects | `PNG` (transparent) → `WebP` | `512×512` (1:1) | **True transparent `#00000000`**, soft grounding shadow optional | `< 50 KB` |
| Background Textures | `WebP` / `SVG` | `1920×1080` (tileable where noted) | Pure white base `#FFFFFF` (or dark mode `#08181C`) | `< 120 KB` |
| OG / Social Share Bases | `JPG` / `PNG` | `1200×630` | Pure white editorial frame with safe left/right copy zone | `< 180 KB` |

### D. Required ZIP Folder Structure (Return Exactly Like This)
When you finish generating and send me the ZIP, place files inside these subfolders so I can integrate them directly with zero renaming errors:
```text
AI-Assets-Output/
├── 01-characters/       # HC-A001 to HC-A024
├── 02-animated/         # HC-A025 to HC-A040
├── 03-themes/
│   ├── design-1-editorial/   # HC-A041 to HC-A044
│   ├── design-2-swiss/       # HC-A045 to HC-A048
│   ├── design-3-humanist/    # HC-A049 to HC-A052
│   ├── design-4-executive/   # HC-A053 to HC-A056
│   └── design-5-glass/       # HC-A057 to HC-A060
├── 04-workflow-trust/   # HC-A061 to HC-A074
├── 05-future-ecosystem/ # HC-A075 to HC-A084
├── 06-backgrounds/      # HC-A085 to HC-A094
├── 07-states/           # HC-A095 to HC-A104
├── 08-objects-icons/    # HC-A105 to HC-A114
└── 09-social-og/        # HC-A115 to HC-A120
```

### E. Planned 5 New Professional Design Systems (Preview Mapping)
| Design # | Name | Background Base | Character / Asset Style | Typography & Layout Mood |
| --- | --- | --- | --- | --- |
| **Design 1** | **Clinical White Editorial** | Pure `#FFFFFF` | Natural daylight editorial portraits + soft shadows | High-trust magazine grid, hairline slate borders, deep teal `#065664` |
| **Design 2** | **Modern Swiss Care** | Crisp Alabaster `#FAFBFB` | Clean sharp studio cutouts + minimalist flat objects | Rigid Swiss grid, bold geometric headings, subtle orange `#FF7D43` accents |
| **Design 3** | **Warm Humanist Health** | Warm Ivory-White `#FCFBF9` | Warm candid golden-daylight portraits + organic framing | Rounded calm cards, approachable family-centred warmth, soft teal `#0D8C93` |
| **Design 4** | **Executive Institutional** | Stark White `#FFFFFF` + `#F4F6F8` | Formal boardroom/academic studio portraits + glass accents | Formal clinical governance authority, structured columns, dark teal `#0A3F4A` |
| **Design 5** | **Dynamic Glass & Motion** | Luminous White `#FFFFFF` | Subtle 3D studio objects + animated transparent character loops | Layered frosted glass, gentle scroll/hover motion, turquoise `#27B3BC` highlights |

### F. Universal Negative Prompt (Attach to Every Photorealistic Asset)
```text
text, watermark, signature, logo, fake hospital badge, fake license stamp, PMDC logo, PNMC logo, garbled letters, blurry face, plastic skin, overly smooth airbrushed skin, extra fingers, deformed hands, missing fingers, crooked stethoscope tubing, floating objects, harsh flash glare, neon purple, cyberpunk lighting, stock photo cheesy grin, blood, graphic medical wounds, surgical gore, cluttered background, cropped head
```

---

## 1. Realistic Healthcare Character Cutouts — Transparent PNG (`HC-A001`–`HC-A024`)

*All 24 characters are designed as **real-quality photorealistic cutouts** on a **true transparent background (`#00000000`)** so they layer seamlessly over pure white, alabaster, frosted glass, or deep-teal blocks across all 5 designs.*

### `HC-A001` — Senior Female Pakistani Physician (White Coat)
- **File:** `01-characters/hc-a001-doctor-female-senior.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG** (clean alpha edge around hijab & coat)
- **Design Mapping:** Shared (primary Hero candidate for Design 1 & Design 4)
- **Prompt:** Ultra-realistic editorial studio portrait cutout of a confident Pakistani female senior physician in her early 40s, wearing a crisp tailored white medical coat over a modest deep-teal (`#065664`) shalwar kameez and neatly draped ivory hijab, matte charcoal stethoscope resting naturally around her shoulders, warm composed gentle smile, hands lightly clasped at waist, waist-up centered with 16% headroom, soft diffused daylight from front-left, realistic natural skin texture and fabric creases, true transparent background (`#00000000`), zero drop shadow baked in, shot on 85mm f/4 studio lens.
- **Negative:** Universal Negative Prompt + solid white box background, harsh rim glow, heavy makeup.

### `HC-A002` — Male Pakistani MBBS Physician (Trust Pose)
- **File:** `01-characters/hc-a002-doctor-male-mbbs.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Shared (Design 1, Design 2, Design 4)
- **Prompt:** Ultra-realistic editorial studio cutout of a Pakistani male doctor in his mid-30s, neatly trimmed short beard, wearing a pressed crisp white lab coat over a pale slate-blue collared shirt and deep-teal tie, classic black stethoscope around neck, relaxed upright posture looking directly at camera with approachable reassuring expression, waist-up with generous breathing room around shoulders and head, soft balanced studio daylight, authentic pores and beard detail, true transparent background, crisp edge extraction, 85mm lens.
- **Negative:** Universal Negative Prompt + crossed aggressive arms, tinted background.

### `HC-A003` — Female Pakistani House Officer (Young Doctor)
- **File:** `01-characters/hc-a003-house-officer-female.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Design 1 & Design 3 (Join — Doctors pathway)
- **Prompt:** Photorealistic cutout portrait of a Pakistani female house officer physician in her mid-20s, modest dark-teal hijab, crisp white coat, holding a sleek blank matte-slate tablet against her side, bright intelligent attentive expression, soft natural window lighting, fine fabric texture, centered three-quarter waist-up framing, generous top margin, true transparent background, zero baked halo.
- **Negative:** Universal Negative Prompt + visible text on tablet screen, cartoon styling.

### `HC-A004` — Male Pakistani Dentist / BDS Specialist
- **File:** `01-characters/hc-a004-dentist-male-bds.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Shared (Join — Doctors & Dentists)
- **Prompt:** Ultra-realistic studio portrait cutout of a Pakistani male dentist in his early 30s wearing clean tailored teal-mist (`#0D8C93`) clinical scrubs under an open white doctor coat, subtle modern rimless glasses, calm trustworthy smile, holding a minimalist brushed-steel dental mirror neutrally at chest height (no scary drill), soft daylight, crisp alpha cutout, true transparent background, 85mm photorealistic.
- **Negative:** Universal Negative Prompt + dental drill, scary instruments, teeth model clutter.

### `HC-A005` — Female Pakistani Dentist (Hijab, Scrubs)
- **File:** `01-characters/hc-a005-dentist-female-bds.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Design 3 & Design 5
- **Prompt:** Photorealistic studio cutout of a Pakistani female dentist in her late 20s wearing modest soft white hijab and tailored deep-teal (`#065664`) clinical jacket, calm welcoming expression, relaxed posture, arms gently folded loosely, crisp natural skin detail, soft directional daylight, generous headroom, true transparent background.
- **Negative:** Universal Negative Prompt + surgical blood, mask hiding entire face.

### `HC-A006` — Male Pakistani Surgeon (Scrubs, Calm Authority)
- **File:** `01-characters/hc-a006-surgeon-male.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Design 4 (Executive Institutional)
- **Prompt:** High-end photorealistic studio cutout of an experienced Pakistani male consultant surgeon in his late 40s, salt-and-pepper neatly groomed hair, crisp surgical scrubs in deep slate-teal (`#0A3F4A`), surgical mask hanging loosely off collar (face fully visible), calm dignified expression, hands resting at sides, natural mature skin texture, soft overhead editorial daylight, true transparent background.
- **Negative:** Universal Negative Prompt + operating room gore, blood stains, dramatic noir shadows.

### `HC-A007` — Female Pakistani Pediatric Physician
- **File:** `01-characters/hc-a007-pediatrician-female.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Design 3 (Warm Humanist Health)
- **Prompt:** Warm photorealistic cutout of a Pakistani female pediatrician in her mid-30s, gentle smile, wearing a white doctor coat over soft sage-teal attire and neutral beige dupatta loosely draped, holding a stethoscope with a subtle warm orange (`#FF7D43`) silicone accent tag, natural sunlit skin tone, centered waist-up framing, clean hair cutout, true transparent background.
- **Negative:** Universal Negative Prompt + crying child, toy clutter, cartoon colors.

### `HC-A008` — Female Pakistani BSN Nurse (Primary Cutout)
- **File:** `01-characters/hc-a008-nurse-female-bsn.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Shared (Join — Nurses pathway & Hero trio)
- **Prompt:** Ultra-realistic editorial cutout of a Pakistani female BSN registered nurse in her late 20s, wearing impeccably ironed modest deep-teal (`#0D8C93`) tunic scrubs with matching neat hijab, sleek silver wristwatch, holding a clean blank matte-white clipboard close to her torso, empathetic steady smile, soft balanced daylight, crisp realistic fabric folds, true transparent background, generous headroom.
- **Negative:** Universal Negative Prompt + old-fashioned costume nurse hat, red cross copyright symbol, text on clipboard.

### `HC-A009` — Male Pakistani Registered Nurse (BSN)
- **File:** `01-characters/hc-a009-nurse-male-bsn.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Design 1 & Design 2
- **Prompt:** Photorealistic cutout portrait of a Pakistani male registered nurse in his late 20s wearing clean navy-teal (`#065664`) tailored medical scrubs, subtle blank badge reel clipped on pocket, stethoscope draped neatly around neck, calm reassuring gaze, relaxed natural posture, soft studio daylight, realistic hair and skin pores, true transparent background.
- **Negative:** Universal Negative Prompt + readable badge ID text, bulky muscles pose.

### `HC-A010` — Senior Pakistani Nurse Matron / Post-RN Lead
- **File:** `01-characters/hc-a010-nurse-senior-lead.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Design 4 (Team & Governance visual)
- **Prompt:** Editorial photorealistic cutout of a dignified Pakistani female senior nurse educator in her late 40s, silver-streaked neat bun covered gracefully with a pale-gray shawl/dupatta, crisp white clinical coat over muted teal tunic, serene authoritative warmth, subtle spectacles, hands gently resting together, waist-up centered, soft daylight, true transparent background.
- **Negative:** Universal Negative Prompt + stern angry frown, outdated cartoon cap.

### `HC-A011` — Pakistani LHV / Community Midwife (CMW)
- **File:** `01-characters/hc-a011-nurse-lhv-cmw.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Design 3 (Nurses pathway)
- **Prompt:** Authentic photorealistic studio cutout of a Pakistani female Lady Health Visitor / community midwife in her 30s wearing a modest crisp white kameez with pale-teal embroidered dupatta edge, carrying a clean minimal charcoal medical kit bag strap over one shoulder, warm trustworthy expression, realistic daylight skin texture, generous margins, true transparent background.
- **Negative:** Universal Negative Prompt + logos on bag, distressed poverty clichés, dark background.

### `HC-A012` — Pakistani ICU / Specialty Nurse (Confident Clinical)
- **File:** `01-characters/hc-a012-nurse-specialty-icu.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Design 2 & Design 5
- **Prompt:** High-resolution photorealistic cutout of a Pakistani male specialty critical-care nurse in his early 30s wearing crisp charcoal-teal scrubs (`#0A3F4A`), neat short hair, calm focused expression, holding a compact digital pulse-oximeter neutrally in one hand, clean modern daylight lighting, crisp edges, true transparent background.
- **Negative:** Universal Negative Prompt + glowing screens with numbers, chaotic ICU cables.

### `HC-A013` — Pakistani DPT Physiotherapist (Female)
- **File:** `01-characters/hc-a013-allied-dpt-female.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Shared (Join — Allied Health)
- **Prompt:** Photorealistic cutout of a Pakistani female Doctor of Physical Therapy (DPT) in her late 20s wearing a clean athletic-tailored white clinical polo/tunic over dark-teal trousers and modest matching hijab, relaxed energetic posture holding a rolled muted-teal therapy resistance band neatly at side, natural daylight, authentic friendly smile, true transparent background.
- **Negative:** Universal Negative Prompt + gym logo, awkward stretching pose, messy hair edge.

### `HC-A014` — Pakistani Clinical Pharmacist (Male)
- **File:** `01-characters/hc-a014-allied-pharmacist-male.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Design 1 & Design 4
- **Prompt:** Ultra-realistic cutout portrait of a Pakistani male clinical pharmacist in his early 30s wearing a sharp white lab coat over light-teal button shirt, neat glasses, carefully examining an unlabelled frosted-glass amber medicine bottle in hand (completely blank label, zero text), thoughtful trustworthy posture, crisp studio lighting, true transparent background.
- **Negative:** Universal Negative Prompt + brand pill names, readable drug labels, sales grin.

### `HC-A015` — Pakistani MLT Medical Lab Scientist (Female)
- **File:** `01-characters/hc-a015-allied-mlt-female.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Design 2 & Design 5
- **Prompt:** Photorealistic studio cutout of a Pakistani female medical laboratory technologist (MLT) in her late 20s wearing crisp white lab coat, neat slate-teal hijab, clear protective safety glasses (eyes completely visible), holding a small minimalist precision pipette upright with steady composure, clean cool daylight, realistic reflections on glasses, true transparent background.
- **Negative:** Universal Negative Prompt + glowing colored liquids, sci-fi lab smoke, blood tubes spilling.

### `HC-A016` — Pakistani Imaging / Radiographer (Male)
- **File:** `01-characters/hc-a016-allied-radiographer-male.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Design 4
- **Prompt:** Photorealistic studio cutout of a Pakistani male radiographer in his early 30s wearing crisp slate-blue (`#0A3F4A`) clinical scrubs, blank clip badge on chest pocket, holding a sleek slim dark tablet showing only an abstract blank dark-gray edge (no patient scan visible!), calm knowledgeable expression, soft studio daylight, true transparent background.
- **Negative:** Universal Negative Prompt + real patient X-ray scan, patient name, radiation warning clutter.

### `HC-A017` — Pakistani Optometrist (Female)
- **File:** `01-characters/hc-a017-allied-optometrist-female.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Design 3
- **Prompt:** Photorealistic studio cutout of a Pakistani female optometrist in her late 20s wearing stylish modest cream hijab and tailored white coat over soft turquoise blouse, holding minimalist optical trial lens frame cleanly at side, clear approachable expression, soft bright daylight, crisp natural cutout, true transparent background.
- **Negative:** Universal Negative Prompt + blurry eye chart text, weird lens distortion.

### `HC-A018` — Pakistani EMT / Paramedic Specialist (Male)
- **File:** `01-characters/hc-a018-allied-emt-male.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Design 2 (Allied Health — clearly informational, NOT emergency dispatch)
- **Prompt:** Photorealistic studio cutout of a Pakistani male EMT healthcare technician in his late 20s wearing a clean unbranded deep-teal (`#065664`) utility responder shirt with subtle matte orange (`#FF7D43`) shoulder piping (no emergency numbers, no siren text, no flags), calm steady reassuring posture, soft balanced daylight, crisp edges, true transparent background.
- **Negative:** Universal Negative Prompt + ambulance siren lights, "1122" or "911" text, blood, panic face.

### `HC-A019` — Pakistani Nursing Student (Female, Semester 1–4)
- **File:** `01-characters/hc-a019-student-nursing-female.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Shared (Join — Students pathway)
- **Prompt:** Fresh authentic photorealistic cutout of a Pakistani female nursing student aged 20–22 wearing modest white uniform tunic with light-teal (`#27B3BC`) scarf/dupatta, carrying two clean matte notebooks hugged gently against her side and a sleek minimalist black pen, hopeful eager sincere smile, natural daylight, realistic skin, generous top margin, true transparent background.
- **Negative:** Universal Negative Prompt + juvenile teen school uniform, university logo text, backpack straps distorting coat.

### `HC-A020` — Pakistani Allied Health Student (Male)
- **File:** `01-characters/hc-a020-student-allied-male.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Shared (Join — Students pathway)
- **Prompt:** Photorealistic studio cutout of a Pakistani male allied health undergraduate student aged 20–23 wearing a crisp short white student lab coat over a casual clean charcoal collared shirt, holding a closed sleek laptop/notebook under one arm, earnest confident expression looking at camera, soft natural window lighting, true transparent background.
- **Negative:** Universal Negative Prompt + brand stickers on laptop, sloppy posture.

### `HC-A021` — Pakistani Clinical Nutritionist / Dietitian (Female)
- **File:** `01-characters/hc-a021-allied-dietitian-female.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Design 3
- **Prompt:** Bright warm photorealistic cutout of a Pakistani female clinical nutritionist in her late 20s wearing modest ivory attire with soft sage-teal blazer, natural gentle smile, holding a clean minimalist notebook and pen loosely, soft sunlit editorial studio quality, crisp transparent PNG background.
- **Negative:** Universal Negative Prompt + floating apples/salad cliché, weight-loss tape measure cliché.

### `HC-A022` — Pakistani Core Team Research Lead (Male)
- **File:** `01-characters/hc-a022-core-research-male.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Shared (Join — Core Team)
- **Prompt:** Editorial photorealistic cutout of a Pakistani male healthcare research & data lead in his early 30s wearing smart-casual deep-teal (`#065664`) knit blazer over crisp white crewneck shirt, minimalist eyewear, calm analytical friendly gaze, holding a slim closed graphite notebook, soft daylight, crisp alpha edge, true transparent background.
- **Negative:** Universal Negative Prompt + lab coat (he is non-clinical!), corporate stock grin.

### `HC-A023` — Pakistani Core Team Operations & Compliance Lead (Female)
- **File:** `01-characters/hc-a023-core-ops-female.png`
- **Size / Format:** `1200×1600` (3:4), **Transparent PNG**
- **Design Mapping:** Design 1 & Design 4 (Core Team & Governance)
- **Prompt:** High-trust photorealistic studio cutout of a Pakistani female healthcare operations and compliance manager in her mid-30s wearing a tailored slate-gray blazer over crisp white modest blouse with soft teal headscarf, composed trustworthy expression, holding a slim blank document folder, soft diffused daylight, true transparent background.
- **Negative:** Universal Negative Prompt + medical stethoscope (non-clinical role!), garbled paper text.

### `HC-A024` — Pakistani Multi-Disciplinary Healthcare Trio (Hero Group Cutout)
- **File:** `01-characters/hc-a024-hero-trio-cutout.png`
- **Size / Format:** `1800×1200` (3:2), **Transparent PNG**
- **Design Mapping:** Shared (Hero primary visual on Desktop `1440px`)
- **Prompt:** Ultra-realistic editorial studio group cutout of three Pakistani healthcare professionals standing closely together in a cohesive V-formation: center female senior doctor in white coat with deep-teal dupatta and stethoscope, left male registered nurse in crisp teal (`#0D8C93`) scrubs with blank tablet, right young female nursing student in modest white uniform holding a blank notebook. Authentic natural diversity in ages (21, 29, 42), warm dignified unified expressions, matching soft daylight from front-left, realistic skin and fabric detail, full waist-up framing with 15% breathing margin all around, true transparent background (`#00000000`).
- **Negative:** Universal Negative Prompt + overlapping distorted hands, mismatched lighting directions, cheesy thumbs-up.

---

## 2. Animated Character Turnarounds, Sprite Sheets & Motion Loops (`HC-A025`–`HC-A040`)

*Use these consistent assets to power **smooth CSS/Lottie/WebM animations** (especially in Design 5 — Dynamic Glass & Motion, onboarding hints, and interactive guide cards). Generate **1 consistent style seed** for the main animated guide host ("Doctor Guide" & "Nurse Guide") across `HC-A025`–`HC-A034`!*

### `HC-A025` — Animated Guide Host: Semi-Realistic 3D Physician Turnaround Sheet
- **File:** `02-animated/hc-a025-guide-doctor-turnaround.png`
- **Size / Format:** `2400×1200` (2:1), **Transparent PNG**
- **Animation Spec:** Reference turnaround sheet for rigging/frame consistency
- **Prompt:** Clean Pixar-inspired *subtle mature medical-grade* (NOT childish/cartoonish) 3D character turnaround sheet of a friendly Pakistani female doctor in crisp white coat, deep-teal (`#065664`) hijab, stethoscope around neck. Four evenly spaced full-body standing views side by side on exact baseline: front view, 3/4 view, side profile, back view. Neutral A-pose, soft studio clay-meets-fabric shader, crisp white lighting, true transparent background, consistent height across all 4 frames.
- **Negative:** Universal Negative Prompt + chibi oversized head, anime eyes, overlapping characters.

### `HC-A026` — Animated Guide Host: Welcoming Wave Loop (`WebM` Alpha / Frames)
- **File:** `02-animated/hc-a026-guide-doctor-wave.webm` (or `4-frame PNG sheet`)
- **Size / Format:** `720×720`, 24 fps, 2.5 sec seamless loop, **Transparent alpha**
- **Prompt:** Smooth subtle 3D animation of the exact same friendly Pakistani female doctor guide (white coat, `#065664` hijab, stethoscope) giving a gentle calm welcoming nod and brief respectful right-hand greeting wave (or subtle hand-over-heart Adaab greeting), blinking naturally once, ending identically to start frame for seamless loop, soft white daylight illumination, transparent background.
- **Negative:** Universal Negative Prompt + jerky motion, wild jumping, exaggerated cartoon mouth.

### `HC-A027` — Animated Guide Host: Explaining & Presenting (Side-Pointing)
- **File:** `02-animated/hc-a027-guide-doctor-explain.webm`
- **Size / Format:** `720×720`, 24 fps, 3 sec loop, **Transparent alpha**
- **Prompt:** Smooth mature 3D animated character loop of the Pakistani female doctor guide gesturing warmly with open palm toward the viewer's left/center (ready to pair with verification checklist card), calm confident smile, subtle head tilt, gentle breathing idle movement, crisp clean edge against true transparent background.
- **Negative:** Universal Negative Prompt + aggressive finger-pointing, speech bubbles, text.

### `HC-A028` — Animated Guide Host: Reviewing Checklist on Tablet
- **File:** `02-animated/hc-a028-guide-doctor-review.webm`
- **Size / Format:** `720×720`, 24 fps, 3 sec loop, **Transparent alpha**
- **Prompt:** Subtle 3D animated loop of the Pakistani female doctor guide holding a clean sleek white tablet, looking down thoughtfully then nodding gently with a reassuring smile (illustrating human credential review), natural blinking, smooth micro-motion, true transparent background.
- **Negative:** Universal Negative Prompt + readable text on tablet, fast frantic scrolling.

### `HC-A029` — Animated Nurse Guide Turnaround Sheet (Consistent Male/Female Rig)
- **File:** `02-animated/hc-a029-guide-nurse-turnaround.png`
- **Size / Format:** `2400×1200` (2:1), **Transparent PNG**
- **Prompt:** Clean mature modern 3D medical character turnaround sheet of a Pakistani male registered nurse in tailored `#0D8C93` scrubs and matte stethoscope, 4 aligned full-body standing views (front, 3/4, side, back) on flat baseline, realistic soft fabric texture, calm friendly proportions, true transparent background.
- **Negative:** Universal Negative Prompt + childish cartoon proportions, inconsistent scrubs shade.

### `HC-A030` — Animated Nurse Guide: Warm Greeting Idle Loop
- **File:** `02-animated/hc-a030-guide-nurse-idle.webm`
- **Size / Format:** `720×720`, 24 fps, 3 sec loop, **Transparent alpha**
- **Prompt:** Calm subtle 3D animation loop of the Pakistani male nurse guide standing politely with soft breathing motion, natural slow blink, gentle welcoming smile, subtle weight shift, transparent alpha background.
- **Negative:** Universal Negative Prompt + dancing, waving wildly, camera zoom.

### `HC-A031` — Animated Student Guide: 1-Minute Video Recording Visual
- **File:** `02-animated/hc-a031-guide-student-video.webm`
- **Size / Format:** `800×800`, 24 fps, 3 sec loop, **Transparent alpha**
- **Prompt:** Mature minimalist 3D animated loop of a Pakistani female nursing student (modest white tunic, `#27B3BC` hijab) speaking calmly and confidently into a sleek minimalist smartphone held on a small desk tripod, subtle hand gestures, gentle warm light ring reflection, zero text or UI overlay, transparent background.
- **Negative:** Universal Negative Prompt + TikTok logos, flashing red recording text, chaotic bedroom clutter.

### `HC-A032` — Animated Expression Sprite Sheet (6 Faces, Doctor Guide)
- **File:** `02-animated/hc-a032-guide-doctor-expressions.png`
- **Size / Format:** `1800×1200` (3×2 grid, 6 equal cells), **Transparent PNG**
- **Prompt:** Exact 3×2 grid of 6 matching head-and-shoulders portraits of the consistent 3D Pakistani female doctor guide (white coat, `#065664` hijab): (1) calm welcoming smile, (2) attentive listening, (3) thoughtful reading, (4) reassuring nod, (5) respectful neutral, (6) gentle encouraging smile. Identical camera angle, lighting, and face proportions in all 6 cells, true transparent background.
- **Negative:** Universal Negative Prompt + angry screaming, crying drama, labels/numbers under heads.

### `HC-A033` — Animated 4-Step Verification Flow (Lottie / WebM Loop)
- **File:** `02-animated/hc-a033-anim-verification-steps.webm`
- **Size / Format:** `1200×600` (2:1), 30 fps, 4 sec loop, **Pure White `#FFFFFF`** (or transparent)
- **Prompt:** Minimalist smooth motion-graphics loop showing four clean rounded frosted-glass cards floating horizontally on pure white `#FFFFFF`: (1) user profile line icon, (2) document sheet icon, (3) clock/check assessment icon, (4) teal shield-check icon connected by a smooth animated `#27B3BC` pulse line traveling left to right. Crisp Swiss medical precision, zero text, zero numbers.
- **Negative:** Universal Negative Prompt + harsh neon glow, spinning gears clutter, text labels.

### `HC-A034` — Animated Shield-Lock Privacy Pulse
- **File:** `02-animated/hc-a034-anim-privacy-shield.webm`
- **Size / Format:** `600×600` (1:1), 30 fps, 3 sec seamless loop, **Transparent alpha**
- **Prompt:** Ultra-clean 3D frosted-glass and deep-teal (`#065664`) shield with a delicate matte-orange (`#FF7D43`) keyhole/check accent rotating subtly 6 degrees with a soft translucent teal ripple pulse, high-precision modern Apple-grade studio finish, transparent background.
- **Negative:** Universal Negative Prompt + hacker skulls, green matrix binary rain.

### `HC-A035` — Animated Credential Checkmark Reveal (Success State)
- **File:** `02-animated/hc-a035-anim-success-check.webm`
- **Size / Format:** `512×512` (1:1), 30 fps, 1.5 sec one-shot (hold final frame), **Transparent alpha**
- **Prompt:** Minimalist smooth 3D glass circle in clean `#2E9E5B` emerald-sage transitioning smoothly as a crisp white rounded checkmark draws itself with gentle soft spring ease and single delicate sparkle ring, calm clinical confidence, transparent background.
- **Negative:** Universal Negative Prompt + confetti explosion, loud emojis, flashing strobe.

### `HC-A036` — Animated Heart-Home Emblem Gentle Float
- **File:** `02-animated/hc-a036-anim-heart-home-float.webm`
- **Size / Format:** `720×720` (1:1), 30 fps, 4 sec seamless loop, **Transparent alpha**
- **Prompt:** Abstract minimalist 3D ceramic-and-glass sculpture inspired by gentle cupped hands cradling a warm glowing coral-orange (`#FF7D43`) heart inside a clean rounded teal (`#0D8C93`) arch outline, slowly levitating up and down 8px with soft ambient daylight sheen, clean pure editorial quality, transparent background.
- **Negative:** Universal Negative Prompt + literal text wordmarks, harsh chrome reflections.

### `HC-A037` — Animated Subtle Ambient Floating Molecules / Dots (Hero Background Loop)
- **File:** `02-animated/hc-a037-anim-ambient-dots.webm`
- **Size / Format:** `1920×1080` (16:9), 24 fps, 6 sec seamless loop, **Pure White `#FFFFFF`**
- **Prompt:** Ultra-subtle architectural medical background video loop on pure white `#FFFFFF`: whisper-faint translucent `#E6F5F6` and `#27B3BC` (at 10–15% opacity) soft blurred spheres and ultra-thin curved hairlines drifting slowly across open space, designed to sit behind dark teal typography with 100% legibility.
- **Negative:** Universal Negative Prompt + dark backgrounds, fast distracting motion, virus spikes.

### `HC-A038` — Animated Paper Plane / Secure Enquiry Send
- **File:** `02-animated/hc-a038-anim-enquiry-send.webm`
- **Size / Format:** `600×600`, 30 fps, 2 sec loop, **Transparent alpha**
- **Prompt:** Sleek minimalist matte-white and deep-teal (`#065664`) folded envelope/paper plane gliding gracefully along a subtle dotted `#27B3BC` arc with soft studio shading, clean medical precision, zero text, transparent background.
- **Negative:** Universal Negative Prompt + messy smoke trail, comic speed lines.

### `HC-A039` — Animated Loading Pulse Ring (Custom Brand Spinner)
- **File:** `02-animated/hc-a039-anim-loader-ring.webm`
- **Size / Format:** `320×320`, 30 fps, 1.5 sec seamless loop, **Transparent alpha**
- **Prompt:** Minimalist smooth dual-arc circular loader ring in `#065664` Deep Teal and `#27B3BC` Turquoise with one tiny `#FF7D43` warm orange dot orbiting evenly on a crisp transparent background, ultra-clean modern SaaS healthcare finish.
- **Negative:** Universal Negative Prompt + jagged pixels, heavy glow blur, text "Loading...".

### `HC-A040` — Animated Mentorship Collaboration Loop (Two Silhouettes/3D Figures)
- **File:** `02-animated/hc-a040-anim-mentorship-pair.webm`
- **Size / Format:** `960×720`, 24 fps, 4 sec seamless loop, **Transparent alpha**
- **Prompt:** Mature minimalist 3D animated scene of a senior Pakistani doctor mentor and a younger student seated cleanly on minimal white stools beside a sleek low table reviewing a blank tablet together with natural gentle nodding and calm hand movement, clean diffused studio daylight, transparent background.
- **Negative:** Universal Negative Prompt + chalkboard formulas, cartoon speech bubbles.

---

## 3. Signature Hero & Feature Visuals — 5 Unique Design Systems (`HC-A041`–`HC-A060`)

*Each of the **5 future selectable designs** gets its own dedicated **4-image visual kit** so switching from Design 1 → Design 2 → Design 3 → Design 4 → Design 5 transforms the entire website's look, feel, and photography — all built on **professional white-first** aesthetics!*

### Design 1: Clinical White Editorial (`HC-A041`–`HC-A044`)
#### `HC-A041` — D1 Hero Main Visual (Pure White Editorial Studio)
- **File:** `03-themes/design-1-editorial/hc-a041-d1-hero.webp`
- **Size / Format:** `1600×1000` (16:10), **Pure White `#FFFFFF` seamless edge**
- **Prompt:** High-fashion editorial healthcare magazine photography: Pakistani female physician (white coat, `#065664` dupatta) and male registered nurse (`#0D8C93` scrubs) conversing calmly beside a minimalist white architectural wall bathed in soft morning daylight through unseen sheer curtains. Wide open pure `#FFFFFF` negative space on the left 45% for headline placement. Ultra-sharp, realistic, calm prestige aesthetic.
- **Negative:** Universal Negative Prompt + clutter, computer monitors, harsh blue tint.

#### `HC-A042` — D1 About Page Feature (Architectural Quiet Corridor)
- **File:** `03-themes/design-1-editorial/hc-a042-d1-about.webp`
- **Size / Format:** `1400×900`, `WebP`, **Crisp White `#FFFFFF`**
- **Prompt:** Architectural daylight interior photograph of a sunlit modern pure-white healthcare academy atrium with warm limestone floor, clean curved plaster stairwell, subtle potted olive branch, zero people, quiet sense of integrity and calm professionalism, minimalist editorial framing.
- **Negative:** Universal Negative Prompt + hospital beds, sterile fluorescent flickering lights, signage text.

#### `HC-A043` — D1 Verification Feature (Human Review Hands & Blank Dossier)
- **File:** `03-themes/design-1-editorial/hc-a043-d1-review.webp`
- **Size / Format:** `1200×900` (4:3), `WebP`, **Soft White `#F9FBFB`**
- **Prompt:** Close-up overhead editorial photograph on pure matte white desk: neatly aligned crisp cream paper folder (completely blank), dark-teal fountain pen, matte black stethoscope gently coiled, glass of clear water, South Asian hand resting lightly beside folder suggesting thoughtful careful human review, soft natural side shadows.
- **Negative:** Universal Negative Prompt + fake readable signatures, CNIC numbers, messy coffee stains.

#### `HC-A044` — D1 Families Section Soft Visual (Calm Morning Home Tea)
- **File:** `03-themes/design-1-editorial/hc-a044-d1-families.webp`
- **Size / Format:** `1200×900` (4:3), `WebP`, **Warm Pure White**
- **Prompt:** Serene tasteful editorial photograph of a sunlit contemporary Pakistani living room corner: sheer white curtains moving softly, light linen sofa, clean ceramic cup on wooden side table, calm sense of peace and safety at home, zero medical equipment, zero booking claims.
- **Negative:** Universal Negative Prompt + sick bedridden patient, IV drip, sad dark lighting.

### Design 2: Modern Swiss Care (`HC-A045`–`HC-A048`)
#### `HC-A045` — D2 Hero Main Visual (Swiss Grid Precision Cutout Scene)
- **File:** `03-themes/design-2-swiss/hc-a045-d2-hero.webp`
- **Size / Format:** `1600×1000` (16:10), **Crisp Alabaster `#FAFBFB`**
- **Prompt:** Ultra-modern Swiss graphic editorial hero composition on crisp alabaster `#FAFBFB`: crisp studio photograph of a confident Pakistani doctor positioned cleanly in the right third overlapping a sharp minimal geometric `#065664` rectangular plinth and one hairline `#FF7D43` vertical divider bar, vast clean Swiss negative space on left, razor-sharp focus, gallery-grade minimalism.
- **Negative:** Universal Negative Prompt + rounded bubbly gradients, cluttered icons.

#### `HC-A046` — D2 About Feature (Minimalist Architectural Grid Lines)
- **File:** `03-themes/design-2-swiss/hc-a046-d2-about.webp`
- **Size / Format:** `1400×900`, `WebP`, **Pure White `#FFFFFF`**
- **Prompt:** High-contrast architectural minimalism photograph of white concrete louvers casting crisp parallel diagonal morning shadows across a smooth alabaster wall, one tiny sliver of deep-teal sky at top corner, Swiss design precision symbolizing structure and verification order.
- **Negative:** Universal Negative Prompt + people, graffiti, dirty concrete cracks.

#### `HC-A047` — D2 Verification Object Flat-Lay (Knolling Precision)
- **File:** `03-themes/design-2-swiss/hc-a047-d2-review.webp`
- **Size / Format:** `1200×900` (4:3), `WebP`, **Crisp `#FAFBFB`**
- **Prompt:** Exact 90-degree flat-lay knolling studio photo on crisp `#FAFBFB` matte surface: stethoscope coiled in perfect circle, stainless pen, blank matte-teal notebook, white lanyard with blank tag, small terracotta-orange (`#FF7D43`) clip — arranged rigidly on invisible Swiss grid with razor-clean soft shadows.
- **Negative:** Universal Negative Prompt + readable text, crooked messy angle.

#### `HC-A048` — D2 Community Grid Visual (Monochrome Teal Study Desk)
- **File:** `03-themes/design-2-swiss/hc-a048-d2-community.webp`
- **Size / Format:** `1200×900` (4:3), `WebP`, **Pure White `#FFFFFF`**
- **Prompt:** Minimalist Swiss overhead studio photograph of two crisp white matte desks pushed edge-to-edge with blank open medical journals, clean graphite pencils, and two laptops turned partially away, pure white daylight, feeling of disciplined academic healthcare community.
- **Negative:** Universal Negative Prompt + brand logos on laptops, messy tangled cables.

### Design 3: Warm Humanist Health (`HC-A049`–`HC-A052`)
#### `HC-A049` — D3 Hero Main Visual (Warm Sunlit Community Portrait)
- **File:** `03-themes/design-3-humanist/hc-a049-d3-hero.webp`
- **Size / Format:** `1600×1000` (16:10), **Warm Ivory-White `#FCFBF9`**
- **Prompt:** Authentic warm daylight editorial photograph blending seamlessly into soft ivory-white `#FCFBF9` on the left: a smiling Pakistani female nurse and young nursing student standing near a bright courtyard window with gentle greenery bokeh behind them, warm natural sunlight catching fabric, genuine human warmth and mentorship connection.
- **Negative:** Universal Negative Prompt + oversaturated orange filter, fake studio teeth grin.

#### `HC-A050` — D3 About Feature (Islamabad Quiet Morning Hills Soft Blur)
- **File:** `03-themes/design-3-humanist/hc-a050-d3-about.webp`
- **Size / Format:** `1400×900`, `WebP`, **Warm Mist White**
- **Prompt:** Serene pale-pastel editorial landscape photograph inspired by Margalla Hills Islamabad at gentle morning mist, soft white-blue sky transitioning gracefully into airy pale-teal green foothills, clean bright high-key mood suitable for overlay text or calm about-page banner.
- **Negative:** Universal Negative Prompt + smog darkness, city traffic chaos, text labels.

#### `HC-A051` — D3 Mentorship Conversation (Natural Candid)
- **File:** `03-themes/design-3-humanist/hc-a051-d3-mentorship.webp`
- **Size / Format:** `1200×900` (4:3), `WebP`, **Warm Daylight**
- **Prompt:** Natural candid editorial photo of a senior Pakistani female doctor seated warmly beside a young medical student at a bright wooden library table, listening attentively as the student points to a blank notebook page, warm sunlit room with soft plants, authentic South Asian warmth.
- **Negative:** Universal Negative Prompt + visible readable notes, cramped fluorescent office.

#### `HC-A052` — D3 Families Section (Multi-Generational Pakistani Warmth)
- **File:** `03-themes/design-3-humanist/hc-a052-d3-families.webp`
- **Size / Format:** `1200×900` (4:3), `WebP`, **Warm Ivory `#FCFBF9`**
- **Prompt:** Respectful authentic editorial photo of an elderly Pakistani grandmother and her adult daughter smiling gently together over tea in a bright modern airy home lounge bathed in soft daylight, calm dignity and family warmth (no medical devices, pure family trust).
- **Negative:** Universal Negative Prompt + illness sadness, wheelchair misery clichés, nurse posing with fake pills.

### Design 4: Executive Institutional (`HC-A053`–`HC-A056`)
#### `HC-A053` — D4 Hero Main Visual (Prestige Governance Studio)
- **File:** `03-themes/design-4-executive/hc-a053-d4-hero.webp`
- **Size / Format:** `1600×1000` (16:10), **Cool Alabaster `#F4F6F8` / `#FFFFFF`**
- **Prompt:** Prestige institutional editorial hero photograph: three Pakistani senior healthcare leaders (female physician in dark-teal dupatta/white coat, male surgeon in tailored blazer over scrubs, female compliance lead in slate suit) standing in dignified composed formation inside a clean minimalist marble-and-glass white atrium, crisp cool daylight, open uncluttered left space for formal serif/display headline.
- **Negative:** Universal Negative Prompt + cheesy power-point gestures, crowded conference banner logos.

#### `HC-A054` — D4 Governance Board Table (Clean Transparency)
- **File:** `03-themes/design-4-executive/hc-a054-d4-governance.webp`
- **Size / Format:** `1400×900`, `WebP`, **Pure White & Cool Slate**
- **Prompt:** Minimalist architectural photograph of a modern glass-walled white executive boardroom with smooth light-oak table, deep-teal chairs arranged symmetrically, soft diffused sky daylight, zero people, zero logos — conveying ethical governance and transparent oversight.
- **Negative:** Universal Negative Prompt + messy coffee cups, wall projections with text.

#### `HC-A055` — D4 Clinical Excellence Lab Macro
- **File:** `03-themes/design-4-executive/hc-a055-d4-excellence.webp`
- **Size / Format:** `1200×900` (4:3), `WebP`, **Clean Alabaster `#F4F6F8`**
- **Prompt:** Refined macro studio photograph of a crisp silver-and-white precision binocular optical microscope isolated on cool alabaster white surface, sharp chrome highlights, calm deep-teal subtle ambient bounce light, conveying scientific rigor and evidence-based verification.
- **Negative:** Universal Negative Prompt + rainbow neon laser lighting, dirty dusty lenses.

#### `HC-A056` — D4 Academic Research Archive Visual
- **File:** `03-themes/design-4-executive/hc-a056-d4-research.webp`
- **Size / Format:** `1200×900` (4:3), `WebP`, **Crisp White**
- **Prompt:** Clean editorial photograph of neatly lined hardcover white and deep-teal clothbound medical reference volumes on pale oak shelving inside a quiet modern sunlit library, minimal depth of field, calm scholarly credibility, completely blank spines (zero readable fake book titles).
- **Negative:** Universal Negative Prompt + messy yellowed torn pages, garbled AI book titles.

### Design 5: Dynamic Glass & Motion (`HC-A057`–`HC-A060`)
#### `HC-A057` — D5 Hero Main Visual (Luminous 3D Glass Medical Ecosystem)
- **File:** `03-themes/design-5-glass/hc-a057-d5-hero.webp`
- **Size / Format:** `1600×1000` (16:10), **Pure Luminous White `#FFFFFF`**
- **Prompt:** Ultra-clean Apple-style 3D frosted-glass architectural composition floating on luminous pure white `#FFFFFF`: soft translucent frosted acrylic discs and rounded glass panes gently overlapping, tinted with whisper-soft turquoise (`#27B3BC`), deep teal (`#065664`), and one tiny warm coral-orange (`#FF7D43`) polished ceramic heart core, delicate glass caustics, crisp open left space for headline.
- **Negative:** Universal Negative Prompt + dark cyberpunk black glass, heavy neon bloom, text.

#### `HC-A058` — D5 Layered Glass Profile Card Concept
- **File:** `03-themes/design-5-glass/hc-a058-d5-profile-glass.webp`
- **Size / Format:** `1200×900` (4:3), `WebP`, **Pure White `#FFFFFF`**
- **Prompt:** Sleek minimalist 3D render on pure white `#FFFFFF` showing three overlapping translucent frosted-glass cards arranged in perspective depth, featuring only clean embossed abstract icon glyphs (abstract user outline, blank document lines, tiny emerald check dot), soft natural sunlight shadow, ultra-clean modern web-app aesthetic.
- **Negative:** Universal Negative Prompt + fake names, fake license numbers, gibberish letters.

#### `HC-A059` — D5 Soft Glass Stethoscope & Orb
- **File:** `03-themes/design-5-glass/hc-a059-d5-stethoscope-3d.webp`
- **Size / Format:** `1200×900` (4:3), `WebP`, **Pure White `#FFFFFF`**
- **Prompt:** Studio 3D tactile product render of a refined matte-white and brushed-teal (`#0D8C93`) sculpted modern stethoscope gracefully curving around a softly glowing translucent aqua glass sphere on a spotless pure white `#FFFFFF` floor, crisp realistic caustics, serene luxury healthcare aesthetic.
- **Negative:** Universal Negative Prompt + sharp metal horror glare, tangled plastic wires.

#### `HC-A060` — D5 Abstract Connected Network Ribbons (Pure White)
- **File:** `03-themes/design-5-glass/hc-a060-d5-network-glass.webp`
- **Size / Format:** `1400×900`, `WebP`, **Pure White `#FFFFFF`**
- **Prompt:** Flowing translucent silk-and-frosted-glass 3D ribbons in pale aqua (`#E6F5F6`), deep teal (`#065664`), and whisper coral (`#FF7D43` hairline edge) sweeping gracefully across a spotless pure white `#FFFFFF` canvas, symbolizing a connected healthcare community, airy calm luxury tech design.
- **Negative:** Universal Negative Prompt + dark space background, busy matrix nodes.

---

## 4. Verification, Trust, Assessment & Workflow Visuals (`HC-A061`–`HC-A074`)

*Pure white or transparent PNG visuals specifically tied to HOMIGO CARE's honest core mission: **4-step joining, separate dimension review, human accountability, student 5-stage screening, and strict boundary vs government licensing**.*

### `HC-A061` — Step 01: Create Account Concept
- **File:** `04-workflow-trust/hc-a061-step-account.png`
- **Size / Format:** `800×800`, **Transparent PNG**
- **Prompt:** Minimalist crisp 3D studio icon-illustration of a frosted-white rounded user silhouette badge floating slightly beside a tiny `#065664` teal verification ring and minimal key outline, soft diffused daylight shadow, zero text, transparent background.

### `HC-A062` — Step 02: Document Upload Concept
- **File:** `04-workflow-trust/hc-a062-step-documents.png`
- **Size / Format:** `800×800`, **Transparent PNG**
- **Prompt:** Clean 3D matte-ceramic illustration of a neat stack of crisp white blank document sheets gliding softly upward into a rounded `#0D8C93` translucent glass vault folder, delicate warm `#FF7D43` top tab accent, zero text, transparent background.

### `HC-A063` — Step 03: Assessment & Interview Concept
- **File:** `04-workflow-trust/hc-a063-step-assessment.png`
- **Size / Format:** `800×800`, **Transparent PNG**
- **Prompt:** Minimalist 3D studio object illustration of a sleek white matte tablet displaying five tiny raised `#27B3BC` rounded progress dots beside a delicate minimalist acoustic microphone/headset resting cleanly, zero readable text, transparent background.

### `HC-A064` — Step 04: Human Review & Decision Concept
- **File:** `04-workflow-trust/hc-a064-step-review.png`
- **Size / Format:** `800×800`, **Transparent PNG**
- **Prompt:** Crisp 3D frosted-glass medical magnifying lens hovering calmly above a clean white card showing a subtle embossed `#2E9E5B` emerald check seal (abstract, no text), representing human verification decision, soft studio daylight, transparent background.

### `HC-A065` — Separate Status Dimensions (Identity / Education / Registration / Experience)
- **File:** `04-workflow-trust/hc-a065-separate-checks.png`
- **Size / Format:** `1200×900`, **Pure White `#FFFFFF`**
- **Prompt:** Refined architectural 3D studio render on pure white `#FFFFFF`: four distinct sleek vertical rounded glass pillars aligned evenly side-by-side in descending soft heights, tinted `#065664`, `#0D8C93`, `#27B3BC`, and `#FEB83C`, each topped with a clean minimalist white emblem (person dot, diploma roll, shield, briefcase), representing four separate non-merged verification checks, zero text.

### `HC-A066` — Human Accountability (No Auto-Rejection)
- **File:** `04-workflow-trust/hc-a066-human-accountability.webp`
- **Size / Format:** `1200×900`, `WebP`, **Pure White `#FFFFFF`**
- **Prompt:** Warm editorial close-up photo of two calm South Asian hands respectfully reviewing printed blank cream evaluation rubrics beside a simple silver pen on a spotless pure white desk, soft window light, symbolizing careful human judgement over automated rejection.

### `HC-A067` — Internal Review vs Official Licence Boundary Visual
- **File:** `04-workflow-trust/hc-a067-licence-boundary.png`
- **Size / Format:** `1200×800`, **Transparent PNG**
- **Prompt:** Clean editorial minimal 3D diagram object: two distinct rounded matte tiles side by side separated by a crisp thin translucent glass divider — left tile deep teal (`#065664`) abstract checklist emblem, right tile pale slate classical pillar emblem symbolizing external statutory authority — completely distinct, no fake government seals, zero text, transparent background.

### `HC-A068` — Five-Stage Student Screening Path Visual
- **File:** `04-workflow-trust/hc-a068-five-stage-path.webp`
- **Size / Format:** `1400×700`, `WebP`, **Pure White `#FFFFFF`**
- **Prompt:** Minimalist smooth horizontal 3D studio composition on pure white `#FFFFFF`: five sleek white frosted stepping stones connected by a thin rising turquoise (`#27B3BC`) ribbon curving gently upwards toward a small matte-orange (`#FF7D43`) star/beacon disc on the fifth stone, symbolizing 5-stage student progression, zero numbers or text.

### `HC-A069` — One-Minute Student Intro Video Setup Visual
- **File:** `04-workflow-trust/hc-a069-video-guide.webp`
- **Size / Format:** `1200×900`, `WebP`, **Crisp Alabaster `#FAFBFB`**
- **Prompt:** Clean sunlit minimalist desktop setup photograph: smartphone mounted horizontally on a slim white tripod beside a window, blank notebook, soft indoor plant bokeh — showing an ideal quiet well-lit place for a Pakistani student to record a 1-minute introduction video, zero visible faces or brand logos.

### `HC-A070` — Encrypted Private Document Vault Concept
- **File:** `04-workflow-trust/hc-a070-private-vault.png`
- **Size / Format:** `1024×1024`, **Transparent PNG**
- **Prompt:** Minimalist luxury 3D render of a rounded frosted-white and brushed deep-teal (`#065664`) geometric safe/vault door slightly sealed with a clean matte-gold (`#FEB83C`) circular lock core, crisp studio highlights, conveying confidential document storage, zero text, transparent background.

### `HC-A071` — Confidential Safeguarding Reporting Channel
- **File:** `04-workflow-trust/hc-a071-confidential-route.png`
- **Size / Format:** `1024×1024`, **Transparent PNG**
- **Prompt:** Clean minimalist 3D illustration of a crisp ivory sealed envelope tucked discreetly inside a protective deep-teal (`#0A3F4A`) half-shield with a tiny subtle `#B7791F` amber privacy wax-dot accent, trustworthy dignified mood, zero text, transparent background.

### `HC-A072` — Generic Membership QR ID Concept (NO Fake Real Data!)
- **File:** `04-workflow-trust/hc-a072-qr-card-concept.png`
- **Size / Format:** `1200×900`, **Transparent PNG**
- **Prompt:** Sleek floating 3D mockup of a horizontal matte-white and deep-teal (`#065664`) modern membership card tilted gracefully at 12 degrees, featuring only an abstract blurred neutral geometric square block where a QR code sits and subtle embossed wavy lines (ZERO real QR code, ZERO names, ZERO fake numbers, ZERO logos), transparent background.

### `HC-A073` — Peer Learning & Resource Library Concept
- **File:** `04-workflow-trust/hc-a073-resource-library.webp`
- **Size / Format:** `1200×900`, `WebP`, **Crisp White `#FFFFFF`**
- **Prompt:** Bright airy editorial photograph of clean minimal study materials on a pale white oak desk: neatly stacked teal and cream blank study binders, brass bookmark, warm desk lamp turned off in morning light, laptop closed softly — conveying ethical learning hub.

### `HC-A074` — Zero Patient Data Policy Visual
- **File:** `04-workflow-trust/hc-a074-no-patient-data.png`
- **Size / Format:** `1024×1024`, **Transparent PNG**
- **Prompt:** Minimalist 3D ceramic studio visual of a blank clean privacy mask sheet slipping cleanly behind a crisp translucent shield in `#0D8C93` and white, calm reassuring privacy aesthetic (no frightening red danger skull!), zero text, transparent background.

---

## 5. Planned Future Ecosystem Visuals (`HC-A075`–`HC-A084`)

*Always label these in UI with **`Planned · Not yet live` / `منصوبہ بند · ابھی لائیو نہیں`**. Never advertise them as live booking services!*

### `HC-A075` — Future Concept: Doctors Consultation Studio Visual
- **File:** `05-future-ecosystem/hc-a075-future-doctors.webp`
- **Size / Format:** `1200×900`, `WebP`, **Pure White `#FFFFFF`**
- **Prompt:** Calm high-key editorial photograph of a tidy sunlit minimal consultation desk: wooden chair, clean matte stethoscope, blank notepad, glass carafe with water, soft white curtain daylight, serene readiness, zero patients, zero text.

### `HC-A076` — Future Concept: Home Nursing Care Supplies (Minimalist)
- **File:** `05-future-ecosystem/hc-a076-future-nursing.webp`
- **Size / Format:** `1200×900`, `WebP`, **Crisp `#F5F8F9`**
- **Prompt:** Refined flat-lay photograph on soft `#F5F8F9` surface: neatly folded pure-white cotton medical towel, clean matte blood-pressure cuff neatly rolled, subtle deep-teal nurse pouch, minimalist clean aesthetic symbolizing organized future home nursing.

### `HC-A077` — Future Concept: Diagnostic Lab Clean Glassware
- **File:** `05-future-ecosystem/hc-a077-future-lab.webp`
- **Size / Format:** `1200×900`, `WebP`, **Pure White `#FFFFFF`**
- **Prompt:** High-precision clean macro studio photo of empty crystal-clear glass test tubes standing upright in a brushed aluminum minimalist rack on pure white `#FFFFFF`, delicate turquoise daylight refraction, zero blood, zero messy liquid, zero fake lab logos.

### `HC-A078` — Future Concept: Licensed Pharmacy Minimal Bottles
- **File:** `05-future-ecosystem/hc-a078-future-pharmacy.webp`
- **Size / Format:** `1200×900`, `WebP`, **Pure White `#FFFFFF`**
- **Prompt:** Tasteful minimalist studio arrangement of three unlabelled frosted amber and matte-white apothecary medicine jars beside a small crisp blank prescription-pad outline on pure white `#FFFFFF`, serene pharmaceutical trust, zero pill brand names, zero text.

### `HC-A079` — Future Concept: Rehabilitation & Physiotherapy Studio
- **File:** `05-future-ecosystem/hc-a079-future-rehab.webp`
- **Size / Format:** `1200×900`, `WebP`, **Warm Ivory `#FCFBF9`**
- **Prompt:** Calm bright minimalist physiotherapy space with pale wooden floor, rolled sage-teal therapy mat, clean balance ball in corner, tall sheer sunlit window, peaceful recovery atmosphere, zero logos.

### `HC-A080` — Future Concept: Elder Dignity & Home Calm
- **File:** `05-future-ecosystem/hc-a080-future-elder.webp`
- **Size / Format:** `1200×900`, `WebP`, **Warm Daylight**
- **Prompt:** Gentle respectful editorial close-up photo of a younger South Asian hand lightly resting on an elderly parent's hand on a soft white woven shawl by a sunlit window, calm warmth, dignity, and comfort at home.

### `HC-A081` — Future Concept: Maternal & Child Wellness Room
- **File:** `05-future-ecosystem/hc-a081-future-maternal.webp`
- **Size / Format:** `1200×900`, `WebP`, **Soft Ivory-White**
- **Prompt:** Peaceful high-key minimalist interior corner with neatly folded soft cream and pale-teal cotton baby blankets in a woven basket beside soft sunlit sheer curtains, gentle clean calm aesthetic, zero logos.

### `HC-A082` — Future Concept: Islamabad & Rawalpindi Architectural Calm
- **File:** `05-future-ecosystem/hc-a082-islamabad-skyline.webp`
- **Size / Format:** `1600×900`, `WebP`, **Soft High-Key Mist White**
- **Prompt:** Minimalist wide pastel daylight architectural view evoking clean modern Islamabad avenues and distant soft Margalla hills veiled in pale morning mist, bright pure airy white-sky upper half for headline overlay, respectful subtle regional identity.

### `HC-A083` — Future Concept: Connected Mobile App Outline (Generic Blank Frame)
- **File:** `05-future-ecosystem/hc-a083-future-app-frame.png`
- **Size / Format:** `1000×1200`, **Transparent PNG**
- **Prompt:** Minimalist floating matte-white smartphone mockup tilted gently at 10 degrees displaying only an abstract calm `#E6F5F6` gradient screen with two subtle frosted placeholder cards (ZERO readable text, ZERO booking buttons, ZERO fake ratings!), crisp soft shadow edge, transparent background.

### `HC-A084` — Future Concept: Family Updates Calm Envelope
- **File:** `05-future-ecosystem/hc-a084-family-updates.png`
- **Size / Format:** `1024×1024`, **Transparent PNG**
- **Prompt:** Crisp clean 3D illustration of a pale-white modern mailbox/envelope tinted with `#0D8C93` teal interior fold and one delicate `#FF7D43` notification dot (no numbers!), calm non-urgent update aesthetic, transparent background.

---

## 6. Professional White-First Backgrounds & Subtle Textures (`HC-A085`–`HC-A094`)

*All light backgrounds keep **high WCAG readability (`>= 10:1` with `#1F2D33` ink)** so text stays razor-sharp on cheap Android screens and bright sunlight.*

### `HC-A085` — Pure White Soft Daylight Studio Gradient
- **File:** `06-backgrounds/hc-a085-bg-white-daylight.webp`
- **Size / Format:** `1920×1080`, `WebP` (seamless calm)
- **Prompt:** Minimalist ultra-clean pure white `#FFFFFF` background with barely perceptible diagonal morning daylight falloff transitioning delicately to `#F5F8F9` in the far corners, spotless high-key studio backdrop.

### `HC-A086` — Whisper Teal Halo on Pure White
- **File:** `06-backgrounds/hc-a086-bg-teal-halo.webp`
- **Size / Format:** `1920×1080`, `WebP`
- **Prompt:** Spotless pure white `#FFFFFF` background with one ultra-soft diffused radial mist of `#E6F5F6` (under 40% tint) in the upper-right corner and a microscopic whisper of `#FFF4EE` warmth in the lower-left, completely calm and legible behind dark text.

### `HC-A087` — Fine Editorial Architectural Grid (Light)
- **File:** `06-backgrounds/hc-a087-bg-swiss-grid.svg` (or `1920×1080` PNG)
- **Size / Format:** `1920×1080`, tileable subtle SVG/PNG
- **Prompt:** Crisp razor-thin hairline geometric square grid (`#DCE6E8` at 30% opacity) over spotless pure white `#FFFFFF` background, precision Swiss medical journal aesthetic.

### `HC-A088` — Soft Organic Silk Contour Waves (White-on-White)
- **File:** `06-backgrounds/hc-a088-bg-white-contours.webp`
- **Size / Format:** `1920×1080`, `WebP`
- **Prompt:** Minimalist white-on-white architectural relief texture: ultra-smooth barely visible flowing topographic silk curves casting whisper-soft pale-slate shadows across pure white `#FFFFFF`, luxury clinical elegance.

### `HC-A089` — Fine Uncoated Cotton Medical Journal Paper Texture
- **File:** `06-backgrounds/hc-a089-bg-cotton-paper.webp`
- **Size / Format:** `1920×1080`, tileable `WebP`
- **Prompt:** Macro overhead photograph of spotless luxury warm-white `#FCFBF9` uncoated cotton archival paper, ultra-subtle tactile fiber grain, completely even lighting, ideal for Design 3 Warm Humanist background.

### `HC-A090` — Soft White Architectural Arches (Shadow Only)
- **File:** `06-backgrounds/hc-a090-bg-arches-shadow.webp`
- **Size / Format:** `1920×1080`, `WebP`
- **Prompt:** Minimalist smooth pure white `#FFFFFF` plaster wall with delicate faint morning sunlight arch shadows from an off-camera window in the far right third, wide clean white area across left two-thirds for readable hero text.

### `HC-A091` — Frosted Glass Refraction Mesh (Design 5 Base)
- **File:** `06-backgrounds/hc-a091-bg-glass-frost.webp`
- **Size / Format:** `1920×1080`, `WebP`
- **Prompt:** Luminous pure white `#FFFFFF` glassmorphic studio backdrop featuring extremely pale diffused mint-aqua (`#E6F5F6`), whisper turquoise (`#D2F0F2`), and pearl gradients softened through frosted glass blur, clean open center.

### `HC-A092` — Dark Mode Deep Teal Silk Backdrop
- **File:** `06-backgrounds/hc-a092-bg-dark-teal.webp`
- **Size / Format:** `1920×1080`, `WebP`
- **Prompt:** Calm luxury dark-mode healthcare background: ultra-smooth deep night-teal (`#08181C`) gently undulating into faint muted `#0F262C` silk shadows with a tiny distant `#0D8C93` ambient rim glow, high-contrast calm backdrop for crisp white typography.

### `HC-A093` — Footer Rich Petrol Gradient Texture
- **File:** `06-backgrounds/hc-a093-bg-footer-petrol.webp`
- **Size / Format:** `1920×600`, `WebP`
- **Prompt:** Minimalist dark-teal `#0A3F4A` subtle architectural textured backdrop with ultra-faint curved matte tonal ribs, dignified calm grounding base for website footer.

### `HC-A094` — Subtle Cross-Dot Clinical Matrix Texture
- **File:** `06-backgrounds/hc-a094-bg-dot-matrix.png`
- **Size / Format:** `1200×1200`, tileable `PNG`
- **Prompt:** Ultra-clean sparse dot matrix pattern of tiny 2px `#9BB6BC` dots spaced widely at 40px intervals on pure transparent background, ideal overlay for subtle cards and hero margins.

---

## 7. System State Illustrations (`HC-A095`–`HC-A104`)

*Consistent calm 3D frosted ceramic-and-teal visual language on **true transparent PNG** for every honest app state (loading, empty, setup pending, offline, error, success, 404).*

### `HC-A095` — Enquiry Received Success Illustration
- **File:** `07-states/hc-a095-state-success.png`
- **Size / Format:** `720×720`, **Transparent PNG**
- **Prompt:** Minimalist clean 3D studio render of a smooth rounded white-and-teal envelope resting upright behind a floating soft `#2E9E5B` emerald check disc, calm reassuring daylight, zero text, transparent background.

### `HC-A096` — Database Setup / Connection Pending Illustration
- **File:** `07-states/hc-a096-state-pending.png`
- **Size / Format:** `720×720`, **Transparent PNG**
- **Prompt:** Clean 3D frosted studio illustration of two sleek rounded matte-teal (`#0D8C93`) connector cable ends hovering peacefully millimeters apart with a small warm amber (`#FEB83C`) glowing spark gap, honest non-alarmist setup-in-progress mood, transparent background.

### `HC-A097` — Empty FAQ / No Search Results Illustration
- **File:** `07-states/hc-a097-state-empty-search.png`
- **Size / Format:** `720×720`, **Transparent PNG**
- **Prompt:** Minimalist 3D glass magnifying glass leaning calmly against an open clean blank white notepad folder with soft pale-teal tab, friendly quiet empty-state look, zero question-mark text clutter, transparent background.

### `HC-A098` — Offline / Reconnecting Illustration
- **File:** `07-states/hc-a098-state-offline.png`
- **Size / Format:** `720×720`, **Transparent PNG**
- **Prompt:** Calm minimalist 3D ceramic cloud gently shaded pale slate-gray (`#A6C0C5`) with one tiny translucent teal dotted arc beneath it, quiet gentle offline indicator (not scary red storm lightning!), transparent background.

### `HC-A099` — Friendly Error Recovery Illustration
- **File:** `07-states/hc-a099-state-error.png`
- **Size / Format:** `720×720`, **Transparent PNG**
- **Prompt:** Tasteful minimalist 3D rounded white card slightly tilted with a small muted coral-terracotta (`#C62828` soft matte tone) circular exclamation badge beside a smooth circular retry arrow, calm respectful recovery tone, transparent background.

### `HC-A100` — Stage 2 Portal Opening Soon Illustration
- **File:** `07-states/hc-a100-state-coming-soon.png`
- **Size / Format:** `720×720`, **Transparent PNG**
- **Prompt:** Sleek minimalist 3D arched doorway in frosted glass and deep teal (`#065664`) slightly ajar with warm soft morning `#FFF8EB` daylight shining gently outward onto a white floor, hopeful future-release mood, transparent background.

### `HC-A101` — Privacy / Cookie Preference Shield
- **File:** `07-states/hc-a101-state-cookie-shield.png`
- **Size / Format:** `720×720`, **Transparent PNG**
- **Prompt:** Minimalist 3D render of a crisp frosted-white shield hugging a clean horizontal toggle switch in deep-teal `#065664` with soft off/on clarity, zero cookie food cartoon clutter, transparent background.

### `HC-A102` — Newsletter Welcome Illustration
- **File:** `07-states/hc-a102-state-newsletter.png`
- **Size / Format:** `720×720`, **Transparent PNG**
- **Prompt:** Clean studio 3D minimal folded white letter card gently peeking out of a sleek `#0D8C93` matte envelope accented by one tiny warm `#FF7D43` wax-dot seal, zero text, transparent background.

### `HC-A103` — 404 Page Not Found Illustration
- **File:** `07-states/hc-a103-state-404.png`
- **Size / Format:** `800×800`, **Transparent PNG**
- **Prompt:** Tasteful calm 3D studio object: a minimalist brushed-steel and frosted-white compass resting softly on a pale-teal geometric map fold pointing gently upward-right, quiet dignified "wrong turn, let's head home" mood, zero giant ugly "404" text baked in, transparent background.

### `HC-A104` — Confidential Safety Report Active State
- **File:** `07-states/hc-a104-state-confidential.png`
- **Size / Format:** `720×720`, **Transparent PNG**
- **Prompt:** Minimalist 3D studio object: crisp opaque deep-teal (`#0A3F4A`) privacy lock badge hovering calmly above a folded matte-cream confidential report sheet with soft `#B7791F` amber border highlight, secure serious safeguarding tone, transparent background.

---

## 8. Studio 3D Minimal Objects & Pathway Category Icons (`HC-A105`–`HC-A114`)

*All `512×512` crisp **true transparent PNG** objects matching HOMIGO CARE colors — perfect for cards, tabs, and subtle hero accents across all 5 designs.*

### `HC-A105` — Minimal 3D Stethoscope Icon (Doctors)
- **File:** `08-objects-icons/hc-a105-obj-stethoscope.png`
- **Size / Format:** `512×512`, **Transparent PNG**
- **Prompt:** Clean tactile 3D studio icon of a minimalist modern stethoscope in brushed silver and `#065664` deep-teal tubing with soft white daylight sheen, centered cleanly, transparent background.

### `HC-A106` — Minimal 3D Medical Cross-Heart Care Icon (Nurses)
- **File:** `08-objects-icons/hc-a106-obj-nursing-badge.png`
- **Size / Format:** `512×512`, **Transparent PNG**
- **Prompt:** Refined 3D matte ceramic rounded-square clinical badge in `#0D8C93` teal featuring a subtle embossed white rounded plus/heart harmony mark (NOT Red Cross copyright color!), crisp studio edges, transparent background.

### `HC-A107` — Minimal 3D Graduation Cap & Diploma (Students)
- **File:** `08-objects-icons/hc-a107-obj-student-cap.png`
- **Size / Format:** `512×512`, **Transparent PNG**
- **Prompt:** Tactile minimalist 3D academic mortarboard in matte `#065664` deep teal with warm `#FF7D43` tassel resting gently beside a rolled ivory parchment tied with a crisp teal ribbon, soft shadows, transparent background.

### `HC-A108` — Minimal 3D Precision Microscope (Allied Health / MLT)
- **File:** `08-objects-icons/hc-a108-obj-microscope.png`
- **Size / Format:** `512×512`, **Transparent PNG**
- **Prompt:** Clean sculpted minimalist 3D optical laboratory microscope in matte pearl-white, brushed steel, and `#0D8C93` teal base accent, studio isolated, transparent background.

### `HC-A109` — Minimal 3D Clipboard Checklist (Verification)
- **File:** `08-objects-icons/hc-a109-obj-clipboard.png`
- **Size / Format:** `512×512`, **Transparent PNG**
- **Prompt:** Sleek minimalist 3D matte-white clipboard with brushed-silver top clip and three embossed pale-gray line bars with tiny `#2E9E5B` emerald check dots, zero text, transparent background.

### `HC-A110` — Minimal 3D Core Team Interlocking Rings
- **File:** `08-objects-icons/hc-a110-obj-core-team.png`
- **Size / Format:** `512×512`, **Transparent PNG**
- **Prompt:** Sculptural 3D abstract object: three smooth rounded frosted-glass rings in `#065664`, `#27B3BC`, and soft `#FF7D43` gracefully interlocking in balanced equilibrium, symbolizing cross-functional Core Team operations, transparent background.

### `HC-A111` — Minimal 3D Frosted Pharmacy Capsule & Jar
- **File:** `08-objects-icons/hc-a111-obj-pharmacy.png`
- **Size / Format:** `512×512`, **Transparent PNG**
- **Prompt:** Clean minimalist 3D unlabelled matte-white pharmacy jar beside one clean rounded two-tone `#0D8C93`/white capsule, soft daylight gloss, studio isolated, zero text, transparent background.

### `HC-A112` — Minimal 3D Glass Shield Checkmark
- **File:** `08-objects-icons/hc-a112-obj-shield-check.png`
- **Size / Format:** `512×512`, **Transparent PNG**
- **Prompt:** Luxury minimalist 3D frosted translucent glass shield rimmed in deep teal (`#065664`) with a smooth crisp embossed white checkmark centered inside, soft studio reflections, transparent background.

### `HC-A113` — Minimal 3D Compact Video Camera (Student Intro Video)
- **File:** `08-objects-icons/hc-a113-obj-video.png`
- **Size / Format:** `512×512`, **Transparent PNG**
- **Prompt:** Tactile minimalist 3D matte-white and `#065664` teal rounded video camera icon object with subtle glossy glass lens and tiny `#FF7D43` side dot, zero text, transparent background.

### `HC-A114` — Minimal 3D Care Heart Sculpture
- **File:** `08-objects-icons/hc-a114-obj-care-heart.png`
- **Size / Format:** `512×512`, **Transparent PNG**
- **Prompt:** Smooth sculpted ceramic matte warm-orange (`#FF7D43`) rounded heart subtly wrapped by a delicate translucent turquoise (`#27B3BC`) curved ribbon embrace, peaceful luxury healthcare emblem accent, transparent background.

---

## 9. Social Media, OG Share Card Bases & Headers (`HC-A115`–`HC-A120`)

*Generate clean text-free base artwork so HTML/Figma overlays crisp official English/Urdu titles + the official `logo-horizontal.webp` cleanly.*

### `HC-A115` — OpenGraph Social Share Base (Design 1 — Pure White Editorial)
- **File:** `09-social-og/hc-a115-og-d1-white.jpg`
- **Size / Format:** `1200×630`, `JPG` / `WebP`
- **Prompt:** Spotless pure white `#FFFFFF` OpenGraph banner base with a refined sunlit Pakistani healthcare professional trio cleanly anchored on the right 42% blending smoothly into wide open empty `#FFFFFF` space on the left 58% for official typography overlay, subtle faint `#DCE6E8` bottom border rule, zero text, zero logo.

### `HC-A116` — OpenGraph Social Share Base (Design 2 — Swiss Care)
- **File:** `09-social-og/hc-a116-og-d2-swiss.jpg`
- **Size / Format:** `1200×630`, `JPG` / `WebP`
- **Prompt:** Ultra-crisp alabaster `#FAFBFB` Swiss editorial banner base with a precise geometric `#065664` vertical bar and crisp `#FF7D43` hairline accent on the far right framing a soft stethoscope flat-lay detail, wide clean blank left area for headline, zero text.

### `HC-A117` — OpenGraph Social Share Base (Design 3 — Warm Humanist)
- **File:** `09-social-og/hc-a117-og-d3-humanist.jpg`
- **Size / Format:** `1200×630`, `JPG` / `WebP`
- **Prompt:** Warm ivory-white `#FCFBF9` banner base blending softly into pale sunlit morning mist overlooking subtle serene Islamabad-inspired foothills on the right edge, peaceful warm calm openness on the left for text overlay, zero text.

### `HC-A118` — OpenGraph Social Share Base (Design 4 — Executive Institutional)
- **File:** `09-social-og/hc-a118-og-d4-executive.jpg`
- **Size / Format:** `1200×630`, `JPG` / `WebP`
- **Prompt:** Prestige deep-teal `#0A3F4A` subtle textured right panel paired with crisp pure white `#FFFFFF` open left 68% editorial canvas separated by a delicate matte gold `#FEB83C` hairline rule, clean institutional credibility, zero text, zero logo.

### `HC-A119` — OpenGraph Social Share Base (Design 5 — Dynamic Glass)
- **File:** `09-social-og/hc-a119-og-d5-glass.jpg`
- **Size / Format:** `1200×630`, `JPG` / `WebP`
- **Prompt:** Pure luminous white `#FFFFFF` OpenGraph banner base with layered soft frosted translucent aqua (`#27B3BC`) and deep-teal (`#065664`) 3D glass discs gracefully floating on the far right, calm blank white copy space on the left, zero text.

### `HC-A120` — Email & Newsletter Header Strip Base
- **File:** `09-social-og/hc-a120-email-header.jpg`
- **Size / Format:** `1200×320`, `JPG` / `WebP`
- **Prompt:** Clean wide pure white `#FFFFFF` email header banner base featuring a whisper-soft horizontal curved silk accent band in `#E6F5F6`, `#0D8C93`, and hairline `#FF7D43` sweeping delicately along the bottom edge, wide spotless white top area for official logo placement, zero text.

---

## 10. Quick Checklist Before Zipping & Uploading
- [ ] All filenames match `HC-A001`–`HC-A120` inside the folders listed in Section 0.D.
- [ ] Cutouts (`01-characters/`, `07-states/`, `08-objects-icons/`) have **TRUE transparent backgrounds** (check checkerboard in preview — NOT fake gray/white squares!).
- [ ] Realistic doctors/nurses have **5 normal fingers**, natural skin texture, modest Pakistani clinical attire, and **ZERO garbled AI text / fake logos / fake ID numbers**.
- [ ] Animated assets (`02-animated/`) are short, subtle, calm loops (no jerky strobe or flashing effects) and exported cleanly as `.webm` (alpha) or crisp PNG sprite sheets.
- [ ] Hero backgrounds (`06-backgrounds/`, `03-themes/`) are **pure white / crisp alabaster**, ensuring dark teal text remains effortless to read on Android phones in daylight.

*(Note: Once you send the ZIP — or approve starting the **5 New White-First Design Switcher UI** right now — I will wire all 5 completely distinct themes and map every uploaded asset cleanly into the live site!)*
