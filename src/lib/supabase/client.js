import { createClient } from '@supabase/supabase-js';
import { getSupabaseConfig } from './config.js';

let client;

/** @returns {import('@supabase/supabase-js').SupabaseClient | null} */
export function getSupabase() {
  const { url, anonKey, configured } = getSupabaseConfig();
  if (!configured) return null;
  if (!client) {
    client = createClient(url, anonKey, {
      auth: { persistSession: true, autoRefreshToken: true },
    });
  }
  return client;
}
