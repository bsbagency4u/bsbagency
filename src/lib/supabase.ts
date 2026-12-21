/**
 * Supabase client configuration placeholder for BSB Agency.
 *
 * Inspection note (Homepage Phase):
 * - Project endpoint: https://dynxhcyvvukfssjuprqx.supabase.co
 * - Endpoint returned HTTP 401 on unauthenticated REST probe (reachable, RLS/key enforced).
 * - No schema modifications, table creation, or policy changes were performed in this phase.
 * - Never place secret or service_role keys in frontend code.
 */

export interface SupabaseConfig {
  url: string;
  anonKey: string;
  isConfigured: boolean;
}

export function getSupabaseConfig(): SupabaseConfig {
  const url = (import.meta.env.PUBLIC_SUPABASE_URL || '').trim().replace(/\/$/, '');
  const anonKey = (import.meta.env.PUBLIC_SUPABASE_ANON_KEY || '').trim();

  return {
    url,
    anonKey,
    isConfigured: Boolean(url && anonKey),
  };
}
