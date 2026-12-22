import { NextResponse } from "next/server";
import { z } from "zod";
import { jsonError } from "@/lib/auth";
import { createSupabaseServer } from "@/lib/supabase/server";
import { roleOf } from "@/lib/admin/roles";
import { logEvent } from "@/lib/admin/audit";

const schema = z.object({ email: z.string().trim().min(3).max(200), password: z.string().min(1).max(200) });

/** POST /api/auth/login: access depends only on the role saved in the database */
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError("Enter your email and password.");

  const supabase = await createSupabaseServer();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error || !data.user) {
    if (error?.status === 429) return jsonError("Too many attempts. Please try again in a few minutes.", 429);
    return jsonError("Wrong email or password.", 401);
  }

  if (!roleOf(data.user)) {
    await supabase.auth.signOut({ scope: "local" });
    return jsonError("No role is set for this account. Ask the master admin to add it.", 403);
  }

  // a logging problem must never block the login
  await logEvent(req, data.user, "login").catch((e) => console.error("[login] activity log failed:", e));
  return NextResponse.json({ ok: true });
}
