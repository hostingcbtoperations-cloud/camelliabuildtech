import "server-only";
import { createClient } from "@supabase/supabase-js";
import { env } from "./config";

/** Server-only client. The service role key must never reach the browser. */
export function db() {
  return createClient(env("NEXT_PUBLIC_SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), {
    auth: { persistSession: false, autoRefreshToken: false },
    // Next.js 14 caches fetch() by default, admin data must always be fresh
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
  });
}

export function dbError(e: { code?: string; message: string }): Error {
  if (e.code === "PGRST205" || e.code === "42P01") {
    return new Error("Database tables not found. Run supabase/migrations/20261217_google_index.sql in the Supabase SQL editor.");
  }
  return new Error(e.message);
}
