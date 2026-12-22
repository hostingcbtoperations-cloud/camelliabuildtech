import "server-only";
import { unstable_cache } from "next/cache";
import { supabasePublic } from "@/lib/supabase/public";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { mergeVaaContent, VAA_CACHE_TAG, VAA_CONTENT_KEY, type VaaContent } from "@/lib/vaa-content";

/* -------------------------------------------------------------------------- */
/*  Editable page content, stored as JSON in the existing site_settings table */
/*  (key = VAA_CONTENT_KEY, value = JSON text). No new table, no constraint.  */
/* -------------------------------------------------------------------------- */

const TIMEOUT = 5_000;

type DbRes = { data: unknown; error: { message: string } | null };

function withTimeout(p: PromiseLike<unknown>, ms = TIMEOUT): Promise<DbRes> {
  return Promise.race([
    Promise.resolve(p) as Promise<DbRes>,
    new Promise<DbRes>((_, reject) => setTimeout(() => reject(new Error(`timeout after ${ms}ms`)), ms)),
  ]);
}

function parse(value: unknown): unknown {
  if (!value) return null;
  if (typeof value === "object") return value; // jsonb column
  if (typeof value !== "string") return null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

/** cached read for the public page (throws on error so a failure is not cached) */
const loadVaa = unstable_cache(
  async (): Promise<VaaContent> => {
    const { data, error } = await withTimeout(
      supabasePublic().from("site_settings").select("value").eq("key", VAA_CONTENT_KEY).limit(1),
    );
    if (error) throw new Error(error.message);
    const row = ((data ?? []) as unknown[])[0] as { value: unknown } | undefined;
    return mergeVaaContent(parse(row?.value));
  },
  ["page-content-vaa-v1"],
  { tags: [VAA_CACHE_TAG], revalidate: false },
);

/** Public page: saved content merged over the defaults. DB down → defaults (page never breaks). */
export async function getVaaContent(): Promise<VaaContent> {
  try {
    return await loadVaa();
  } catch (e) {
    console.error("[page-content] vaa", e instanceof Error ? e.message.slice(0, 200) : e);
    return mergeVaaContent(null);
  }
}

/** Admin: fresh read (no cache) */
export async function readVaaContentFresh(): Promise<{ content: VaaContent; saved: boolean }> {
  const { data, error } = await withTimeout(
    supabaseAdmin().from("site_settings").select("value").eq("key", VAA_CONTENT_KEY).limit(1),
  );
  if (error) throw new Error(error.message);
  const row = ((data ?? []) as unknown[])[0] as { value: unknown } | undefined;
  return { content: mergeVaaContent(parse(row?.value)), saved: !!row };
}

/** Admin: save. Uses SELECT → UPDATE or INSERT (no upsert, so no unique constraint is needed). */
export async function saveVaaContent(input: unknown): Promise<VaaContent> {
  const content = mergeVaaContent(input); // cleans unknown keys / wrong types
  const value = JSON.stringify(content);
  const db = supabaseAdmin();

  const { data: existing, error: readErr } = await withTimeout(
    db.from("site_settings").select("key").eq("key", VAA_CONTENT_KEY).limit(1),
  );
  if (readErr) throw new Error(readErr.message);

  if (Array.isArray(existing) && existing.length) {
    const { error } = await withTimeout(db.from("site_settings").update({ value }).eq("key", VAA_CONTENT_KEY));
    if (error) throw new Error(error.message);
  } else {
    const { error } = await withTimeout(db.from("site_settings").insert({ key: VAA_CONTENT_KEY, value }));
    if (error) throw new Error(error.message);
  }
  return content;
}

/** Admin: reset to the defaults written in lib/vaa-content.ts */
export async function resetVaaContent(): Promise<void> {
  const { error } = await withTimeout(supabaseAdmin().from("site_settings").delete().eq("key", VAA_CONTENT_KEY));
  if (error) throw new Error(error.message);
}
