import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let client: SupabaseClient | null = null;

const clean = (v?: string) => v?.trim().replace(/^["']|["']$/g, '');

// Returns null until the two NEXT_PUBLIC_SUPABASE_* variables are set, so the site still loads without them.
// The URL is reduced to just https://<project>.supabase.co, so a trailing slash or extra path cannot break requests.
export function getSupabase(): SupabaseClient | null {
  const raw = clean(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const key = clean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  if (!raw || !key) return null;
  let url: string;
  try {
    url = new URL(raw).origin;
  } catch {
    return null;
  }
  if (!client) client = createClient(url, key);
  return client;
}
