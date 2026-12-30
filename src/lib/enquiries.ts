import { enableEdgeEnquiry, isSupabaseConfigured, POLICY_VERSION, supabase } from './supabase';
import {
  generateReferenceId,
  type EnquiryInput,
  type EnquiryKind,
  validateEnquiry,
  validateNewsletterEmail,
  type ValidationErrors,
} from './validation';

export type SubmitResult =
  | { status: 'ok'; reference: string }
  | { status: 'bot_ignored' }
  | { status: 'validation_error'; errors: ValidationErrors }
  | { status: 'not_configured' }
  | { status: 'offline' }
  | { status: 'server_error'; detail?: string };

export async function submitEnquiry(
  input: EnquiryInput,
  locale: 'en' | 'ur',
  turnstileToken?: string,
): Promise<SubmitResult> {
  const check = validateEnquiry(input);
  if (check.isBot) {
    return { status: 'bot_ignored' };
  }
  if (!check.valid) {
    return { status: 'validation_error', errors: check.errors };
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { status: 'offline' };
  }

  if (!isSupabaseConfigured || !supabase) {
    return { status: 'not_configured' };
  }

  const trimmedName = input.name.trim();
  const trimmedContact = input.contact.trim();
  const trimmedMessage = input.message.trim();
  const kind = input.kind as EnquiryKind;

  try {
    if (enableEdgeEnquiry) {
      const { data, error } = await supabase.functions.invoke('submit-enquiry', {
        body: {
          name: trimmedName,
          contact: trimmedContact,
          kind,
          message: trimmedMessage,
          locale,
          consent: true,
          website: input.website ?? '',
          turnstileToken: turnstileToken ?? '',
        },
      });
      if (error || !data?.reference) {
        return { status: 'server_error', detail: error?.message };
      }
      return { status: 'ok', reference: String(data.reference) };
    }

    const reference = generateReferenceId();
    const { error } = await supabase.from('enquiries').insert({
      reference,
      kind,
      is_confidential: kind === 'confidential',
      name: trimmedName,
      contact: trimmedContact,
      message: trimmedMessage,
      locale,
      policy_version: POLICY_VERSION,
      consent: true,
    });

    if (error) {
      return { status: 'server_error', detail: error.message };
    }

    return { status: 'ok', reference };
  } catch {
    return { status: 'server_error' };
  }
}

export async function recordPolicyConsent(
  subjectRef: string,
  policyKey: 'privacy' | 'terms' | 'cookies_analytics' | 'contact' | 'family_updates',
  granted: boolean,
  locale: 'en' | 'ur',
): Promise<'saved' | 'not_configured' | 'error'> {
  if (!isSupabaseConfigured || !supabase) return 'not_configured';
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return 'error';
  try {
    const { error } = await supabase.from('policy_consents').insert({
      subject_ref: subjectRef,
      policy_key: policyKey,
      policy_version: POLICY_VERSION,
      granted,
      locale,
    });
    return error ? 'error' : 'saved';
  } catch {
    return 'error';
  }
}

export async function subscribeNewsletter(
  email: string,
  consent: boolean,
  locale: 'en' | 'ur',
): Promise<SubmitResult> {
  const check = validateNewsletterEmail(email, consent);
  if (!check.valid) {
    return { status: 'validation_error', errors: check.errors };
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { status: 'offline' };
  }
  if (!isSupabaseConfigured || !supabase) {
    return { status: 'not_configured' };
  }
  try {
    const { error } = await supabase.from('newsletter_subscriptions').insert({
      email: email.trim().toLowerCase(),
      locale,
      policy_version: POLICY_VERSION,
      consent: true,
    });
    if (error) {
      if (error.code === '23505') {
        return { status: 'ok', reference: 'SUBSCRIBED' };
      }
      return { status: 'server_error', detail: error.message };
    }
    return { status: 'ok', reference: 'SUBSCRIBED' };
  } catch {
    return { status: 'server_error' };
  }
}
