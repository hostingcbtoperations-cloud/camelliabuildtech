import { NextResponse, type NextRequest } from "next/server";
import { accessOf, canAccess, homeOf } from "./roles";

/**
 * Call in middleware.ts AFTER the logged-in user is known.
 * `user` must come from supabase.auth.getUser() (not getSession), so access changes apply immediately.
 */
export function roleGuard(req: NextRequest, user: unknown): NextResponse | null {
  const path = req.nextUrl.pathname;
  if (!user || path === "/admin/login") return null; // not logged in: the login check handles this

  const isAdminApi = path === "/api/admin" || path.startsWith("/api/admin/");
  // /api/blogs and /api/seo: reading stays open as before, only changes are checked
  const isOtherWrite = /^\/api\/(blogs|seo)(\/|$)/.test(path) && !["GET", "HEAD", "OPTIONS"].includes(req.method);
  const isPage = path === "/admin" || path.startsWith("/admin/");
  if (!isAdminApi && !isOtherWrite && !isPage) return null;

  const access = accessOf(user);
  if (canAccess(access, path, req.method)) return null;

  if (!isPage) return NextResponse.json({ error: "You do not have access to this section." }, { status: 403 });
  const home = access && homeOf(access);
  if (home) return NextResponse.redirect(new URL(home, req.url));
  return new NextResponse("This account has no admin access. Please contact the master admin.", { status: 403 });
}
