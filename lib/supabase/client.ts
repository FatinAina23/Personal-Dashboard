import { createBrowserClient } from "@supabase/ssr";
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://fbbilyptytexlyhdgwwa.supabase.co";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_43dov0eOchZdJVNFNf8H3w_fye-dCc5";
export function createClient() {
  return createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}
