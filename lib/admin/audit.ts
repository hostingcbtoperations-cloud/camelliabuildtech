import { headers } from "next/headers";
import { roleOf } from "./roles";

type Actor = { id: string; email?: string | null };

/** Client IP + browser from request headers. */
export function clientInfo(h: Headers) {
  return {
    ip: h.get("x-real-ip")?.trim() || h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown",
    ua: (h.get("user-agent") ?? "").slice(0, 300),
  };
}

/**
 * Custom fetch for supabaseAdmin(). Every write carries who is logged in and from which IP;
 * the database trigger saves it with the old/new values. Reads are untouched.
 */
export const auditFetch: typeof fetch = async (input, init) => {
  const method = (init?.method ?? "GET").toUpperCase();
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  if (method === "GET" || method === "HEAD" || !url.includes("/rest/v1/")) return fetch(input, init);

  const out = new Headers(init?.headers);
  try {
    const { getAdminUser } = await import("@/lib/auth"); // lazy: avoids a circular import
    const user = (await getAdminUser()) as Actor | null;
    if (user) {
      const { ip, ua } = clientInfo((await headers()) as unknown as Headers);
      const ascii = (s: string) => s.replace(/[^\x20-\x7e]/g, "?");
      out.set("x-audit-user-id", user.id);
      out.set("x-audit-email", ascii(user.email ?? ""));
      out.set("x-audit-role", roleOf(user) ?? "");
      out.set("x-audit-ip", ascii(ip));
      out.set("x-audit-ua", ascii(ua));
    }
  } catch {
    /* outside a request (cron/build): save without an actor */
  }
  return fetch(input, { ...init, headers: out });
};

/** For events that are not a table change: login, user added, role changed... */
export async function logEvent(
  req: Request,
  actor: Actor,
  action: string,
  extra: { record_id?: string; record_label?: string; changes?: Record<string, { old?: unknown; new?: unknown }> } = {},
) {
  const { supabaseAdmin } = await import("@/lib/supabase/admin");
  const { ip, ua } = clientInfo(req.headers);
  const { error } = await supabaseAdmin()
    .from("admin_activity")
    .insert({
      actor_id: actor.id,
      actor_email: actor.email ?? null,
      actor_role: roleOf(actor),
      ip,
      user_agent: ua,
      action,
      ...extra,
    });
  if (error) console.error("[activity] log failed:", error.message);
}
