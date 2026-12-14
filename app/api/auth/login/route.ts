import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/lib/supabase/server";
import { isAllowedAdmin } from "@/lib/env";
import { jsonError } from "@/lib/auth";
import { firstIssue, loginSchema } from "@/lib/admin/validation";

// POST /api/auth/login  { email, password }
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) return jsonError(firstIssue(parsed.error), 400);

  const supabase = await createSupabaseServer();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error || !data.user) return jsonError("Incorrect email or password.", 401);

  if (!isAllowedAdmin(data.user.email)) {
    await supabase.auth.signOut();
    return jsonError("This account does not have admin access.", 403);
  }

  // session cookies are set by the Supabase server client
  return NextResponse.json({ ok: true, user: { id: data.user.id, email: data.user.email } });
}
