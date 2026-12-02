import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Browser-safe Supabase client. Uses ONLY the public anon key.
// Returns null until NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY
// are set in .env.local (see README.md, "Supabase procedure").
// The service_role key must NEVER be used in this file or any frontend code.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient = createClient(
  url || "https://placeholder.supabase.co",
  anonKey || "placeholder-anon-key"
);

export const isSupabaseConfigured = Boolean(url && anonKey);
