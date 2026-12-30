export type EnquiryKind =
  | 'interest'
  | 'general'
  | 'student'
  | 'nursing'
  | 'doctor'
  | 'allied'
  | 'core_team'
  | 'institution'
  | 'family_interest'
  | 'support'
  | 'confidential';

export const ALLOWED_ENQUIRY_KINDS: ReadonlyArray<EnquiryKind> = [
  'interest',
  'general',
  'student',
  'nursing',
  'doctor',
  'allied',
  'core_team',
  'institution',
  'family_interest',
  'support',
  'confidential',
];

export interface EnquiryInput {
  name: string;
  contact: string;
  kind: string;
  message: string;
  consent: boolean;
  website?: string;
}

export interface FamilyInterestInput {
  name: string;
  contact: string;
  consent: boolean;
  website?: string;
}

export type ValidationErrors = Partial<Record<'name' | 'contact' | 'kind' | 'message' | 'consent' | 'email', string>>;

export function isValidEmail(raw: string): boolean {
  const value = raw.trim();
  if (!value || value.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function isValidPakistanMobile(raw: string): boolean {
  const cleaned = raw.replace(/[\s-]/g, '');
  return /^(03\d{9}|\+923\d{9})$/.test(cleaned);
}

export function isValidEmailOrPakistanPhone(raw: string): boolean {
  const value = raw.trim();
  return isValidEmail(value) || isValidPakistanMobile(value);
}

export function isSafeName(raw: string): boolean {
  const value = raw.trim();
  if (value.length < 2 || value.length > 100) return false;
  return /^[\p{L}\p{M}\s.'-]+$/u.test(value);
}

export function isSafeHttpsUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateEnquiry(input: EnquiryInput): { valid: boolean; errors: ValidationErrors; isBot: boolean } {
  if (input.website && input.website.trim().length > 0) {
    return { valid: false, errors: {}, isBot: true };
  }

  const errors: ValidationErrors = {};
  if (!isSafeName(input.name)) {
    errors.name = 'name_invalid';
  }
  if (!isValidEmailOrPakistanPhone(input.contact)) {
    errors.contact = 'contact_invalid';
  }
  if (!ALLOWED_ENQUIRY_KINDS.includes(input.kind as EnquiryKind)) {
    errors.kind = 'kind_invalid';
  }
  const msg = input.message.trim();
  if (msg.length > 2000) {
    errors.message = 'message_too_long';
  } else if (input.kind !== 'family_interest' && input.kind !== 'interest' && msg.length > 0 && msg.length < 10) {
    errors.message = 'message_too_short';
  }
  if (!input.consent) {
    errors.consent = 'consent_required';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    isBot: false,
  };
}

export function validateFamilyInterest(input: FamilyInterestInput): { valid: boolean; errors: ValidationErrors; isBot: boolean } {
  return validateEnquiry({
    name: input.name,
    contact: input.contact,
    kind: 'family_interest',
    message: '',
    consent: input.consent,
    website: input.website,
  });
}

export function validateNewsletterEmail(email: string, consent: boolean): { valid: boolean; errors: ValidationErrors } {
  const errors: ValidationErrors = {};
  if (!isValidEmail(email)) {
    errors.email = 'email_invalid';
  }
  if (!consent) {
    errors.consent = 'consent_required';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function generateReferenceId(randomHex?: string): string {
  if (randomHex && /^[A-Fa-f0-9]{8}$/.test(randomHex)) {
    return `HC-${randomHex.toUpperCase()}`;
  }
  const bytes = new Uint8Array(4);
  if (typeof globalThis.crypto !== 'undefined' && typeof globalThis.crypto.getRandomValues === 'function') {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    throw new Error('Secure random generator unavailable');
  }
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  return `HC-${hex}`;
}

export interface SearchableFaq {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export function filterFaqs<T extends SearchableFaq>(items: readonly T[], query: string): T[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return [...items];
  return items.filter(
    (item) =>
      item.question.toLowerCase().includes(trimmed) ||
      item.answer.toLowerCase().includes(trimmed) ||
      item.category.toLowerCase().includes(trimmed),
  );
}
