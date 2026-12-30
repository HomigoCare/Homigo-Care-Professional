// Pure decoupled domain logic for Phase 2 (Accounts, Profiles, Autosave)
// and Phase 3 (Document Vault, Separate Verification, Roles & Audit).
// Zero browser/DOM dependencies so every rule is unit-testable via node:test.

export type PathwayType = 'student' | 'nursing' | 'doctor' | 'allied' | 'core_team';
export type UserRole = 'applicant' | 'reviewer' | 'admin' | 'super_admin' | 'auditor';
export type ApplicationStatus =
  | 'draft'
  | 'submitted'
  | 'under_review'
  | 'info_requested'
  | 'approved'
  | 'rejected'
  | 'withdrawn';
export type ClaimType = 'identity' | 'education' | 'registration' | 'experience';
export type ClaimStatus = 'pending' | 'verified' | 'rejected' | 'needs_info' | 'not_applicable';
export type DocumentCategory =
  | 'identity_cnic'
  | 'academic_transcript'
  | 'degree_certificate'
  | 'registration_licence'
  | 'experience_letter'
  | 'student_id'
  | 'cv_resume'
  | 'student_video'
  | 'other';

export interface AcademicAchievement {
  title: string;
  institution: string;
  year: string;
}

export interface ProfileDraft {
  pathway: PathwayType;
  fullName: string;
  phone: string;
  dateOfBirth: string;
  province: string;
  city: string;
  zone: string;
  bio: string;
  // Education & pathway specifics
  institution: string;
  programme: string;
  semesterOrYear: string;
  registrationBody: string; // PMDC / PNMC / AHPC / N/A
  registrationNumber: string;
  currentRole: string;
  yearsExperience: string;
  clinicalExposure: string;
  achievements: AcademicAchievement[]; // max 3
}

export const EMPTY_PROFILE_DRAFT: ProfileDraft = {
  pathway: 'student',
  fullName: '',
  phone: '',
  dateOfBirth: '',
  province: 'Islamabad Capital Territory',
  city: 'Islamabad',
  zone: '',
  bio: '',
  institution: '',
  programme: '',
  semesterOrYear: '',
  registrationBody: '',
  registrationNumber: '',
  currentRole: '',
  yearsExperience: '',
  clinicalExposure: '',
  achievements: [],
};

export const PAKISTAN_ZONES: Record<string, string[]> = {
  'Islamabad Capital Territory': [
    'F-Sectors (F-6 to F-11)',
    'G-Sectors (G-6 to G-14)',
    'I-Sectors (I-8 to I-10)',
    'E-Sectors / DHA Phase 2–5',
    'Bahria Town Islamabad',
    'Bani Gala / Chak Shahzad',
  ],
  Punjab: ['Rawalpindi Cantt / Saddar', 'Satellite Town / Bahria RWP', 'Chaklala / Westridge', 'Taxila / Wah', 'Lahore', 'Faisalabad', 'Multan'],
  'Khyber Pakhtunkhwa': ['Peshawar', 'Abbottabad', 'Mardan', 'Swat'],
  Sindh: ['Karachi', 'Hyderabad', 'Sukkur'],
  Balochistan: ['Quetta', 'Gwadar'],
  'AJK & GB': ['Muzaffarabad', 'Mirpur', 'Gilgit', 'Skardu'],
};

export const ALLOWED_DOC_MIMES = new Map<string, string[]>([
  ['pdf', ['application/pdf']],
  ['doc', ['application/msword']],
  ['docx', ['application/vnd.openxmlformats-officedocument.wordprocessingml.document']],
  ['jpg', ['image/jpeg']],
  ['jpeg', ['image/jpeg']],
  ['png', ['image/png']],
  ['mp4', ['video/mp4']],
  ['webm', ['video/webm']],
]);

export const MAX_DOC_BYTES = 10 * 1024 * 1024; // 10 MB for docs/images
export const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50 MB (free Supabase storage cap)

export function evaluatePasswordStrength(password: string): {
  score: 0 | 1 | 2 | 3 | 4;
  issues: string[];
} {
  const issues: string[] = [];
  if (password.length < 8) issues.push('min_8_chars');
  if (!/[A-Z]/.test(password)) issues.push('uppercase');
  if (!/[a-z]/.test(password)) issues.push('lowercase');
  if (!/[0-9]/.test(password)) issues.push('number');
  if (!/[^A-Za-z0-9]/.test(password)) issues.push('symbol');

  const met = 5 - issues.length;
  const score = Math.max(0, Math.min(4, met - 1)) as 0 | 1 | 2 | 3 | 4;
  return { score, issues };
}

export function isValidOtpCode(code: string): boolean {
  return /^\d{6}$/.test(code.trim());
}

/** Validates Pakistani CNIC pattern (13 digits, optional dashes) without storing raw values in logs. */
export function isValidCnicFormat(input: string): boolean {
  const digits = input.replace(/[-\s]/g, '');
  return /^\d{13}$/.test(digits);
}

/** Checks whether the applicant is 18+ years old as of referenceDate. */
export function checkAgeEligibility(dobIso: string, referenceDate: Date = new Date()): {
  valid: boolean;
  age: number | null;
  isAdult: boolean;
} {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dobIso)) {
    return { valid: false, age: null, isAdult: false };
  }
  const [y, m, d] = dobIso.split('-').map(Number);
  const dob = new Date(Date.UTC(y, m - 1, d));
  if (Number.isNaN(dob.getTime()) || dob.getUTCFullYear() !== y || dob.getUTCMonth() !== m - 1 || dob.getUTCDate() !== d) {
    return { valid: false, age: null, isAdult: false };
  }
  let age = referenceDate.getUTCFullYear() - y;
  const mDiff = referenceDate.getUTCMonth() - (m - 1);
  if (mDiff < 0 || (mDiff === 0 && referenceDate.getUTCDate() < d)) {
    age -= 1;
  }
  if (age < 13 || age > 100) {
    return { valid: false, age, isAdult: false };
  }
  return { valid: true, age, isAdult: age >= 18 };
}

/** Returns required registration council hint by pathway. */
export function getRegistrationBodyForPathway(pathway: PathwayType): string {
  switch (pathway) {
    case 'doctor':
      return 'PMDC';
    case 'nursing':
      return 'PNMC';
    case 'allied':
      return 'AHPC / PCP';
    case 'student':
      return 'University / College Roll No';
    case 'core_team':
      return 'N/A (Portfolio / References)';
  }
}

/** Calculates honest profile completion percentage (0–100) and lists missing required fields. */
export function calculateProfileCompletion(draft: ProfileDraft): {
  pct: number;
  missingFields: string[];
  readyToSubmit: boolean;
} {
  const checks: Array<{ key: string; ok: boolean }> = [
    { key: 'fullName', ok: draft.fullName.trim().length >= 2 },
    { key: 'phone', ok: draft.phone.replace(/\D/g, '').length >= 10 },
    { key: 'dateOfBirth', ok: checkAgeEligibility(draft.dateOfBirth).valid },
    { key: 'province', ok: draft.province.trim().length >= 2 },
    { key: 'city', ok: draft.city.trim().length >= 2 },
    { key: 'zone', ok: draft.zone.trim().length >= 2 },
    { key: 'institution', ok: draft.institution.trim().length >= 2 },
    { key: 'programme', ok: draft.programme.trim().length >= 2 },
    { key: 'bio', ok: draft.bio.trim().length >= 20 },
  ];

  if (draft.pathway === 'student') {
    checks.push({ key: 'semesterOrYear', ok: draft.semesterOrYear.trim().length >= 1 });
  } else if (draft.pathway === 'core_team') {
    checks.push({ key: 'currentRole', ok: draft.currentRole.trim().length >= 2 });
  } else {
    checks.push({ key: 'registrationNumber', ok: draft.registrationNumber.trim().length >= 3 });
    checks.push({ key: 'yearsExperience', ok: draft.yearsExperience.trim().length >= 1 });
  }

  const passed = checks.filter((c) => c.ok).length;
  const pct = Math.round((passed / checks.length) * 100);
  const missingFields = checks.filter((c) => !c.ok).map((c) => c.key);
  return { pct, missingFields, readyToSubmit: pct >= 70 && missingFields.length <= 2 };
}

/** Sanitizes uploaded filenames and blocks traversal or dangerous double extensions. */
export function validateDocumentFile(params: {
  name: string;
  size: number;
  mimeType: string;
  category: DocumentCategory;
}): { ok: boolean; error?: string; safeExt?: string; sanitizedName?: string } {
  const baseName = params.name.split(/[\\/]/).pop()?.trim() ?? '';
  if (!baseName || baseName.includes('\0')) {
    return { ok: false, error: 'invalid_filename' };
  }
  const parts = baseName.toLowerCase().split('.');
  if (parts.length < 2) {
    return { ok: false, error: 'missing_extension' };
  }
  // Block executable / dangerous intermediate extensions (e.g., shell.php.pdf)
  const dangerous = new Set(['php', 'exe', 'sh', 'js', 'mjs', 'cjs', 'html', 'htm', 'svg', 'bat', 'cmd', 'ps1']);
  if (parts.slice(0, -1).some((p) => dangerous.has(p))) {
    return { ok: false, error: 'blocked_extension' };
  }
  const ext = parts[parts.length - 1];
  const allowedMimes = ALLOWED_DOC_MIMES.get(ext);
  if (!allowedMimes) {
    return { ok: false, error: 'unsupported_type' };
  }
  if (params.category === 'student_video') {
    if (ext !== 'mp4' && ext !== 'webm') return { ok: false, error: 'video_format_required' };
    if (params.size <= 0 || params.size > MAX_VIDEO_BYTES) return { ok: false, error: 'file_too_large_50mb' };
  } else {
    if (ext === 'mp4' || ext === 'webm') return { ok: false, error: 'document_format_required' };
    if (params.size <= 0 || params.size > MAX_DOC_BYTES) return { ok: false, error: 'file_too_large_10mb' };
  }
  if (params.mimeType && !allowedMimes.includes(params.mimeType)) {
    return { ok: false, error: 'mime_mismatch' };
  }

  const stem = baseName
    .slice(0, -(ext.length + 1))
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/_+/g, '_')
    .slice(0, 60) || 'document';

  return { ok: true, safeExt: ext, sanitizedName: `${stem}.${ext}` };
}

export function getDocumentExpiryState(expiryIso: string | null | undefined, now: Date = new Date()): 'none' | 'valid' | 'expiring_soon' | 'expired' {
  if (!expiryIso || !/^\d{4}-\d{2}-\d{2}$/.test(expiryIso)) return 'none';
  const [y, m, d] = expiryIso.split('-').map(Number);
  const exp = Date.UTC(y, m - 1, d);
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const daysLeft = Math.floor((exp - today) / (1000 * 60 * 60 * 24));
  if (daysLeft < 0) return 'expired';
  if (daysLeft <= 30) return 'expiring_soon';
  return 'valid';
}

const ALLOWED_TRANSITIONS: Record<ApplicationStatus, ApplicationStatus[]> = {
  draft: ['submitted', 'withdrawn'],
  submitted: ['under_review', 'withdrawn'],
  under_review: ['info_requested', 'approved', 'rejected'],
  info_requested: ['submitted', 'withdrawn'],
  approved: [],
  rejected: [],
  withdrawn: [],
};

export function canTransitionApplicationStatus(from: ApplicationStatus, to: ApplicationStatus): boolean {
  return ALLOWED_TRANSITIONS[from]?.includes(to) ?? false;
}

export function hasAnyRole(roles: UserRole[], allowed: UserRole[]): boolean {
  return roles.some((r) => allowed.includes(r));
}

export function canReviewApplication(params: {
  actorId: string;
  actorRoles: UserRole[];
  applicantId: string;
  assignedReviewerId: string | null;
}): { allowed: boolean; reason?: string } {
  if (params.actorId === params.applicantId) {
    return { allowed: false, reason: 'self_review_blocked' };
  }
  if (hasAnyRole(params.actorRoles, ['admin', 'super_admin'])) {
    return { allowed: true };
  }
  if (params.actorRoles.includes('reviewer') && params.assignedReviewerId === params.actorId) {
    return { allowed: true };
  }
  return { allowed: false, reason: 'not_assigned' };
}

export function generateApplicationReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(8);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  }
  let suffix = '';
  for (let i = 0; i < bytes.length; i += 1) {
    suffix += chars[bytes[i] % chars.length];
  }
  return `HC-APP-${suffix}`;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/** Computes real SHA-256 hex digest in the browser via Web Crypto API. */
export async function computeFileSha256(file: Blob): Promise<string> {
  if (typeof crypto === 'undefined' || !crypto.subtle) return '';
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256', buffer);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}
