import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Browser-safe Supabase client. Uses ONLY the public anon key.
// Returns null until NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY
// are set in .env.local (see README.md, "Supabase procedure").
// The service_role key must NEVER be used in this file or any frontend code.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient | null =
  url && anonKey ? createClient(url, anonKey) : null;

export const isSupabaseConfigured = Boolean(supabase);
