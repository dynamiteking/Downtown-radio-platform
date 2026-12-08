import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = (
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.SUPABASE_URL
)?.trim();

const supabaseAnonKey = (
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.SUPABASE_ANON_KEY
)?.trim();

const hasValidCredentials =
  Boolean(supabaseUrl) &&
  Boolean(supabaseAnonKey) &&
  !supabaseUrl!.includes('your-project-url') &&
  !supabaseAnonKey!.includes('your-anon-key');

/**
 * Safe Supabase client that initializes only when valid environment credentials exist.
 * Prevents runtime crashes before Supabase keys are configured.
 */
export const supabase: SupabaseClient | null = hasValidCredentials
  ? createClient(supabaseUrl!, supabaseAnonKey!, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;

export function isSupabaseConfigured(): boolean {
  return supabase !== null;
}
