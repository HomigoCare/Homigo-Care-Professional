import type { Locale } from './siteContent';

export interface PortalCopy {
  navPortal: string;
  navSignIn: string;
  navAdmin: string;
  auth: {
    kicker: string;
    signInTitle: string;
    signUpTitle: string;
    verifyTitle: string;
    recoverTitle: string;
    subtitle: string;
    tabs: { signin: string; signup: string; verify: string; recover: string };
    fullName: string;
    email: string;
    password: string;
    otpCode: string;
    pathway: string;
    consentLabel: string;
    signInBtn: string;
    signUpBtn: string;
    verifyBtn: string;
    recoverBtn: string;
    strengthLabels: [string, string, string, string, string];
    previewDraftHint: string;
    goToPortalDraft: string;
    connectorNoticeTitle: string;
    connectorNoticeBody: string;
  };
  shell: {
    memberTitle: string;
    adminTitle: string;
    signOut: string;
    guestBadge: string;
    backToSite: string;
    tabs: {
      overview: string;
      profile: string;
      documents: string;
      status: string;
      notifications: string;
      privacy: string;
      settings: string;
    };
    adminTabs: {
      queue: string;
      roles: string;
      audit: string;
      flags: string;
    };
  };
  common: {
    savedLocal: string;
    savedServer: string;
    saving: string;
    offlineDraft: string;
    connectorPending: string;
    requiredField: string;
  };
}

export const PORTAL_COPY: Record<Locale, PortalCopy> = {
  en: {
    navPortal: 'Portal',
    navSignIn: 'Sign in',
    navAdmin: 'Admin',
    auth: {
      kicker: 'Phase 2 · Secure Member Access',
      signInTitle: 'Sign in to HOMIGO CARE',
      signUpTitle: 'Create your applicant account',
      verifyTitle: 'Verify your 6-digit code',
      recoverTitle: 'Reset your password',
      subtitle:
        'Manage your pathway profile, autosaved drafts, private document vault, and separate qualification verification status.',
      tabs: {
        signin: 'Sign in',
        signup: 'Create account',
        verify: 'Verify OTP',
        recover: 'Recover',
      },
      fullName: 'Full legal name',
      email: 'Email address',
      password: 'Password',
      otpCode: '6-digit verification code',
      pathway: 'Applicant pathway',
      consentLabel: 'I accept the Privacy Policy, Terms of Use, and understand internal review is not a government licence.',
      signInBtn: 'Sign in',
      signUpBtn: 'Create account',
      verifyBtn: 'Verify code',
      recoverBtn: 'Send recovery email',
      strengthLabels: ['Very weak', 'Weak', 'Fair', 'Strong', 'Excellent'],
      previewDraftHint: 'You can draft and validate your profile right now. Server sync activates once you sign in and Phase 2 SQL migrations are active.',
      goToPortalDraft: 'Open member portal workspace',
      connectorNoticeTitle: 'Supabase setup note',
      connectorNoticeBody: 'Live authentication connects directly to Supabase Auth. If migrations 004 and 005 are not yet executed, profile drafting works locally with clear "Not synced yet" indicators.',
    },
    shell: {
      memberTitle: 'Member Portal',
      adminTitle: 'Review Console',
      signOut: 'Sign out',
      guestBadge: 'Local draft mode',
      backToSite: 'Public website',
      tabs: {
        overview: 'Dashboard',
        profile: 'Profile & Steps',
        documents: 'Document Vault',
        status: 'Review Status',
        notifications: 'Notifications',
        privacy: 'Privacy & Data',
        settings: 'Settings',
      },
      adminTabs: {
        queue: 'Review Queue',
        roles: 'Roles',
        audit: 'Audit Log',
        flags: 'Feature Flags',
      },
    },
    common: {
      savedLocal: 'Saved locally — not synced to server yet',
      savedServer: 'Saved to Supabase',
      saving: 'Saving…',
      offlineDraft: 'Offline — draft preserved locally',
      connectorPending: 'Connector pending — see CONNECTOR_GUIDE_PHASE_2_3.md',
      requiredField: 'Required',
    },
  },
  ur: {
    navPortal: 'پورٹل',
    navSignIn: 'سائن ان',
    navAdmin: 'ایڈمن',
    auth: {
      kicker: 'فیز 2 · محفوظ ممبر رسائی',
      signInTitle: 'HOMIGO CARE میں سائن ان کریں',
      signUpTitle: 'اپنا درخواست دہندہ اکاؤنٹ بنائیں',
      verifyTitle: '6 ہندسوں کا کوڈ تصدیق کریں',
      recoverTitle: 'پاس ورڈ ری سیٹ کریں',
      subtitle:
        'اپنی کیٹیگری پروفائل، آٹو سیو ڈرافٹ، پرائیویٹ دستاویزات اور الگ الگ تصدیقی اسٹیٹس کو محفوظ طریقے سے سنبھالیں۔',
      tabs: {
        signin: 'سائن ان',
        signup: 'اکاؤنٹ بنائیں',
        verify: 'OTP تصدیق',
        recover: 'بحالی',
      },
      fullName: 'مکمل سرکاری نام',
      email: 'ای میل پتہ',
      password: 'پاس ورڈ',
      otpCode: '6 ہندسوں کا تصدیقی کوڈ',
      pathway: 'شمولیت کی کیٹیگری',
      consentLabel: 'میں رازداری پالیسی اور شرائط سے متفق ہوں اور سمجھتا/سمجھتی ہوں کہ اندرونی جائزہ سرکاری لائسنس نہیں ہے۔',
      signInBtn: 'سائن ان کریں',
      signUpBtn: 'اکاؤنٹ بنائیں',
      verifyBtn: 'کوڈ تصدیق کریں',
      recoverBtn: 'بحالی ای میل بھیجیں',
      strengthLabels: ['انتہائی کمزور', 'کمزور', 'درمیانہ', 'مضبوط', 'بہترین'],
      previewDraftHint: 'آپ ابھی اپنی پروفائل کا ڈرافٹ اور ویلیڈیشن مکمل کر سکتے ہیں۔ سائن ان اور فیز 2 SQL مائیگریشن فعال ہوتے ہی ڈیٹا سرور سے سنک ہو جائے گا۔',
      goToPortalDraft: 'ممبر پورٹل کھولیں',
      connectorNoticeTitle: 'Supabase سیٹ اپ نوٹ',
      connectorNoticeBody: 'لائیو لاگ ان براہ راست Supabase Auth سے جڑا ہے۔ اگر 004 اور 005 SQL فائلیں ابھی نہیں چلیں تو ڈرافٹ آپ کے براؤزر میں واضح اسٹیٹس کے ساتھ محفوظ رہے گا۔',
    },
    shell: {
      memberTitle: 'ممبر پورٹل',
      adminTitle: 'ریویو کنسول',
      signOut: 'سائن آؤٹ',
      guestBadge: 'لوکل ڈرافٹ موڈ',
      backToSite: 'عوامی ویب سائٹ',
      tabs: {
        overview: 'ڈیش بورڈ',
        profile: 'پروفائل اور مراحل',
        documents: 'دستاویزات والٹ',
        status: 'جائزے کا اسٹیٹس',
        notifications: 'اطلاعات',
        privacy: 'رازداری اور ڈیٹا',
        settings: 'ترتیبات',
      },
      adminTabs: {
        queue: 'ریویو قطار',
        roles: 'کردار (Roles)',
        audit: 'آڈٹ لاگ',
        flags: 'فیچر فلیگز',
      },
    },
    common: {
      savedLocal: 'مقامی طور پر محفوظ — ابھی سرور سے سنک نہیں ہوا',
      savedServer: 'Supabase میں محفوظ ہو گیا',
      saving: 'محفوظ ہو رہا ہے…',
      offlineDraft: 'آف لائن — ڈرافٹ مقامی طور پر محفوظ ہے',
      connectorPending: 'کنیکٹر باقی ہے — CONNECTOR_GUIDE_PHASE_2_3.md دیکھیں',
      requiredField: 'لازمی',
    },
  },
};
