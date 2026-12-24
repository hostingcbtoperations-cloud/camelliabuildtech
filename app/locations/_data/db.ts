// Server only. Talks to Supabase over its REST API, so no extra package is needed.
// Never import this file from a "use client" component: it uses the service role key.

import type { Content, PageKind } from "./page-content";

export type Level = "country" | "state" | "city";

export type LocationRow = {
  id: string;
  parent_id: string | null;
  level: Level;
  name: string;
  slug: string;
  abbr: string | null;
  note: string | null;
  in_sentence: string | null;
  adjective: string | null;
  region_label: string | null;
  region_label_plural: string | null;
  place_label: string | null;
  codes: string | null;
  summary: string | null;
  image: string | null;
  content: Record<string, string> | null;
  featured_count: number | null;
  sort_order: number;
  published: boolean;
};

const url = () => process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = () => process.env.SUPABASE_SERVICE_ROLE_KEY;

export const isConfigured = () => Boolean(url() && key());

export class DbError extends Error {
  constructor(message: string, public status: number, public code?: string) {
    super(message);
  }
}

export type Inquiry = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  phone: string;
  company: string | null;
  service: string;
  details: string;
  page: string;
};

export async function db<Row = LocationRow>(
  query: string,
  init: RequestInit & { next?: { revalidate: number } } = {},
  table = "locations",
) {
  const res = await fetch(`${url()}/rest/v1/${table}${query}`, {
    ...init,
    headers: {
      apikey: key()!,
      Authorization: `Bearer ${key()}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...(init.headers as Record<string, string>),
    },
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new DbError(body?.message ?? "Database error", res.status, body?.code);
  return body as Row[];
}

/** Live site: remember for an hour (saving in the admin clears it). While developing: always read again. */
const reading = (fresh: boolean) =>
  fresh || process.env.NODE_ENV === "development" ? ({ cache: "no-store" } as const) : ({ cache: "force-cache" } as const);

/** Saved page texts by kind of page. Null when the table has not been created yet. */
export async function fetchContent(fresh = false) {
  try {
    const rows = await db<{ page: PageKind; content: Content }>("?select=page,content", reading(fresh), "location_content");
    return Object.fromEntries(rows.map((r) => [r.page, r.content])) as Partial<Record<PageKind, Content>>;
  } catch (e) {
    if (e instanceof DbError && e.status === 404) return null;
    throw e;
  }
}

export async function saveContent(page: PageKind, content: Content) {
  await db(
    "?on_conflict=page",
    { method: "POST", body: JSON.stringify({ page, content }), headers: { Prefer: "resolution=merge-duplicates,return=representation" } },
    "location_content",
  );
}

const PAGE = 1000; // Supabase returns at most 1000 rows per request

/** Every row in display order. Returns null when the table has not been created yet. */
export async function fetchLocationRows(fresh = false): Promise<LocationRow[] | null> {
  const rows: LocationRow[] = [];
  try {
    for (let offset = 0; ; offset += PAGE) {
      const page = await db(
        `?select=*&order=sort_order.asc,name.asc,id.asc&offset=${offset}&limit=${PAGE}`,
        reading(fresh),
      );
      rows.push(...page);
      if (page.length < PAGE) return rows;
    }
  } catch (e) {
    if (e instanceof DbError && e.status === 404) return null;
    throw e;
  }
}

const BUCKET = "location-images";

/** Saves a photo in Supabase Storage and returns its public address. Creates the bucket the first time. */
export async function storeImage(name: string, bytes: Uint8Array, mime: string) {
  const auth = { apikey: key()!, Authorization: `Bearer ${key()}` };
  const send = () =>
    fetch(`${url()}/storage/v1/object/${BUCKET}/${name}`, {
      method: "POST",
      headers: { ...auth, "Content-Type": mime, "Cache-Control": "max-age=31536000" },
      body: new Blob([bytes as BlobPart], { type: mime }),
    });

  let res = await send();
  if (!res.ok) {
    const made = await fetch(`${url()}/storage/v1/bucket`, {
      method: "POST",
      headers: { ...auth, "Content-Type": "application/json" },
      body: JSON.stringify({ id: BUCKET, name: BUCKET, public: true }),
    });
    if (made.ok) res = await send();
  }
  if (!res.ok) throw new DbError(`Storage: ${await res.text().catch(() => "error")}`, res.status);
  return `${url()}/storage/v1/object/public/${BUCKET}/${name}`;
}
