import "server-only";
import { NextResponse } from "next/server";
import type { User } from "@supabase/supabase-js";
import { createSupabaseServer } from "@/lib/supabase/server";
import { roleOf } from "@/lib/admin/roles";

/** Returns the logged-in admin, or null if not logged in / no role in the database (master or seo). */
export async function getAdminUser(): Promise<User | null> {
  const supabase = await createSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser(); // verifies the token with Supabase (safer than getSession)
  if (!user || !roleOf(user)) return null;
  return user;
}

/**
 * Use at the top of every /api/admin route:
 *   const { res } = await requireAdmin(); if (res) return res;
 */
export async function requireAdmin(): Promise<{ user: User; res: null } | { user: null; res: NextResponse }> {
  const user = await getAdminUser();
  if (!user) return { user: null, res: jsonError("Unauthorized — please log in again.", 401) };
  return { user, res: null };
}

/* ---------- small JSON helpers for route handlers ---------- */
export const jsonError = (message: string, status = 400) => NextResponse.json({ error: message }, { status });

/** Turns Supabase/Postgres errors into readable messages. */
export function dbError(err: { code?: string; message: string }, fallback = "Something went wrong") {
  if (err.code === "23505") return jsonError("This slug is already used by another post.", 409);
  if (err.code === "42P01" || /does not exist/.test(err.message)) {
    return jsonError(
      "Database table missing — run the SQL files from the supabase/ folder in the Supabase SQL editor.",
      500,
    );
  }
  console.error("[supabase]", err);
  return jsonError(err.message || fallback, 500);
}
