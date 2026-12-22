import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/env";
import { supabaseAdmin } from "@/lib/supabase/admin";
import type { RedirectRule } from "@/lib/redirects";
import { roleGuard } from "@/lib/admin/guard";
import { accessOf, homeOf } from "@/lib/admin/roles";

/**
 * 1. Public pages  → redirects from Admin → Redirects (old URL → new URL)
 * 2. /admin/*, /api/admin/* → Supabase session refresh + admin login check + role check (master / seo)
 */

/* ========================================================================== */
/*  1. Redirects                                                              */
/* ========================================================================== */
const TTL = 60_000; // admin changes go live within 1 minute
const DB_TIMEOUT = 3_000; // DB slow/down → skip redirects, never hang the site
const MAX_HOPS = 10;

type Resolved = { destination: string; status_code: number };
let cache: { at: number; map: Map<string, Resolved> } | null = null;
let inflight: Promise<Map<string, Resolved>> | null = null;

/** "/Services/ABC/?x=1" → "/services/abc" — same format for source & URL */
function norm(input: string): string {
  let p:any = (input ?? "").trim().replace(/^https?:\/\/[^/]+/i, "");
  p = p.split(/[?#]/)[0];
  try {
    p = decodeURI(p);
  } catch {
    /* keep as is */
  }
  p = p.replace(/\/{2,}/g, "/");
  if (!p.startsWith("/")) p = `/${p}`;
  if (p.length > 1) p = p.replace(/\/+$/, "");
  return p.toLowerCase();
}

const isExternal = (url: string) => /^https?:\/\//i.test(url);

/** exact-match map + chains resolved (A→B→C becomes A→C) + loops removed */
function buildMap(rules: RedirectRule[]): Map<string, Resolved> {
  const raw = new Map<string, RedirectRule>();
  for (const r of rules) if (r.source && r.destination) raw.set(norm(String(r.source)), r);

  const map = new Map<string, Resolved>();
  for (const [source, rule] of raw) {
    const seen = new Set<string>([source]);
    let dest: string = String(rule.destination ?? "");
    let loop = false;

    for (let i = 0; i < MAX_HOPS && !isExternal(dest); i++) {
      const key = norm(dest);
      if (seen.has(key)) {
        loop = true;
        break;
      }
      seen.add(key);
      const next = raw.get(key);
      if (!next || !next.destination) break; // final destination reached
      dest = String(next.destination);
    }

    if (!dest || loop || (!isExternal(dest) && norm(dest) === source)) {
      console.warn(`[redirects] loop skipped: ${rule.source} → ${rule.destination}`);
      continue;
    }
    map.set(source, { destination: dest, status_code: Number(rule.status_code) || 301 });
  }
  return map;
}

function withTimeout<T>(p: PromiseLike<T>, ms: number): Promise<T> {
  return Promise.race([
    Promise.resolve(p),
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error(`timeout after ${ms}ms`)), ms)),
  ]);
}

async function fetchRules(): Promise<Map<string, Resolved>> {
  try {
    const { data, error } = await withTimeout(
      supabaseAdmin().from("redirects").select("source,destination,status_code").eq("enabled", true),
      DB_TIMEOUT,
    );
    if (error) throw new Error(error.message);
    const map = buildMap((data ?? []) as RedirectRule[]);
    cache = { at: Date.now(), map };
    return map;
  } catch (e) {
    console.error("[redirects] DB error:", e instanceof Error ? e.message.slice(0, 200) : e);
    // keep old rules (or none) for another TTL → DB is NOT hit on every request
    const map = cache?.map ?? new Map<string, Resolved>();
    cache = { at: Date.now(), map };
    return map;
  } finally {
    inflight = null;
  }
}

async function loadRules(): Promise<Map<string, Resolved>> {
  if (cache && Date.now() - cache.at < TTL) return cache.map;
  // only ONE DB call even if 100 requests arrive together
  return (inflight ??= fetchRules());
}

async function applyRedirects(request: NextRequest): Promise<NextResponse | null> {
  const current = norm(request.nextUrl.pathname);
  const hit = (await loadRules()).get(current); // exact match only
  if (!hit) return null;

  const target = isExternal(hit.destination)
    ? new URL(hit.destination)
    : new URL(hit.destination, request.nextUrl.origin);
  if (!target.search && request.nextUrl.search) target.search = request.nextUrl.search; // keep ?utm=...

  // never redirect to the same page
  if (target.origin === request.nextUrl.origin && norm(target.pathname) === current) return null;

  return NextResponse.redirect(target, hit.status_code);
}

/* ========================================================================== */
/*  2. Admin auth + roles                                                     */
/* ========================================================================== */
async function adminAuth(request: NextRequest) {
  let response = NextResponse.next({ request });

  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return response; // env missing → pages show the error

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  const access = accessOf(user); // role + ticked sections, or null
  const isAdmin = !!access;

  const { pathname, search } = request.nextUrl;
  const isLoginPage = pathname === "/admin/login";
  const isAdminPage = pathname.startsWith("/admin") && !isLoginPage;

  if (isAdminPage && !isAdmin) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = `?next=${encodeURIComponent(pathname + search)}`;
    return NextResponse.redirect(url);
  }

  const home = access && homeOf(access);
  if (isLoginPage && home) {
    const url = request.nextUrl.clone();
    url.pathname = home;
    url.search = "";
    return NextResponse.redirect(url);
  }

  // team members: only the sections ticked on the Users page
  const blocked = roleGuard(request, user);
  if (blocked) {
    response.cookies.getAll().forEach((c) => blocked.cookies.set(c)); // keep the refreshed session
    return blocked;
  }

  return response;
}

/* ========================================================================== */
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // admin area → login + access check
  if (pathname.startsWith("/admin") || pathname.startsWith("/api/")) {
    return adminAuth(request);
  }

  // public pages → redirects
  return (await applyRedirects(request)) ?? NextResponse.next();
}

export const config = {
  runtime: "nodejs", // Next 15.5+: lets middleware use supabaseAdmin()
  matcher: [
    "/admin/:path*",
    "/api/admin/:path*",
    "/api/blogs/:path*",
    "/api/seo/:path*",
    // all public pages, except other /api routes, Next internals and files (.png, .xml, .txt …)
    "/((?!api|_next|.*\\..*).*)",
  ],
};