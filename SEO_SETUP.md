# SEO Module — Setup (5 steps)

Edit SEO for all your service pages from **Admin → SEO** without touching the 70 `.ts` files.
The `.ts` files stay the **defaults**. The admin saves **overrides** in Supabase, and an empty field means
"use the default from code".

| # | Feature | Where in the admin |
|---|---|---|
| 1 | Meta title, description, canonical | Pages SEO → page → **Meta & robots** |
| 2 | index / noindex, follow / nofollow | Pages SEO → page → **Meta & robots** |
| 3 | OG title, description, image | Pages SEO → page → **Open Graph** |
| 4 | JSON-LD schema (auto Service + Breadcrumb + FAQ, or your own) | Pages SEO → page → **Schema** |
| 5 | Global tracking codes (head / body start / footer) | **Tracking & Sitemap** |
| 6 | sitemap.xml + robots.txt editor | **Tracking & Sitemap** (+ per page **Sitemap** tab) |
| 7 | Image alt text | Pages SEO → page → **Image alt text** |

Changes go live **instantly**. Saving refreshes the cached page, sitemap and robots.txt.

---

## Step 1 — Database

Supabase → SQL Editor → run **`supabase/002_seo.sql`** (after `schema.sql`).

## Step 2 — Env

Add to `.env.local` (and to your hosting):

```env
NEXT_PUBLIC_SITE_URL=https://camelliabuildtech.com
```

## Step 3 — Service page (one file, ~10 lines)

Replace `app/services/[slug]/page.tsx` with **`examples/services-slug-page.tsx`**.
It's your exact file. The changes are marked `// ★ SEO`:

- `generateMetadata` → `buildMetadata(path, defaults)` (handles features 1, 2, 3)
- `<SeoJsonLd path={path} fallback={autoSchema} />` (feature 4)
- `withImageAlts(raw, path)` (feature 7)

## Step 4 — Root layout (tracking codes)

In `app/layout.tsx`, add `<TrackingCodes />` as the **first thing inside `<body>`**:

```tsx
import TrackingCodes from "@/components/seo/TrackingCodes";

<body>
  <TrackingCodes />
  {children}
</body>
```

Then **delete** these if they exist, because they conflict with the new editable versions:
`app/sitemap.ts`, `app/robots.ts`, `public/sitemap.xml`, `public/robots.txt`.

## Step 5 — Register all pages (once)

```bash
npm install -D tsx
npx tsx scripts/seed-seo.ts
```

```
✔ 76 pages registered (70 with SEO content from .ts files)
✔ 412 images registered for alt text
```

Run it again whenever you add new service files. It never overwrites your admin edits.
New pages also register themselves automatically the first time they render.

---

## Image alt text — one check in your templates

`withImageAlts()` adds `alt` to every image **object** in your page data (`{ src, alt, … }`).

If `dummy()` returns a **plain string URL**, the alt has nowhere to go, so your template
components need to look it up. Change your templates once:

```tsx
// app/services/[slug]/page.tsx
import { getImageAlts } from "@/lib/seo";
const alts = await getImageAlts(path);                 // { [src]: "alt text" }
<ServiceTemplate page={page} crumbs={crumbs} alts={alts} />

// inside ServiceTemplate / its sections
<img src={step.image} alt={alts[step.image] ?? step.title} />
```

## Other pages (Home, About, Contact…)

The seed adds them to the admin list. To make their SEO editable, use the same helper in each page:

```tsx
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return buildMetadata("/about", { title: "About Us | Camellia Buildtech", description: "…" });
}
```

## How it works

```
your .ts file (default)  ──┐
                           ├─► buildMetadata() ─► <title>, description, canonical, robots, OG, Twitter
Supabase page_seo (edit) ──┘        cached, refreshed on save (revalidateTag / revalidatePath)

site_settings ─► <TrackingCodes/>  /robots.txt  /sitemap.xml
image_alts    ─► withImageAlts() / getImageAlts()
```

If Supabase can't be reached, pages simply use the defaults from your `.ts` files, so the site never breaks.

## New files

```
supabase/002_seo.sql
lib/seo.ts                 buildMetadata, getImageAlts, withImageAlts, getSiteSettings…
lib/seo-shared.ts          types + helpers (also used by the seed script)
lib/seo-schema.ts          auto JSON-LD + templates
components/seo/            TrackingCodes, SeoJsonLd, NotOnAdmin
app/sitemap.ts             /sitemap.xml
app/robots.txt/route.ts    /robots.txt
app/api/admin/seo/…        admin API (pages, alts)
app/api/admin/settings/    admin API (tracking, robots, sitemap)
app/admin/(panel)/seo/…    admin screens
components/admin/seo/…     admin UI
scripts/seed-seo.ts        registers all pages
examples/services-slug-page.tsx
```
