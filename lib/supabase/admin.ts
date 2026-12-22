import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { auditFetch } from "@/lib/admin/audit";
import { assertEnv, SUPABASE_URL } from "@/lib/env";

let client: SupabaseClient | null = null;

/**
 * Service-role client — bypasses Row Level Security.
 * SERVER ONLY. Always check the admin session (requireAdmin) before using it in an API route.
 */
export function supabaseAdmin(): SupabaseClient {
  if (!client) {
    client = createClient(
      assertEnv("NEXT_PUBLIC_SUPABASE_URL", SUPABASE_URL),
      assertEnv("SUPABASE_SERVICE_ROLE_KEY", process.env.SUPABASE_SERVICE_ROLE_KEY),
      {
        auth: { persistSession: false, autoRefreshToken: false },
        global: { fetch: auditFetch }, // Activity Log: who changed it + IP
      },
    );
  }
  return client;
}
