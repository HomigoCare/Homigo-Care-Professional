import type { EnquiryKind } from '../lib/validation';

export type Locale = 'en' | 'ur';

export interface PathwayItem {
  id: 'student' | 'nursing' | 'doctor' | 'allied' | 'core_team';
  title: string;
  subtitle: string;
  audience: string;
  requirements: string[];
  assessmentNote: string;
  statusLabel: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface SiteCopy {
  brand: string;
  tagline: string;
  regionLabel: string;
  skipToContent: string;
  nav: {
    home: string;
    about: string;
    join: string;
    team: string;
    families: string;
    contact: string;
    policies: string;
    joinCta: string;
    langSwitch: string;
    themeLight: string;
    themeDark: string;
    openMenu: string;
    closeMenu: string;
  };
  mobileTabs: {
    home: string;
    about: string;
    join: string;
    families: string;
    contact: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    trustLine: string;
    howTitle: string;
    howIntro: string;
    steps: { title: string; detail: string }[];
    reviewTitle: string;
    reviewPoints: { title: string; detail: string }[];
    ecosystemTitle: string;
    ecosystemIntro: string;
    ecosystemStatus: string;
    ecosystemItems: { name: string; detail: string }[];
    pathwaysPreviewTitle: string;
    pathwaysPreviewLink: string;
    teamTeaserTitle: string;
    teamTeaserBody: string;
    teamTeaserLink: string;
    faqTeaserTitle: string;
    faqTeaserLink: string;
  };
  about: {
    kicker: string;
    title: string;
    intro: string;
    problemTitle: string;
    problemBody: string;
    missionTitle: string;
    missionBody: string;
    nowTitle: string;
    nowLabel: string;
    nowItems: string[];
    laterTitle: string;
    laterLabel: string;
    laterItems: string[];
    principlesTitle: string;
    principles: string[];
  };
  join: {
    kicker: string;
    title: string;
    intro: string;
    internalNotice: string;
    requirementsHeading: string;
    assessmentHeading: string;
    startInterestCta: string;
    pathways: PathwayItem[];
  };
  team: {
    kicker: string;
    title: string;
    intro: string;
    founderRole: string;
    founderName: string;
    founderNote: string;
    governanceTitle: string;
    governanceItems: { title: string; detail: string }[];
    publishingNotice: string;
    contactCta: string;
  };
  families: {
    kicker: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    formTitle: string;
    nameLabel: string;
    contactLabel: string;
    consentLabel: string;
    submitLabel: string;
    plannedListTitle: string;
    plannedItems: string[];
  };
  contact: {
    kicker: string;
    title: string;
    intro: string;
    faqTitle: string;
    faqSearchPlaceholder: string;
    faqEmpty: string;
    faqClear: string;
    formTitle: string;
    confidentialNotice: string;
    confidentialBtn: string;
    nameLabel: string;
    nameHint: string;
    contactLabel: string;
    contactHint: string;
    kindLabel: string;
    messageLabel: string;
    messageHint: string;
    consentLabel: string;
    submitLabel: string;
    submittingLabel: string;
    receivedTitle: string;
    receivedBody: string;
    receivedRefLabel: string;
    receivedBack: string;
    sendAnother: string;
    setupBannerTitle: string;
    setupBannerBody: string;
    offlineBanner: string;
    errorBanner: string;
    kindLabels: Record<EnquiryKind, string>;
    errors: {
      name_invalid: string;
      contact_invalid: string;
      kind_invalid: string;
      message_too_short: string;
      message_too_long: string;
      consent_required: string;
      email_invalid: string;
    };
    faqs: FaqItem[];
  };
  policies: {
    kicker: string;
    title: string;
    intro: string;
    draftNotice: string;
    backToAll: string;
    items: {
      slug: 'privacy' | 'terms' | 'conduct' | 'cookies' | 'accessibility';
      title: string;
      summary: string;
      sections: { heading: string; body: string }[];
    }[];
    cookieControlTitle: string;
    cookieEssentialLabel: string;
    cookieAnalyticsLabel: string;
    cookieAnalyticsHelp: string;
    cookieSavedNote: string;
  };
  footer: {
    tagline: string;
    emergency: string;
    cookieNotice: string;
    rights: string;
    exploreHeading: string;
    policiesHeading: string;
    settingsHeading: string;
    newsletterHeading: string;
    newsletterPlaceholder: string;
    newsletterConsent: string;
    newsletterButton: string;
    newsletterDone: string;
    newsletterSetup: string;
  };
  notFound: {
    title: string;
    body: string;
    backHome: string;
  };
}

export const SITE_CONTENT: Record<Locale, SiteCopy> = {
  en: {
    brand: 'HOMIGO CARE',
    tagline: 'Because Care Begins at Home',
    regionLabel: 'Islamabad & Rawalpindi',
    skipToContent: 'Skip to main content',
    nav: {
      home: 'Home',
      about: 'About',
      join: 'Who can join',
      team: 'Team',
      families: 'For families',
      contact: 'Contact',
      policies: 'Policies',
      joinCta: 'Join Community',
      langSwitch: 'اردو',
      themeLight: 'Light',
      themeDark: 'Dark',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    mobileTabs: {
      home: 'Home',
      about: 'About',
      join: 'Join',
      families: 'Families',
      contact: 'Contact',
    },
    home: {
      heroTitle: 'Building a More Connected Healthcare Future — Together.',
      heroSubtitle:
        'A community of healthcare students and professionals being built in Islamabad and Rawalpindi. Join, have each qualification reviewed separately, learn, and grow with trusted peers.',
      heroPrimaryCta: 'Join the HOMIGO CARE Community',
      heroSecondaryCta: 'Explore Our Mission',
      trustLine:
        'Pre-launch professional network · Internal review is not a government licence · Not an emergency service',
      howTitle: 'How joining works',
      howIntro:
        'Four structured steps keep applications honest, private, and reviewed by named people.',
      steps: [
        {
          title: 'Create your account',
          detail: 'Verify your email or mobile number and accept our policies.',
        },
        {
          title: 'Add profile and documents',
          detail: 'Share your CV, academic or registration proof, and role details.',
        },
        {
          title: 'Assessment or interview',
          detail: 'Students complete a 5-stage screening and video; professionals follow role checks.',
        },
        {
          title: 'Review and decision',
          detail: 'Each claim is checked separately by an assigned reviewer before a final decision.',
        },
      ],
      reviewTitle: 'What “reviewed” means here',
      reviewPoints: [
        {
          title: 'Separate checks',
          detail: 'Identity, education, professional registration, and experience each carry their own status.',
        },
        {
          title: 'Human accountability',
          detail: 'A named person makes every consequential decision. Automated checks never reject applicants.',
        },
        {
          title: 'Clear boundaries',
          detail: 'HOMIGO CARE membership is an internal review. It never replaces PMDC, PNMC, or AHPC licensing.',
        },
      ],
      ecosystemTitle: 'Planned healthcare ecosystem',
      ecosystemIntro:
        'Patient-facing home healthcare services are future plans and are not yet available for booking.',
      ecosystemStatus: 'Planned · Not yet live',
      ecosystemItems: [
        { name: 'Doctors', detail: 'Qualified medical and dental consultations.' },
        { name: 'Nurses', detail: 'Degree, diploma, and specialty nursing pathways.' },
        { name: 'Diagnostic Labs', detail: 'Regulated laboratory and home sample support.' },
        { name: 'Pharmacy', detail: 'Licensed dispensing with prescription review.' },
      ],
      pathwaysPreviewTitle: 'Who can join the network',
      pathwaysPreviewLink: 'Compare all category requirements',
      teamTeaserTitle: 'Leadership and transparency',
      teamTeaserBody:
        'Only approved bios, verified roles, and consented photos are published. No invented advisors, partners, or statistics.',
      teamTeaserLink: 'View leadership page',
      faqTeaserTitle: 'Have questions before you apply?',
      faqTeaserLink: 'Search FAQs and contact us',
    },
    about: {
      kicker: 'About & Vision',
      title: 'Separating what is built today from what is planned next',
      intro:
        'HOMIGO CARE is a developing healthcare initiative focused on trust before growth, privacy before convenience, and verified evidence before public claims.',
      problemTitle: 'The challenge we are addressing',
      problemBody:
        'Students and healthcare professionals need one structured place to present credentials, gain mentorship, and collaborate ethically. Families deserve clear, honest labels showing what has actually been checked.',
      missionTitle: 'Our mission',
      missionBody:
        'To build an accountable, family-centred healthcare community starting in Islamabad and Rawalpindi — establishing strong workforce verification, education, and governance foundations before launching future clinical services.',
      nowTitle: 'Available in this phase',
      nowLabel: 'Current',
      nowItems: [
        'Public website in English and Urdu with right-to-left layout',
        'Pre-registration enquiry and family interest capture (Supabase backend)',
        'Clear eligibility, document requirements, and policy transparency',
        'Confidential reporting path separated from general enquiries',
      ],
      laterTitle: 'Future roadmap',
      laterLabel: 'Planned',
      laterItems: [
        'Member accounts, private document vault, and granular admin review (Stage 2–3)',
        'Five-stage screening assessments, interviews, and QR membership IDs (Stage 4)',
        'Research hub, mentorship, resource library, and verified directory (Stage 5+)',
        'Separate home healthcare booking mobile app pending regulatory licensing',
      ],
      principlesTitle: 'Operating principles',
      principles: [
        'One account identity with role-based permissions across web and future apps',
        'No patient-identifiable data accepted on recruitment or community forms',
        'Low-bandwidth mobile-first design usable on affordable Android phones',
        'Written consent required for directories, stories, media, and analytics',
      ],
    },
    join: {
      kicker: 'Who can join',
      title: 'Choose your pathway and inspect requirements first',
      intro:
        'Every applicant category shares one core account with tailored profile fields, evidence rules, and reviewer routing.',
      internalNotice:
        'Our review is an internal HOMIGO CARE check. It is not a government licence, university accreditation, or job guarantee.',
      requirementsHeading: 'Documents & preparation',
      assessmentHeading: 'Assessment & review pathway',
      startInterestCta: 'Register interest for this pathway',
      pathways: [
        {
          id: 'student',
          title: 'Students',
          subtitle: 'Nursing and recognised allied health programmes',
          audience: 'Current students from first semester onwards (first-semester transcript exception applies).',
          requirements: [
            'Mandatory CV / resume (PDF, DOC, or DOCX)',
            'Last semester transcript (or enrolment proof for first semester)',
            'Top three academic achievements & clinical exposure log (no patient data)',
            'One-minute introduction or patient-education video (Urdu, English, or bilingual)',
          ],
          assessmentNote: 'Five-stage internal screening assessment (7/10 pass per stage) plus human review of Stage 5 and video.',
          statusLabel: 'Account portal opens in Stage 2',
        },
        {
          id: 'nursing',
          title: 'Nurses',
          subtitle: 'BSN, Post-RN BSN, Diploma, LHV, CMW, CNA & specialty',
          audience: 'Qualified nursing professionals maintaining distinct diploma, degree, and title scopes.',
          requirements: [
            'Mandatory CV / resume',
            'Qualification degree or diploma certificate',
            'PNMC registration evidence checked against current official register',
            'Specialist certificate if claiming a post-basic or specialty designation',
          ],
          assessmentNote: 'Credential review by dimension plus role-appropriate assessment/interview if approved for track.',
          statusLabel: 'Account portal opens in Stage 2',
        },
        {
          id: 'doctor',
          title: 'Doctors & Dentists',
          subtitle: 'MBBS, House Officers, GPs, MOs, Specialists, Surgeons & BDS',
          audience: 'Medical and dental professionals verified individually via official register checks.',
          requirements: [
            'Mandatory CV / resume',
            'MBBS / BDS and postgraduate qualification evidence where claimed',
            'PMDC registration number and active status checked on pmdc.pk',
            'Experience certificates where claimed',
          ],
          assessmentNote: 'Credential and registration review only. No doctor MCQ is assigned by default.',
          statusLabel: 'Account portal opens in Stage 2',
        },
        {
          id: 'allied',
          title: 'Allied Health',
          subtitle: 'DPT, Pharm-D, MLT, Imaging, OT, Optometry, EMT & more',
          audience: 'Allied health graduates and technicians with explicit scope-of-practice boundaries.',
          requirements: [
            'Mandatory CV / resume',
            'Degree, professional diploma, or certificate matched to category',
            'AHPC or relevant regulatory evidence where applicable',
            'Documented scope-specific skills and experience',
          ],
          assessmentNote: 'Profession-specific credential check; Pharmacy Technician Category-B kept distinct from Pharmacist.',
          statusLabel: 'Account portal opens in Stage 2',
        },
        {
          id: 'core_team',
          title: 'Core Team',
          subtitle: 'Research, operations, technology, comms, finance & partnerships',
          audience: 'Non-clinical contributors helping build ethical healthcare infrastructure.',
          requirements: [
            'Mandatory CV / resume',
            'Role-specific skills and experience summary',
            'Portfolio link (https://) where applicable',
            'Availability and motivation statement',
          ],
          assessmentNote: 'Optional role-fit interview. Non-clinical members never receive clinical permissions.',
          statusLabel: 'Account portal opens in Stage 2',
        },
      ],
    },
    team: {
      kicker: 'Team & Governance',
      title: 'Transparent roles with real accountability',
      intro:
        'We publish only formally approved names, roles, and consented biographies. Placeholder team members and fabricated titles are never listed.',
      founderRole: 'Founder & Executive Director',
      founderName: 'Muhammad Aun Abbas',
      founderNote:
        'Leading the HOMIGO CARE foundation in Islamabad and Rawalpindi. Full approved biography and portrait will be published once final media consent and press assets are cleared.',
      governanceTitle: 'Planned leadership & review roles',
      governanceItems: [
        {
          title: 'Clinical & Credential Verifiers',
          detail: 'Review assigned documents only. Cannot grant final membership approval.',
        },
        {
          title: 'Assessment Reviewers',
          detail: 'Peer-review versioned questions (author differs from reviewer) and score Stage 5 rubrics.',
        },
        {
          title: 'Safeguarding & Compliance Lead',
          detail: 'Handles confidential clinical safety, misconduct, privacy, and data-breach reports.',
        },
        {
          title: 'Finance & Audit Separation',
          detail: 'Future payment checks, refund approvals, and audits remain strictly separated.',
        },
      ],
      publishingNotice:
        'Additional team profiles will appear here only after written consent, role confirmation, and editorial review.',
      contactCta: 'Reach the team',
    },
    families: {
      kicker: 'For families',
      title: 'Home healthcare services are planned — not yet available',
      subtitle:
        'Leave your contact details if you would like updates as HOMIGO CARE develops licensed home healthcare options in Islamabad and Rawalpindi.',
      disclaimer:
        'This form is an interest list only. It is NOT a booking request, medical consultation, or emergency service. In an emergency, contact local emergency services or visit the nearest hospital.',
      formTitle: 'Join the family updates list',
      nameLabel: 'Full name',
      contactLabel: 'Email or Pakistani mobile number',
      consentLabel: 'You may contact me with news when planned family services become ready.',
      submitLabel: 'Join interest list',
      plannedListTitle: 'What is being planned for future launch',
      plannedItems: [
        'Verified home nursing and post-operative support (pending licensing)',
        'Doctor consultations and follow-up guidance',
        'Regulated diagnostic lab sample collection',
        'Licensed pharmacy coordination with prescription review',
      ],
    },
    contact: {
      kicker: 'FAQs & Contact',
      title: 'Answers, enquiries, and confidential reporting',
      intro:
        'Search common questions first or send a routed enquiry. Every submitted message receives a unique reference number.',
      faqTitle: 'Frequently asked questions',
      faqSearchPlaceholder: 'Search questions (e.g. licence, video, Urdu, privacy)',
      faqEmpty: 'No matching questions found. Try another keyword or send us an enquiry.',
      faqClear: 'Clear search',
      formTitle: 'Send an enquiry',
      confidentialNotice:
        'For safeguarding, clinical safety, misconduct, harassment, or data-breach concerns, select “Confidential report” so it routes separately from general messages.',
      confidentialBtn: 'Switch to Confidential report',
      nameLabel: 'Full name',
      nameHint: 'Use your name as on official documents (2–100 characters).',
      contactLabel: 'Email or mobile number',
      contactHint: 'Example: name@example.org or 03001234567',
      kindLabel: 'Enquiry category',
      messageLabel: 'Message',
      messageHint: 'Optional for simple interest, or 10–2000 characters. Do not enter patient identifiers or CNIC numbers.',
      consentLabel: 'I agree that HOMIGO CARE may use these details to reply to my enquiry.',
      submitLabel: 'Send enquiry',
      submittingLabel: 'Sending…',
      receivedTitle: 'Enquiry received',
      receivedBody: 'Thank you for reaching out. Keep this reference number for follow-up.',
      receivedRefLabel: 'Reference number',
      receivedBack: 'Back to Home',
      sendAnother: 'Send another enquiry',
      setupBannerTitle: 'Database connection pending',
      setupBannerBody:
        'This site is connected to a real Supabase backend. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (see docs/CONNECTIONS_GUIDE.md) to save live enquiries. Your text has been kept.',
      offlineBanner: 'You appear to be offline. Your details are kept on screen — reconnect and try again.',
      errorBanner: 'Your enquiry could not be saved right now. Please check your connection and try again.',
      kindLabels: {
        interest: 'General interest in joining',
        student: 'Student pathway',
        nursing: 'Nursing professional pathway',
        doctor: 'Doctor or dentist pathway',
        allied: 'Allied health pathway',
        core_team: 'Core team / volunteer role',
        institution: 'Institutional partnership',
        family_interest: 'Family service updates (planned)',
        general: 'General question',
        support: 'Technical support',
        confidential: 'Confidential report (safeguarding / safety / breach)',
      },
      errors: {
        name_invalid: 'Please enter a valid name (2–100 letters).',
        contact_invalid: 'Enter a valid email or 11-digit Pakistani mobile starting with 03 (or +923).',
        kind_invalid: 'Please select a valid enquiry category.',
        message_too_short: 'Please write at least 10 characters, or leave optional notes blank.',
        message_too_long: 'Please keep your message under 2000 characters.',
        consent_required: 'Please confirm consent so we can reply to your enquiry.',
        email_invalid: 'Please enter a valid email address.',
      },
      faqs: [
        {
          id: 'faq-licence',
          category: 'Verification',
          question: 'Is HOMIGO CARE review a government or professional licence?',
          answer: 'No. Every review performed by HOMIGO CARE is an internal check against submitted evidence. Statutory registration must always be confirmed through PMDC, PNMC, AHPC, or the relevant official authority.',
        },
        {
          id: 'faq-booking',
          category: 'Services',
          question: 'Can I book a nurse, doctor, or lab test on this website today?',
          answer: 'Not yet. This website builds and reviews the professional community first. Home healthcare booking services are planned for a separate future release after regulatory licensing.',
        },
        {
          id: 'faq-video',
          category: 'Students',
          question: 'Who must submit the one-minute screening video?',
          answer: 'Only student applicants submit the one-minute video (personal introduction or patient education topic in Urdu, English, or both). Doctors, nurses, allied health professionals, and core team applicants are not asked for the student video.',
        },
        {
          id: 'faq-doctor-mcq',
          category: 'Professionals',
          question: 'Do doctors have to take the five-stage student MCQ assessment?',
          answer: 'No. Doctor and dentist applicants go through credential and active PMDC status verification. No doctor MCQ is assigned by default.',
        },
        {
          id: 'faq-privacy',
          category: 'Privacy',
          question: 'Can I include patient details or CNIC scans in the contact form?',
          answer: 'Never. Do not submit patient names, medical record numbers, photos, or identity scans in public enquiry forms. Document uploads will only open inside encrypted private storage in Stage 3.',
        },
        {
          id: 'faq-urdu',
          category: 'Accessibility',
          question: 'Is the website available in Urdu as well as English?',
          answer: 'Yes. Switch between English (LTR) and Urdu (RTL) anytime using the language toggle. Note that Urdu wording is a draft awaiting final review by a fluent clinical speaker.',
        },
      ],
    },
    policies: {
      kicker: 'Policies & Legal',
      title: 'Clear commitments on privacy, conduct, and accessibility',
      intro:
        'These policies explain how HOMIGO CARE handles data and standards during pre-launch and future phases.',
      draftNotice:
        'Draft policy text — formal Pakistani legal review (including PECA 2016 and pending data-protection legislation) is required before collecting real identity documents.',
      backToAll: 'All policies',
      items: [
        {
          slug: 'privacy',
          title: 'Privacy Policy',
          summary: 'What we collect today, why we collect it, and how access is restricted.',
          sections: [
            {
              heading: 'Data collected in this phase',
              body: 'When you submit an enquiry or family interest form, we collect only your name, email or mobile number, enquiry category, optional message, language preference, and consent timestamp.',
            },
            {
              heading: 'How access is protected',
              body: 'Public visitors cannot read submitted enquiries. Our Supabase database enforces insert-only Row-Level Security. Future CNICs, CVs, and transcripts will live exclusively in private encrypted buckets.',
            },
            {
              heading: 'Your rights',
              body: 'You may request correction, export, or deletion of your personal data by contacting us. Some records may be retained where required by law.',
            },
          ],
        },
        {
          slug: 'terms',
          title: 'Terms of Use',
          summary: 'Rules for using this pre-launch website and submitting enquiries.',
          sections: [
            {
              heading: 'Not a clinical or emergency service',
              body: 'HOMIGO CARE does not provide diagnosis, prescriptions, emergency dispatch, or live patient bookings on this website. Always seek emergency care at the nearest hospital.',
            },
            {
              heading: 'No automatic membership or employment',
              body: 'Sending an enquiry or interest form does not create membership, partnership, job placement, or service booking.',
            },
            {
              heading: 'Accuracy and prohibited content',
              body: 'Do not submit false credentials, spam, harassment, or identifiable patient records.',
            },
          ],
        },
        {
          slug: 'conduct',
          title: 'Code of Conduct',
          summary: 'Professional respect, confidentiality, and honest representation.',
          sections: [
            {
              heading: 'Patient confidentiality first',
              body: 'Zero identifiable patient details, photos, ward records, or case notes may ever be shared on forms, portfolios, or community spaces.',
            },
            {
              heading: 'Respect and integrity',
              body: 'Harassment, discrimination, misinformation, plagiarism, and undisclosed conflicts of interest are prohibited. Concerns may be submitted via our Confidential report option.',
            },
          ],
        },
        {
          slug: 'cookies',
          title: 'Cookies & Analytics',
          summary: 'Essential preferences stay on; optional analytics stays off until you opt in.',
          sections: [
            {
              heading: 'Essential storage only by default',
              body: 'We store only your selected language (English/Urdu), theme preference (light/dark), and cookie preference in your browser. No advertising trackers are loaded.',
            },
          ],
        },
        {
          slug: 'accessibility',
          title: 'Accessibility Statement',
          summary: 'Built for Android phones, low bandwidth, keyboards, and screen readers.',
          sections: [
            {
              heading: 'Design standards',
              body: 'We target WCAG 2.1 AA contrast, minimum 48 px touch targets on mobile, visible orange keyboard focus rings, reduced-motion support, and full English/Urdu RTL layout parity.',
            },
            {
              heading: 'Assessment accommodations',
              body: 'Applicants requiring extra time or technical accommodations will be able to request them before starting future assessments.',
            },
          ],
        },
      ],
      cookieControlTitle: 'Manage your preference',
      cookieEssentialLabel: 'Essential site storage (language, theme, consent) — Always active',
      cookieAnalyticsLabel: 'Allow privacy-aware anonymous analytics',
      cookieAnalyticsHelp: 'Off by default. Never records names, phone numbers, emails, or form text.',
      cookieSavedNote: 'Preference saved in this browser.',
    },
    footer: {
      tagline: 'Because Care Begins at Home',
      emergency:
        'HOMIGO CARE does not provide emergency services. In an emergency, contact local emergency services or visit the nearest hospital.',
      cookieNotice: 'We use essential storage only. Analytics stays off unless you allow it.',
      rights: '© 2026 HOMIGO CARE. All rights reserved.',
      exploreHeading: 'Explore',
      policiesHeading: 'Policies',
      settingsHeading: 'Preferences',
      newsletterHeading: 'Updates (optional)',
      newsletterPlaceholder: 'your@email.com',
      newsletterConsent: 'Send me HOMIGO CARE launch updates',
      newsletterButton: 'Subscribe',
      newsletterDone: 'Subscribed. Thank you.',
      newsletterSetup: 'Connect Supabase (VITE_SUPABASE_URL & ANON_KEY) to enable live subscriptions.',
    },
    notFound: {
      title: 'Page not found',
      body: 'The page you requested could not be found or has moved.',
      backHome: 'Return to Home',
    },
  },
  ur: {
    brand: 'HOMIGO CARE',
    tagline: 'کیونکہ دیکھ بھال گھر سے شروع ہوتی ہے',
    regionLabel: 'اسلام آباد اور راولپنڈی',
    skipToContent: 'اصل مواد پر جائیں',
    nav: {
      home: 'ہوم',
      about: 'تعارف',
      join: 'کون شامل ہو سکتا ہے',
      team: 'ٹیم',
      families: 'خاندانوں کے لیے',
      contact: 'رابطہ',
      policies: 'پالیسیاں',
      joinCta: 'شامل ہوں',
      langSwitch: 'English',
      themeLight: 'لائٹ',
      themeDark: 'ڈارک',
      openMenu: 'مینیو کھولیں',
      closeMenu: 'مینیو بند کریں',
    },
    mobileTabs: {
      home: 'ہوم',
      about: 'تعارف',
      join: 'شمولیت',
      families: 'خاندان',
      contact: 'رابطہ',
    },
    home: {
      heroTitle: 'مل کر صحت کی دیکھ بھال کا بہتر اور مربوط مستقبل بنائیں۔',
      heroSubtitle:
        'اسلام آباد اور راولپنڈی میں طلبہ اور ہیلتھ کیئر ماہرین کی ایک بااعتماد کمیونٹی زیرِ تعمیر ہے۔ شامل ہوں، اپنی اسناد الگ الگ چیک کروائیں، سیکھیں اور آگے بڑھیں۔',
      heroPrimaryCta: 'ہومیگو کیئر کمیونٹی میں شامل ہوں',
      heroSecondaryCta: 'ہمارا مقصد جانیں',
      trustLine:
        'پری لانچ پروفیشنل نیٹ ورک · ہمارا جائزہ سرکاری لائسنس نہیں ہے · یہ ایمرجنسی سروس نہیں ہے',
      howTitle: 'شمولیت کا طریقہ',
      howIntro:
        'چار واضح مراحل درخواست کو شفاف، محفوظ اور ذمہ دار بناتے ہیں۔',
      steps: [
        {
          title: 'اکاؤنٹ بنائیں',
          detail: 'ای میل یا موبائل کی تصدیق کریں اور پالیسیاں قبول کریں۔',
        },
        {
          title: 'پروفائل اور دستاویزات شامل کریں',
          detail: 'اپنا سی وی، تعلیمی یا رجسٹریشن ثبوت اور متعلقہ تفصیلات جمع کروائیں۔',
        },
        {
          title: 'اسیسمنٹ یا انٹرویو',
          detail: 'طلبہ پانچ مراحل کا ٹیسٹ اور ایک منٹ کی ویڈیو مکمل کرتے ہیں۔',
        },
        {
          title: 'جائزہ اور فیصلہ',
          detail: 'نامزد ریویور ہر دعوے کو الگ الگ جانچ کر فیصلہ کرتا ہے۔',
        },
      ],
      reviewTitle: 'یہاں “جائزہ” کا کیا مطلب ہے؟',
      reviewPoints: [
        {
          title: 'الگ الگ جانچ',
          detail: 'شناخت، تعلیم، رجسٹریشن اور تجربہ سب کا اپنا الگ اسٹیٹس ہوتا ہے۔',
        },
        {
          title: 'انسانی ذمہ داری',
          detail: 'ہر اہم فیصلہ ایک ذمہ دار فرد کرتا ہے؛ خودکار سسٹم کسی کو مسترد نہیں کرتا۔',
        },
        {
          title: 'واضح حدود',
          detail: 'یہ صرف اندرونی جائزہ ہے۔ یہ PMDC، PNMC یا AHPC لائسنس کا متبادل نہیں۔',
        },
      ],
      ecosystemTitle: 'منصوبہ بند ہیلتھ کیئر سروسز',
      ecosystemIntro:
        'مریضوں کے لیے گھر پر ہیلتھ سروسز ابھی منصوبہ بندی کے مرحلے میں ہیں اور بکنگ کے لیے دستیاب نہیں۔',
      ecosystemStatus: 'منصوبہ بند · ابھی لائیو نہیں',
      ecosystemItems: [
        { name: 'ڈاکٹرز', detail: 'مستند طبی اور ڈینٹل مشاورت۔' },
        { name: 'نرسز', detail: 'ڈگری، ڈپلومہ اور اسپیشلٹی نرسنگ کے راستے۔' },
        { name: 'لیب ٹیسٹ', detail: 'منظور شدہ لیبارٹری اور گھر سے سیمپل کلیکشن۔' },
        { name: 'فارمیسی', detail: 'نسخے کے جائزے کے ساتھ لائسنس یافتہ ادویات۔' },
      ],
      pathwaysPreviewTitle: 'کون شامل ہو سکتا ہے؟',
      pathwaysPreviewLink: 'تمام کیٹیگری کی شرائط دیکھیں',
      teamTeaserTitle: 'قیادت اور شفافیت',
      teamTeaserBody:
        'صرف منظور شدہ نام، عہدے اور رضامندی والی تفصیلات شائع کی جاتی ہیں۔ کوئی فرضی اعدادوشمار یا پارٹنر نہیں۔',
      teamTeaserLink: 'ٹیم کا صفحہ دیکھیں',
      faqTeaserTitle: 'درخواست سے پہلے کوئی سوال ہے؟',
      faqTeaserLink: 'سوالات دیکھیں اور رابطہ کریں',
    },
    about: {
      kicker: 'تعارف اور وژن',
      title: 'آج کیا تیار ہے اور آگے کیا منصوبہ ہے',
      intro:
        'ہومیگو کیئر اعتماد، رازداری اور تصدیق شدہ ثبوت کی بنیاد پر ایک ذمہ دار ہیلتھ کیئر کمیونٹی بنا رہا ہے۔',
      problemTitle: 'ہمارا ہدف',
      problemBody:
        'طلبہ اور ہیلتھ پروفیشنلز کو اپنی اسناد پیش کرنے، سیکھنے اور تعاون کرنے کے لیے ایک منظم پلیٹ فارم کی ضرورت ہے، اور خاندانوں کو سچی اور واضح معلومات کا حق ہے۔',
      missionTitle: 'ہمارا مشن',
      missionBody:
        'اسلام آباد اور راولپنڈی سے ایک مربوط، خاندان دوست ہیلتھ کیئر نیٹ ورک کی بنیاد رکھنا — جہاں مستقبل کی سروسز سے پہلے تصدیق اور اصول مضبوط ہوں۔',
      nowTitle: 'اس مرحلے میں دستیاب',
      nowLabel: 'موجودہ',
      nowItems: [
        'انگریزی اور اردو (RTL) میں موبائل اور ڈیسک ٹاپ ویب سائٹ',
        'رابطہ اور خاندانوں کی دلچسپی کا فارم (Supabase بیک اینڈ کے لیے تیار)',
        'کیٹیگری کی شرائط، دستاویزات اور پالیسیوں کی مکمل وضاحت',
        'عام پیغامات سے الگ خفیہ شکایت/رپورٹنگ کا راستہ',
      ],
      laterTitle: 'آئندہ مراحل',
      laterLabel: 'منصوبہ بند',
      laterItems: [
        'اکاؤنٹس، نجی دستاویزات کا والٹ اور ایڈمن ریویو (مرحلہ 2 اور 3)',
        'پانچ مراحل کا ٹیسٹ، انٹرویو اور QR ممبرشپ کارڈ (مرحلہ 4)',
        'ریسرچ ہب، مینٹرشپ، ریسورس لائبریری اور ڈائریکٹری (مرحلہ 5+)',
        'قانونی لائسنسنگ کے بعد مریضوں کی بکنگ کے لیے الگ موبائل ایپ',
      ],
      principlesTitle: 'ہمارے بنیادی اصول',
      principles: [
        'ایک ہی محفوظ اکاؤنٹ جو ویب اور مستقبل کی ایپس میں چلے',
        'کسی بھی عوامی فارم پر مریض کی شناختی معلومات لینا منع ہے',
        'سستے اینڈرائڈ فونز اور کم انٹرنیٹ پر تیز چلنے والا ڈیزائن',
        'ڈائریکٹری، کہانیوں اور اینالیٹکس کے لیے الگ رضامندی لازمی',
      ],
    },
    join: {
      kicker: 'شمولیت کے راستے',
      title: 'اپنی کیٹیگری چنیں اور پہلے شرائط پڑھیں',
      intro:
        'ہر امیدوار کا ایک ہی مرکزی اکاؤنٹ ہوگا، جس کے ساتھ اس کے شعبے کے مطابق فارم اور دستاویزات ہوں گی۔',
      internalNotice:
        'ہمارا جائزہ صرف ہومیگو کیئر کا اندرونی عمل ہے۔ یہ سرکاری لائسنس، ڈگری یا ملازمت کی ضمانت نہیں ہے۔',
      requirementsHeading: 'دستاویزات اور تیاری',
      assessmentHeading: 'ٹیسٹ اور جائزے کا طریقہ',
      startInterestCta: 'اس کیٹیگری کے لیے دلچسپی درج کروائیں',
      pathways: [
        {
          id: 'student',
          title: 'طلبہ',
          subtitle: 'نرسنگ اور منظور شدہ الائیڈ ہیلتھ پروگرام',
          audience: 'پہلے سمسٹر سے آگے تمام طلبہ (پہلے سمسٹر کے لیے داخلہ ثبوت کی رعایت)۔',
          requirements: [
            'لازمی سی وی / ریزیومے (PDF، DOC یا DOCX)',
            'آخری سمسٹر کا ٹرانسکرپٹ (پہلے سمسٹر کے لیے انرولمنٹ پروف)',
            'تین نمایاں تعلیمی کامیابیاں اور کلینیکل تجربے کا ریکارڈ (مریض کی معلومات کے بغیر)',
            'ایک منٹ کی تعارفی یا پیشنٹ ایجوکیشن ویڈیو (اردو، انگلش یا دونوں)',
          ],
          assessmentNote: 'پانچ مراحل کا اندرونی ٹیسٹ (ہر مرحلے میں 10 میں سے 7 نمبر لازمی) اور ویڈیو کا انسانی جائزہ۔',
          statusLabel: 'اکاؤنٹ پورٹل مرحلہ 2 میں کھلے گا',
        },
        {
          id: 'nursing',
          title: 'نرسز',
          subtitle: 'BSN، Post-RN، ڈپلومہ، LHV، CMW، CNA اور اسپیشلٹی',
          audience: 'تمام نرسنگ پروفیشنلز، ڈگری اور ڈپلومہ کی الگ الگ شناخت کے ساتھ۔',
          requirements: [
            'لازمی سی وی / ریزیومے',
            'ڈگری یا ڈپلومہ سرٹیفکیٹ',
            'PNMC رجسٹریشن کا ثبوت (آفیشل رجسٹر سے تصدیق)',
            'اسپیشلٹی دعوے کے لیے متعلقہ سرٹیفکیٹ',
          ],
          assessmentNote: 'ہر شعبے کی الگ تصدیق اور منظور شدہ ٹریک کے مطابق جائزہ/انٹرویو۔',
          statusLabel: 'اکاؤنٹ پورٹل مرحلہ 2 میں کھلے گا',
        },
        {
          id: 'doctor',
          title: 'ڈاکٹرز اور ڈینٹسٹ',
          subtitle: 'MBBS، ہاؤس آفیسر، GP، MO، اسپیشلسٹ، سرجن اور BDS',
          audience: 'طبی اور ڈینٹل ماہرین جن کا جائزہ آفیشل PMDC رجسٹر سے کیا جائے گا۔',
          requirements: [
            'لازمی سی وی / ریزیومے',
            'MBBS / BDS اور پوسٹ گریجویٹ اسناد',
            'PMDC نمبر اور فعال اسٹیٹس (pmdc.pk پر چیک)',
            'تجربے کے سرٹیفکیٹس (اگر دعویٰ ہو)',
          ],
          assessmentNote: 'صرف اسناد اور رجسٹریشن کا جائزہ۔ ڈاکٹروں کے لیے ڈیفالٹ MCQ ٹیسٹ نہیں ہے۔',
          statusLabel: 'اکاؤنٹ پورٹل مرحلہ 2 میں کھلے گا',
        },
        {
          id: 'allied',
          title: 'الائیڈ ہیلتھ',
          subtitle: 'DPT، Pharm-D، MLT، امیجنگ، OT، آپٹومیٹری، EMT وغیرہ',
          audience: 'الائیڈ ہیلتھ گریجویٹس اور ٹیکنیشنز، واضح پیشہ ورانہ حدود کے ساتھ۔',
          requirements: [
            'لازمی سی وی / ریزیومے',
            'متعلقہ ڈگری، ڈپلومہ یا سرٹیفکیٹ',
            'AHPC یا متعلقہ ریگولیٹر کا ثبوت (جہاں لاگو ہو)',
            'دائرہ کار کے مطابق مہارت اور تجربہ',
          ],
          assessmentNote: 'پیشہ ورانہ اسناد کا جائزہ؛ فارمیسی ٹیکنیشن کیٹیگری B کو فارماسسٹ سے الگ رکھا جائے گا۔',
          statusLabel: 'اکاؤنٹ پورٹل مرحلہ 2 میں کھلے گا',
        },
        {
          id: 'core_team',
          title: 'کور ٹیم',
          subtitle: 'ریسرچ، آپریشنز، ٹیکنالوجی، کمیونیکیشن، فنانس اور پارٹنرشپ',
          audience: 'غیر طبی معاونین جو محفوظ ہیلتھ پلیٹ فارم بنانے میں مدد دیتے ہیں۔',
          requirements: [
            'لازمی سی وی / ریزیومے',
            'کردار کے مطابق مہارت اور تجربہ',
            'پورٹ فولیو لنک (https://) اگر دستیاب ہو',
            'دستیابی اور شمولیت کی وجہ',
          ],
          assessmentNote: 'ضرورت کے مطابق انٹرویو؛ غیر طبی اراکین کو کلینیکل رسائی نہیں ملتی۔',
          statusLabel: 'اکاؤنٹ پورٹل مرحلہ 2 میں کھلے گا',
        },
      ],
    },
    team: {
      kicker: 'ٹیم اور گورننس',
      title: 'واضح کردار اور حقیقی ذمہ داری',
      intro:
        'ہم صرف منظور شدہ نام، عہدے اور رضامندی والی تفصیلات شائع کرتے ہیں۔ کوئی فرضی ٹیم یا عہدہ نہیں۔',
      founderRole: 'بانی اور ایگزیکٹو ڈائریکٹر',
      founderName: 'Muhammad Aun Abbas',
      founderNote:
        'اسلام آباد اور راولپنڈی میں ہومیگو کیئر کی بنیاد کی قیادت۔ مکمل تعارف اور تصویر حتمی منظوری کے بعد شائع کی جائیں گی۔',
      governanceTitle: 'منصوبہ بند انتظامی و جائزہ کردار',
      governanceItems: [
        {
          title: 'اسناد کے تصدیق کنندگان (Verifiers)',
          detail: 'صرف تفویض کردہ دستاویزات دیکھ سکتے ہیں؛ حتمی ممبرشپ منظور نہیں کر سکتے۔',
        },
        {
          title: 'اسیسمنٹ ریویورز',
          detail: 'سوالات کا دوہرا جائزہ (لکھنے والا اور ریویور الگ) اور مرحلہ 5 کی مارکنگ کرتے ہیں۔',
        },
        {
          title: 'سیف گارڈنگ اور کمپلائنس',
          detail: 'خفیہ شکایات، حفاظتی معاملات اور ڈیٹا خلاف ورزی کی رپورٹس سنبھالتے ہیں۔',
        },
        {
          title: 'فنانس اور آڈٹ کی علیحدگی',
          detail: 'مستقبل میں ادائیگی کی تصدیق، ریفنڈ اور آڈٹ کی ذمہ داریاں الگ رہیں گی۔',
        },
      ],
      publishingNotice:
        'مزید ٹیم پروفائلز صرف تحریری رضامندی اور تصدیق کے بعد یہاں شامل کی جائیں گی۔',
      contactCta: 'ٹیم سے رابطہ کریں',
    },
    families: {
      kicker: 'خاندانوں کے لیے',
      title: 'گھر پر ہیلتھ سروسز منصوبہ بند ہیں — ابھی دستیاب نہیں',
      subtitle:
        'اگر آپ اسلام آباد اور راولپنڈی میں آئندہ لائسنس یافتہ ہوم ہیلتھ سروسز کی اپڈیٹ چاہتے ہیں تو اپنی تفصیل چھوڑ دیں۔',
      disclaimer:
        'یہ صرف معلومات کے لیے دلچسپی کی فہرست ہے۔ یہ بکنگ، طبی مشورہ یا ایمرجنسی سروس نہیں ہے۔ ایمرجنسی میں فوری قریبی ہسپتال جائیں۔',
      formTitle: 'اپڈیٹس لسٹ میں شامل ہوں',
      nameLabel: 'پورا نام',
      contactLabel: 'ای میل یا پاکستانی موبائل نمبر',
      consentLabel: 'جب منصوبہ بند سروسز تیار ہوں تو مجھ سے رابطہ کر سکتے ہیں۔',
      submitLabel: 'فہرست میں شامل ہوں',
      plannedListTitle: 'مستقبل میں منصوبہ بند سہولیات',
      plannedItems: [
        'تصدیق شدہ ہوم نرسنگ (لائسنسنگ سے مشروط)',
        'ڈاکٹر سے مشاورت اور فالو اپ',
        'منظور شدہ لیبارٹری ٹیسٹ اور سیمپل کلیکشن',
        'نسخے کی تصدیق کے ساتھ فارمیسی سپورٹ',
      ],
    },
    contact: {
      kicker: 'سوالات اور رابطہ',
      title: 'عام سوالات، پیغامات اور خفیہ رپورٹنگ',
      intro:
        'پہلے عام سوالات تلاش کریں یا ہمیں پیغام بھیجیں۔ ہر جمع شدہ پیغام کو ایک منفرد حوالہ نمبر ملتا ہے۔',
      faqTitle: 'اکثر پوچھے گئے سوالات',
      faqSearchPlaceholder: 'سوال تلاش کریں (مثلاً: لائسنس، ویڈیو، پرائیویسی)',
      faqEmpty: 'کوئی ملتا جلتا سوال نہیں ملا۔ دوسرا لفظ آزمائیں یا رابطہ فارم استعمال کریں۔',
      faqClear: 'تلاش صاف کریں',
      formTitle: 'پیغام بھیجیں',
      confidentialNotice:
        'سیفٹی، بدسلوکی یا ڈیٹا کی خلاف ورزی کے معاملے میں “خفیہ رپورٹ” منتخب کریں تاکہ یہ الگ محفوظ راستے پر جائے۔',
      confidentialBtn: 'خفیہ رپورٹ منتخب کریں',
      nameLabel: 'پورا نام',
      nameHint: 'دستاویزات والا پورا نام لکھیں۔',
      contactLabel: 'ای میل یا موبائل نمبر',
      contactHint: 'مثال: name@example.org یا 03001234567',
      kindLabel: 'پیغام کی قسم',
      messageLabel: 'پیغام',
      messageHint: 'مختصر دلچسپی کے لیے اختیاری، ورنہ 10 تا 2000 حروف۔ مریض کا ڈیٹا یا شناختی کارڈ نمبر نہ لکھیں۔',
      consentLabel: 'مجھے منظور ہے کہ جواب دینے کے لیے یہ معلومات استعمال کی جائیں۔',
      submitLabel: 'پیغام بھیجیں',
      submittingLabel: 'بھیجا جا رہا ہے…',
      receivedTitle: 'پیغام موصول ہو گیا',
      receivedBody: 'رابطے کا شکریہ۔ فالو اپ کے لیے یہ حوالہ نمبر محفوظ رکھیں۔',
      receivedRefLabel: 'حوالہ نمبر',
      receivedBack: 'ہوم پر واپس جائیں',
      sendAnother: 'دوسرا پیغام بھیجیں',
      setupBannerTitle: 'ڈیٹا بیس کنکشن ابھی سیٹ نہیں ہوا',
      setupBannerBody:
        'یہ ویب سائٹ حقیقی Supabase ڈیٹا بیس سے جڑنے کے لیے بنی ہے۔ لائیو سیونگ کے لیے VITE_SUPABASE_URL اور VITE_SUPABASE_ANON_KEY شامل کریں (تفصیل: docs/CONNECTIONS_GUIDE.md)۔ آپ کی لکھی ہوئی معلومات محفوظ ہیں ۔',
      offlineBanner: 'انٹرنیٹ منقطع ہے۔ آپ کی معلومات اسکرین پر محفوظ ہیں، دوبارہ کوشش کریں۔',
      errorBanner: 'پیغام محفوظ نہیں ہو سکا۔ انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔',
      kindLabels: {
        interest: 'شمولیت میں عمومی دلچسپی',
        student: 'طالب علم کیٹیگری',
        nursing: 'نرسنگ پروفیشنل',
        doctor: 'ڈاکٹر یا ڈینٹسٹ',
        allied: 'الائیڈ ہیلتھ',
        core_team: 'کور ٹیم / رضاکار',
        institution: 'ادارہ جاتی پارٹنرشپ',
        family_interest: 'خاندانی سروسز اپڈیٹ (منصوبہ بند)',
        general: 'عام سوال',
        support: 'ٹیکنیکل مدد',
        confidential: 'خفیہ رپورٹ (سیفٹی / خلاف ورزی)',
      },
      errors: {
        name_invalid: 'درست پورا نام لکھیں (کم از کم 2 حروف)۔',
        contact_invalid: 'درست ای میل یا 03 سے شروع ہونے والا 11 ہندسوں کا موبائل نمبر لکھیں۔',
        kind_invalid: 'پیغام کی درست قسم منتخب کریں۔',
        message_too_short: 'کم از کم 10 حروف لکھیں یا پیغام خالی چھوڑ دیں۔',
        message_too_long: 'پیغام 2000 حروف سے کم رکھیں۔',
        consent_required: 'جواب کے لیے براہِ کرم رضامندی پر ٹک کریں۔',
        email_invalid: 'درست ای میل ایڈریس لکھیں۔',
      },
      faqs: [
        {
          id: 'faq-licence',
          category: 'تصدیق',
          question: 'کیا ہومیگو کیئر کا جائزہ سرکاری لائسنس ہے؟',
          answer: 'نہیں۔ یہ صرف ثبوتوں پر مبنی اندرونی جائزہ ہے۔ قانونی رجسٹریشن ہمیشہ PMDC، PNMC یا AHPC سے چیک کی جاتی ہے۔',
        },
        {
          id: 'faq-booking',
          category: 'سروسز',
          question: 'کیا میں آج نرس یا ڈاکٹر بک کر سکتا ہوں؟',
          answer: 'ابھی نہیں۔ یہ ویب سائٹ فی الحال پروفیشنل نیٹ ورک کی تعمیر کے لیے ہے۔ مریضوں کی بکنگ قانونی لائسنسنگ کے بعد الگ ایپ میں ہوگی۔',
        },
        {
          id: 'faq-video',
          category: 'طلبہ',
          question: 'ایک منٹ کی ویڈیو کس کے لیے لازمی ہے؟',
          answer: 'صرف طلبہ کے لیے۔ ڈاکٹر، نرس، الائیڈ ہیلتھ اور کور ٹیم سے طلبہ کی ویڈیو نہیں مانگی جاتی۔',
        },
        {
          id: 'faq-doctor-mcq',
          category: 'ماہرین',
          question: 'کیا ڈاکٹروں کو بھی MCQ ٹیسٹ دینا ہوگا؟',
          answer: 'نہیں۔ ڈاکٹروں کی تصدیق PMDC رجسٹریشن اور اسناد کی بنیاد پر ہوتی ہے، ڈیفالٹ MCQ ٹیسٹ نہیں۔',
        },
        {
          id: 'faq-privacy',
          category: 'پرائیویسی',
          question: 'کیا رابطہ فارم میں شناختی کارڈ یا مریض کی تفصیل لکھ سکتے ہیں؟',
          answer: 'ہرگز نہیں۔ عوامی فارم میں مریضوں کی معلومات یا CNIC نہ بھیجیں۔ دستاویزات صرف مرحلہ 3 کے نجی والٹ میں لی جائیں گی۔',
        },
        {
          id: 'faq-urdu',
          category: 'رسائی',
          question: 'کیا ویب سائٹ اردو میں دستیاب ہے؟',
          answer: 'جی ہاں۔ اوپر یا فوٹر میں بٹن سے انگریزی اور اردو (RTL) کے درمیان سوئچ کر سکتے ہیں۔ اردو متن کا حتمی ریویو باقی ہے۔',
        },
      ],
    },
    policies: {
      kicker: 'پالیسیاں اور قانون',
      title: 'پرائیویسی، ضابطہ اخلاق اور رسائی کے اصول',
      intro:
        'یہ دستاویزات واضح کرتی ہیں کہ ہومیگو کیئر آپ کے ڈیٹا اور حفاظت کو کیسے سنبھالتا ہے۔',
      draftNotice:
        'یہ مسودہ پالیسی ہے — حقیقی شناختی دستاویزات لینے سے پہلے پاکستانی قانونی ماہر سے ریویو لازمی ہے۔',
      backToAll: 'تمام پالیسیاں',
      items: [
        {
          slug: 'privacy',
          title: 'پرائیویسی پالیسی',
          summary: 'ہم کون سا ڈیٹا لیتے ہیں اور اسے کیسے محفوظ رکھتے ہیں۔',
          sections: [
            {
              heading: 'اس مرحلے کا ڈیٹا',
              body: 'صرف آپ کا نام، ای میل یا موبائل، پیغام کی قسم، اختیاری پیغام، زبان اور رضامندی کا وقت۔',
            },
            {
              heading: 'حفاظت کا طریقہ',
              body: 'کوئی بھی عوامی صارف کسی دوسرے کے پیغامات نہیں پڑھ سکتا۔ ڈیٹا بیس پر صرف insert-only سیکیورٹی رولز (RLS) لاگو ہیں۔',
            },
            {
              heading: 'آپ کے حقوق',
              body: 'آپ اپنا ڈیٹا درست کروانے، لینے یا حذف کروانے کی درخواست کر سکتے ہیں۔',
            },
          ],
        },
        {
          slug: 'terms',
          title: 'استعمال کی شرائط',
          summary: 'اس پری لانچ ویب سائٹ کے استعمال کے اصول۔',
          sections: [
            {
              heading: 'ایمرجنسی سروس نہیں',
              body: 'یہ ویب سائٹ تشخیص، نسخے یا ایمرجنسی سروس نہیں دیتی۔ ایمرجنسی میں فوری قریبی ہسپتال جائیں۔',
            },
            {
              heading: 'ممبرشپ یا ملازمت کی ضمانت نہیں',
              body: 'فارم جمع کروانا خودکار ممبرشپ، پارٹنرشپ یا ملازمت کی پیشکش نہیں ہے۔',
            },
          ],
        },
        {
          slug: 'conduct',
          title: 'ضابطہ اخلاق',
          summary: 'احترام، مریض کی رازداری اور دیانتداری کے اصول۔',
          sections: [
            {
              heading: 'مریض کی رازداری',
              body: 'کسی بھی فارم یا پوسٹ میں مریض کا نام، تصویر یا ریکارڈ شامل کرنا سختی سے منع ہے۔',
            },
            {
              heading: 'احترام اور حفاظت',
              body: 'بدسلوکی، غلط معلومات یا دھوکہ دہی برداشت نہیں کی جاتی۔ شکایت کے لیے خفیہ رپورٹ کا انتخاب کریں۔',
            },
          ],
        },
        {
          slug: 'cookies',
          title: 'کوکیز اور اینالیٹکس',
          summary: 'ضروری سیٹنگز آن؛ اینالیٹکس آپ کی اجازت کے بغیر بند رہتا ہے۔',
          sections: [
            {
              heading: 'کم سے کم اسٹوریج',
              body: 'ہم صرف زبان، تھیم اور کوکی رضامندی براؤزر میں محفوظ کرتے ہیں۔ اشتہاری ٹریکرز استعمال نہیں ہوتے۔',
            },
          ],
        },
        {
          slug: 'accessibility',
          title: 'رسائی (Accessibility)',
          summary: 'اینڈرائڈ فون، کم انٹرنیٹ، کی بورڈ اور اسکرین ریڈر کے لیے موزوں۔',
          sections: [
            {
              heading: 'ڈیزائن معیار',
              body: 'واضح کنٹراسٹ، موبائل پر کم از کم 48px بٹن، نمایاں فوکس رنگ، اور انگریزی/اردو RTL لے آؤٹ۔',
            },
          ],
        },
      ],
      cookieControlTitle: 'اپنی ترجیح چنیں',
      cookieEssentialLabel: 'ضروری ویب سائٹ اسٹوریج (زبان، تھیم، رضامندی) — ہمیشہ آن',
      cookieAnalyticsLabel: 'بغیر ذاتی ڈیٹا کے اینالیٹکس کی اجازت دیں',
      cookieAnalyticsHelp: 'ڈیفالٹ بند رہتا ہے۔ نام، نمبر یا پیغام کبھی نہیں بھیجا جاتا۔',
      cookieSavedNote: 'ترجیح محفوظ ہو گئی ہے۔',
    },
    footer: {
      tagline: 'کیونکہ دیکھ بھال گھر سے شروع ہوتی ہے',
      emergency:
        'ہومیگو کیئر ایمرجنسی سروس نہیں دیتا۔ ایمرجنسی کی صورت میں مقامی ایمرجنسی سروس یا قریبی ہسپتال سے رجوع کریں۔',
      cookieNotice: 'ہم صرف ضروری اسٹوریج استعمال کرتے ہیں۔ اینالیٹکس آپ کی اجازت کے بغیر بند ہے۔',
      rights: '© 2026 HOMIGO CARE۔ جملہ حقوق محفوظ ہیں۔',
      exploreHeading: 'صفحات',
      policiesHeading: 'پالیسیاں',
      settingsHeading: 'ترجیحات',
      newsletterHeading: 'اپڈیٹس (اختیاری)',
      newsletterPlaceholder: 'your@email.com',
      newsletterConsent: 'مجھے لانچ اپڈیٹس بھیجیں',
      newsletterButton: 'سبسکرائب',
      newsletterDone: 'شامل ہو گیا، شکریہ۔',
      newsletterSetup: 'لائیو سبسکرپشن کے لیے Supabase کنیکٹ کریں۔',
    },
    notFound: {
      title: 'صفحہ نہیں ملا',
      body: 'آپ کا مطلوبہ صفحہ موجود نہیں یا منتقل کر دیا گیا ہے۔',
      backHome: 'ہوم پر واپس جائیں',
    },
  },
};
