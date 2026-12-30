import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ?? '';
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ?? '';

export const turnstileSiteKey =
  (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined)?.trim() ?? '';

export const enableEdgeEnquiry =
  (import.meta.env.VITE_ENABLE_EDGE_ENQUIRY as string | undefined)?.trim() === 'true';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
export const isTurnstileConfigured = Boolean(turnstileSiteKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export const POLICY_VERSION = 'draft-2026-12';
