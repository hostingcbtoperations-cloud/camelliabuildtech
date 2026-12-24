import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { DbError, db, fetchContent, fetchLocationRows, isConfigured, saveContent, type Inquiry, type Level } from "@/app/locations/_data/db";
import { cleanContent, isImage, PAGE_NAMES, type PageKind } from "@/app/locations/_data/page-content";
import { slugify } from "@/app/locations/_data/helpers";
import { isAdmin } from "./auth";

export const dynamic = "force-dynamic";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const CHILD: Record<Level, Level | null> = { country: "state", state: "city", city: null };

class BadRequest extends Error {}

/** Longest allowed text per field, and which levels use it. */
const TEXT: Record<string, { max: number; levels: Level[] }> = {
  abbr: { max: 40, levels: ["state"] },
  note: { max: 2000, levels: ["country", "state", "city"] },
  in_sentence: { max: 80, levels: ["country"] },
  adjective: { max: 40, levels: ["country"] },
  region_label: { max: 40, levels: ["country"] },
  region_label_plural: { max: 40, levels: ["country"] },
  place_label: { max: 40, levels: ["country"] },
  summary: { max: 160, levels: ["country"] },
  image: { max: 500, levels: ["country", "state", "city"] },
  codes: { max: 120, levels: ["country"] },
};

type Input = Record<string, unknown>;

/** Keeps only known fields, trimmed and checked. */
function clean(input: Input, level: Level, creating: boolean) {
  const out: Record<string, string | number | boolean | null> = {};

  if (creating || "name" in input) {
    const name = typeof input.name === "string" ? input.name.trim() : "";
    if (!name || name.length > 80) throw new BadRequest("Enter a name of up to 80 characters.");
    out.name = name;
  }
  if (creating || "slug" in input) {
    const raw = typeof input.slug === "string" && input.slug.trim() ? input.slug : out.name;
    const slug = slugify(String(raw ?? "")).slice(0, 80);
    if (!slug) throw new BadRequest("Enter a URL name using English letters or numbers.");
    out.slug = slug;
  }
  for (const [field, rule] of Object.entries(TEXT)) {
    if (!(field in input) || !rule.levels.includes(level)) continue;
    const value = typeof input[field] === "string" ? (input[field] as string).trim() : "";
    if (value.length > rule.max) throw new BadRequest(`Keep "${field.replace(/_/g, " ")}" under ${rule.max} characters.`);
    if (field === "image" && value && !isImage(value))
      throw new BadRequest('Start the photo address with "/" or "https://".');
    out[field] = value || null;
  }
  for (const field of level === "country" ? ["sort_order", "featured_count"] : ["sort_order"]) {
    if (!(field in input)) continue;
    const value = Number(input[field]);
    if (!Number.isInteger(value) || value < 0 || value > 100000) throw new BadRequest("Order and count must be whole numbers.");
    out[field] = value;
  }
  if ("published" in input) out.published = input.published === true;
  return out;
}

function refresh() {
  revalidatePath("/locations", "layout");
  revalidatePath("/sitemap.xml");
}

async function handle(req: Request, work: () => Promise<unknown>) {
  if (!(await isAdmin(req))) return NextResponse.json({ error: "Admin access needed." }, { status: 401 });
  if (!isConfigured())
    return NextResponse.json({ error: "Supabase is not connected. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY." }, { status: 503 });
  try {
    return NextResponse.json(await work());
  } catch (e) {
    if (e instanceof BadRequest) return NextResponse.json({ error: e.message }, { status: 400 });
    if (e instanceof SyntaxError) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    if (e instanceof DbError && (e.status === 404 || e.code === "PGRST204" || e.code === "42703"))
      return NextResponse.json({ error: "The database needs an update. Run supabase/locations.sql in Supabase, then try again." }, { status: 409 });
    if (e instanceof DbError && e.code === "23505")
      return NextResponse.json({ error: "A location with this URL name already exists here." }, { status: 409 });
    console.error("locations admin:", e);
    return NextResponse.json({ error: "Could not save to the database. Check the server log." }, { status: 500 });
  }
}

async function find(id: unknown) {
  if (typeof id !== "string" || !UUID.test(id)) throw new BadRequest("Location not found.");
  const [row] = await db(`?id=eq.${id}&select=*`, { cache: "no-store" });
  if (!row) throw new BadRequest("Location not found. Reload the page and try again.");
  return row;
}

export const GET = (req: Request) =>
  handle(req, async () => {
    if (new URL(req.url).searchParams.get("view") === "inquiries")
      return {
        inquiries: await db<Inquiry>("?select=*&order=created_at.desc&limit=200", { cache: "no-store" }, "location_inquiries").catch((e) => {
          if (e instanceof DbError && e.status === 404)
            throw new BadRequest("The inquiries table does not exist yet. Run supabase/locations.sql in Supabase first.");
          throw e;
        }),
      };
    const rows = await fetchLocationRows(true);
    if (!rows) throw new BadRequest("The locations table does not exist yet. Run supabase/locations.sql in Supabase first.");
    return { rows, content: (await fetchContent(true)) ?? {} };
  });

export const POST = (req: Request) =>
  handle(req, async () => {
    const input = (await req.json()) as Input;
    const parent = input.parent_id ? await find(input.parent_id) : null;
    const level = parent ? CHILD[parent.level] : "country";
    if (!level) throw new BadRequest("A city cannot have locations under it.");
    const [row] = await db("", {
      method: "POST",
      body: JSON.stringify({ ...clean(input, level, true), level, parent_id: parent?.id ?? null }),
    });
    refresh();
    return { row };
  });

export const PATCH = (req: Request) =>
  handle(req, async () => {
    const input = (await req.json()) as Input;
    const current = await find(input.id);
    const changes: Record<string, unknown> = clean(input, current.level, false);
    if ("content" in input) {
      const content = cleanContent(current.level, input.content, true);
      if (typeof content === "string") throw new BadRequest(content);
      changes.content = Object.keys(content).length ? content : null;
    }
    if (!Object.keys(changes).length) throw new BadRequest("Nothing to change.");
    const [row] = await db(`?id=eq.${current.id}`, { method: "PATCH", body: JSON.stringify(changes) });
    refresh();
    return { row };
  });

/** Saves the texts of the main page, or of all country, state or city pages. */
export const PUT = (req: Request) =>
  handle(req, async () => {
    const input = (await req.json()) as Input;
    const page = input.page as PageKind;
    if (typeof page !== "string" || !Object.hasOwn(PAGE_NAMES, page)) throw new BadRequest("Page not found.");
    const content = cleanContent(page, input.content);
    if (typeof content === "string") throw new BadRequest(content);
    await saveContent(page, content);
    refresh();
    return { content };
  });

export const DELETE = (req: Request) =>
  handle(req, async () => {
    const current = await find(new URL(req.url).searchParams.get("id"));
    await db(`?id=eq.${current.id}`, { method: "DELETE" });
    refresh();
    return { ok: true };
  });