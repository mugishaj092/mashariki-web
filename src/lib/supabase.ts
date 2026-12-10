import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Both values are public by design: Row Level Security in the database is what
// protects the data. Server-only secrets never go in VITE_* variables.
export const SUPABASE_URL: string = (import.meta as any).env?.VITE_SUPABASE_URL || "";
export const SUPABASE_ANON_KEY: string = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || "";

let client: SupabaseClient | null = null;

/** Single shared browser client, so admin sign-in and CMS writes use the same session. */
export function getSupabase(): SupabaseClient | null {
  if (typeof window === "undefined") return null;
  if (client) return client;
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return null;
  try {
    client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  } catch (e) {
    console.warn("Failed to initialize Supabase client:", e);
  }
  return client;
}
