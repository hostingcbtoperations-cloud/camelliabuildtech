import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { assertEnv, SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/env";

let client: SupabaseClient | null = null;

/**
 * Anonymous client for the public website (no session).
 * Row Level Security only lets it read PUBLISHED blogs.
 */
export function supabasePublic(): SupabaseClient {
  if (!client) {
    client = createClient(
      assertEnv("NEXT_PUBLIC_SUPABASE_URL", SUPABASE_URL),
      assertEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", SUPABASE_ANON_KEY),
      { auth: { persistSession: false, autoRefreshToken: false } },
    );
  }
  return client;
}
