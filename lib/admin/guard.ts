import { NextResponse, type NextRequest } from "next/server";
import { canAccess, ROLE_HOME, roleOf } from "./roles";

/**
 * Call in middleware.ts AFTER the logged-in user is known:
 *
 *   const blocked = roleGuard(request, user);
 *   if (blocked) return blocked;
 *
 * `user` must come from supabase.auth.getUser() (not getSession), so role changes apply immediately.
 */
export function roleGuard(req: NextRequest, user: unknown): NextResponse | null {
  const path = req.nextUrl.pathname;
  const isApi = path === "/api/admin" || path.startsWith("/api/admin/");
  const isPage = path === "/admin" || path.startsWith("/admin/");
  if ((!isApi && !isPage) || path === "/admin/login") return null;
  if (!user) return null; // not logged in: your existing check handles this

  const role = roleOf(user);
  if (canAccess(role, path)) return null;

  if (isApi) return NextResponse.json({ error: "You do not have access to this section." }, { status: 403 });
  if (role) return NextResponse.redirect(new URL(ROLE_HOME[role], req.url));
  return new NextResponse("This account has no admin access. Please contact the master admin.", { status: 403 });
}
