import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { EnquiryPayload, EnquirySubmissionResult } from '../types/studio';

function stripSurroundingQuotes(raw: string): string {
  return raw.trim().replace(/^["']+|["']+$/g, '').trim();
}

function normalizeSupabaseUrl(raw: string): string {
  let cleaned = stripSurroundingQuotes(raw);
  if (!cleaned || cleaned.includes('your-project-ref')) {
    return '';
  }

  // Handle pasted Supabase host without protocol (common in dashboard env forms)
  if (!/^https?:\/\//i.test(cleaned) && /^[a-z0-9.-]+\.supabase\.co/i.test(cleaned)) {
    cleaned = `https://${cleaned}`;
  }

  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return '';
    }
    return parsed.origin;
  } catch {
    return '';
  }
}

const rawUrl = import.meta.env.VITE_SUPABASE_URL ?? '';
const rawPublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? '';
const rawAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? '';

const cleanedUrl = stripSurroundingQuotes(rawUrl);
const supabaseUrl = normalizeSupabaseUrl(rawUrl);

const cleanedPublishableKey = stripSurroundingQuotes(rawPublishableKey);
const cleanedAnonKey = stripSurroundingQuotes(rawAnonKey);
const supabasePublicKey = cleanedPublishableKey || cleanedAnonKey;

const isPlaceholderKey =
  !supabasePublicKey || supabasePublicKey.includes('your_key_here');

export const isSupabaseConfigured = Boolean(supabaseUrl) && !isPlaceholderKey;

// Temporary boolean-only diagnostics (never logs credentials or partial values)
export const supabaseEnvDiagnostics = {
  hasUrlEnv: Boolean(rawUrl.trim()),
  urlValid: Boolean(supabaseUrl),
  urlHadQuotes: /^["']|["']$/.test(rawUrl.trim()),
  urlMissingProtocol: Boolean(cleanedUrl) && !/^https?:\/\//i.test(cleanedUrl),
  hasPublishableKeyEnv: Boolean(cleanedPublishableKey),
  hasAnonKeyFallbackEnv: Boolean(cleanedAnonKey),
  keyValid: !isPlaceholderKey,
  configured: isSupabaseConfigured,
};

console.info('[Master J Yoga] Supabase config check:', supabaseEnvDiagnostics);

let cachedClient: SupabaseClient | null = null;

function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) {
    return null;
  }

  if (!cachedClient) {
    cachedClient = createClient(supabaseUrl, supabasePublicKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }

  return cachedClient;
}

function mapSupabaseError(code?: string, rawMessage?: string): string {
  if (import.meta.env.DEV && (code || rawMessage)) {
    console.error('[Supabase enquiry insert error]', { code, message: rawMessage });
  }

  if (code === '42501') {
    return 'Submission is currently restricted by database permissions. Please try again later or reach out directly via WhatsApp.';
  }

  if (code === '22P02' || code === '23514') {
    return 'Please review your enquiry details (name, email, phone, program, and date) and try submitting again.';
  }

  if (code === 'PGRST204' || code === '42703') {
    return 'The enquiry form could not match the database table structure. Please contact the site administrator or message Master J on WhatsApp.';
  }

  return 'We could not save your enquiry right now. Please try again or reach out directly via WhatsApp.';
}

/**
 * Inserts a new enquiry into `public.enquiries` using the public/publishable key.
 *
 * Security notes:
 * - Does NOT request the inserted row back (no `.select()`), because anonymous public
 *   SELECT access is restricted by Row Level Security.
 * - Does NOT fall back to localStorage or report success when insertion fails.
 * - When credentials are missing, returns `{ status: 'demo' }` explicitly.
 */
export async function submitEnquiry(
  payload: EnquiryPayload
): Promise<EnquirySubmissionResult> {
  const client = getSupabaseClient();

  if (!client) {
    return {
      status: 'demo',
      reason:
        'Supabase credentials are not configured in this environment. No record was saved to the database.',
    };
  }

  const trimmedDate = payload.preferredSchedule.trim();

  try {
    const { error } = await client.from('enquiries').insert({
      full_name: payload.fullName.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      program: payload.program.trim(),
      preferred_date: trimmedDate || null,
      message: payload.message.trim() || null,
      contact_consent: payload.contactConsent,
    });

    if (error) {
      return {
        status: 'error',
        message: mapSupabaseError(error.code, error.message),
      };
    }

    return { status: 'saved' };
  } catch (err) {
    if (import.meta.env.DEV) {
      console.error('[Supabase network error]', err);
    }
    return {
      status: 'error',
      message:
        'A network error occurred while submitting your enquiry. Please check your connection and try again, or message Master J on WhatsApp.',
    };
  }
}
