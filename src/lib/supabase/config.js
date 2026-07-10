/** Supabase config — CulturApp (PC4 / local) */
export function getSupabaseConfig() {
  const url = import.meta.env.PUBLIC_SUPABASE_URL || '';
  const anonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY || '';
  return {
    url,
    anonKey,
    configured: Boolean(url && anonKey),
  };
}
