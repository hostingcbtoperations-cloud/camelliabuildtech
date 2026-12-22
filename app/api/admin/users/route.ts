import { NextResponse } from "next/server";
import { z } from "zod";
import { jsonError } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getMaster } from "@/lib/admin/access";
import { logEvent } from "@/lib/admin/audit";

export const dynamic = "force-dynamic";

const role = z.enum(["master", "seo"]);
const password = z.string().min(10, "Password must be at least 10 characters").max(72, "Password is too long");
const createSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  password,
  role,
});
const updateSchema = z.object({
  id: z.string().uuid(),
  role: role.optional(),
  active: z.boolean().optional(),
  password: password.optional(),
});
const issue = (e: z.ZodError) => e.issues[0]?.message ?? "Invalid data";
const DENIED = "Only the master admin can manage users.";

/** GET /api/admin/users: list team members */
export async function GET() {
  if (!(await getMaster())) return jsonError(DENIED, 403);
  const { data, error } = await supabaseAdmin().auth.admin.listUsers({ page: 1, perPage: 1000 });
  if (error) return jsonError(error.message, 500);
  const users = data.users
    .filter((u) => u.app_metadata?.admin_role)
    .map((u) => ({
      id: u.id,
      email: u.email ?? "",
      name: (u.user_metadata?.name as string | undefined) ?? "",
      role: u.app_metadata.admin_role as string,
      active: u.app_metadata.admin_disabled !== true,
      last_sign_in_at: u.last_sign_in_at ?? null,
    }));
  return NextResponse.json({ users });
}

/** POST /api/admin/users: add a user */
export async function POST(req: Request) {
  const me = await getMaster();
  if (!me) return jsonError(DENIED, 403);
  const parsed = createSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(issue(parsed.error), 400);
  const { name, email, password: pass, role: newRole } = parsed.data;

  const { data, error } = await supabaseAdmin().auth.admin.createUser({
    email,
    password: pass,
    email_confirm: true,
    user_metadata: { name },
    app_metadata: { admin_role: newRole },
  });
  if (error) return jsonError(error.message, 400);

  await logEvent(req, me, "user_added", {
    record_id: data.user.id,
    record_label: email,
    changes: { role: { new: newRole } },
  });
  return NextResponse.json({ ok: true }, { status: 201 });
}

/** PATCH /api/admin/users: change role, activate/deactivate, set a new password */
export async function PATCH(req: Request) {
  const me = await getMaster();
  if (!me) return jsonError(DENIED, 403);
  const parsed = updateSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(issue(parsed.error), 400);
  const { id, role: newRole, active, password: pass } = parsed.data;

  // a master cannot demote/disable themself, so one master always remains
  if (id === me.id && (newRole !== undefined || active !== undefined))
    return jsonError("You cannot change your own role or status.", 400);

  const auth = supabaseAdmin().auth.admin;
  const { data: found, error: findError } = await auth.getUserById(id);
  const target = found?.user;
  if (findError || !target?.app_metadata?.admin_role) return jsonError("User not found", 404);

  const { error } = await auth.updateUserById(id, {
    ...(pass ? { password: pass } : {}),
    ...(active !== undefined ? { ban_duration: active ? "none" : "876000h" } : {}),
    app_metadata: {
      ...target.app_metadata,
      ...(newRole ? { admin_role: newRole } : {}),
      ...(active !== undefined ? { admin_disabled: !active } : {}),
    },
  });
  if (error) return jsonError(error.message, 400);

  const info = { record_id: id, record_label: target.email };
  if (newRole && newRole !== target.app_metadata.admin_role)
    await logEvent(req, me, "user_role_changed", {
      ...info,
      changes: { role: { old: target.app_metadata.admin_role, new: newRole } },
    });
  if (active !== undefined) await logEvent(req, me, active ? "user_activated" : "user_deactivated", info);
  if (pass) await logEvent(req, me, "user_password_reset", info);
  return NextResponse.json({ ok: true });
}
