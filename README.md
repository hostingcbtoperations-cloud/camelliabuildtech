# Camellia Buildtech — Admin Panel + Node.js Backend (Supabase)

The backend runs as **Next.js API routes** (Node.js) inside your existing project, so you don't need a
separate server. It deploys together with the website (Vercel, Hostinger Node, any VPS).

| Module | What it does |
| --- | --- |
| **Auth** | Admin login/logout with Supabase Auth (email + password), secure cookie session, middleware protects `/admin/*` |
| **Blogs** | Full CRUD on your existing `blogs` table, publish/draft, featured, categories, auto slug + read time |
| **Uploads** | Cover images → Supabase Storage bucket `blog-images` (max 5 MB) |
| **Leads** | Contact + Project Inquiry submissions: list, filter, status (new/contacted/closed), internal notes, delete |
| **Public API** | `POST /api/leads` for your website forms (validation, honeypot, rate limit), `GET /api/blogs` |
| **Dashboard** | Live stats, leads chart (last 7 days), recent leads and posts |
| **SEO** | Per-page meta / canonical / robots / OG / JSON-LD / image alts, tracking codes, sitemap.xml + robots.txt editor — see **SEO_SETUP.md** |

---

## 1. Install packages

```bash
npm install @supabase/supabase-js @supabase/ssr zod@^4 server-only
```

## 2. Copy the files

Copy these into your project root (next to your existing `app/` folder):

```
middleware.ts                 ← if you already have one, merge the logic
supabase/schema.sql           ← run in Supabase (step 3)
.env.example                  ← copy to .env.local (step 4)

app/admin/                    ← admin pages (login + (panel) group)
app/api/                      ← all backend routes
components/admin/             ← admin UI
lib/env.ts
lib/auth.ts
lib/blogs.ts                  ← use on your public blog pages
lib/supabase/                 ← server / admin / public clients
lib/admin/                    ← types, validation, queries, formatting
```

> **Delete `lib/admin/mock.ts`** and the old `app/admin/page.tsx`, `app/admin/posts`, `app/admin/leads`
> from the previous UI-only version — they now live in `app/admin/(panel)/`.

## 3. Set up Supabase

1. **SQL** — Supabase Dashboard → **SQL Editor** → paste `supabase/schema.sql` → **Run**.
   It keeps your `blogs` table and data, and adds: unique slug, `updated_at` trigger, view counter,
   the `leads` table, Row Level Security, and the `blog-images` storage bucket.
2. **Admin user** — **Authentication → Users → Add user → Create new user**
   (enter email + password, tick **Auto Confirm User**).
3. **Turn off public sign-ups** — **Authentication → Sign In / Providers → Email** → disable
   *"Allow new users to sign up"*. Only users you create can log in.

## 4. Environment variables

Copy `.env.example` → `.env.local` and fill it in (**Project Settings → API**):

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=...        # anon / publishable key
SUPABASE_SERVICE_ROLE_KEY=...            # service_role / secret key — server only, never commit
ADMIN_EMAILS=admin@camelliabuildtech.com # who may enter /admin (comma-separated)
SUPABASE_BLOG_BUCKET=blog-images
```

Add the same variables in your hosting dashboard (e.g. Vercel → Settings → Environment Variables).

## 5. Run

```bash
npm run dev
```

Open **http://localhost:3000/admin** and you'll be sent to the login page. Sign in with the user from step 3.

---

## Use your blogs on the website

`lib/blogs.ts` reads **published** posts (Row Level Security blocks drafts):

```tsx
import { getPublishedBlogs, getBlogBySlug, incrementBlogViews } from "@/lib/blogs";

const posts = await getPublishedBlogs({ limit: 6 });             // listing
const featured = await getPublishedBlogs({ featured: true });    // home page
const post = await getBlogBySlug(slug);                          // detail page
void incrementBlogViews(slug);                                   // +1 view
```

Ready-made pages are in **`examples/blog/`** (`page.tsx` + `[slug]/page.tsx`). Copy the data-fetching part
into your own `app/blog` pages and keep your design.

## Connect your Contact / Project Inquiry forms

```tsx
const res = await fetch("/api/leads", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    source: "contact",            // or "project" for the Project Inquiry form
    name, email, phone, subject, message,
    // project form extras:  project_type, budget, location
    website: "",                  // honeypot: add a hidden <input name="website"> and send its value
  }),
});
const json = await res.json();
if (!res.ok) alert(json.error);  // friendly message, e.g. "Please enter a valid email"
```

Leads appear instantly in **/admin/leads**, and the sidebar shows a badge with the number of new leads.

---

## API reference

All `/api/admin/*` routes need a logged-in admin (else `401`).

| Method | Route | Body / query |
| --- | --- | --- |
| POST | `/api/auth/login` | `{ email, password }` |
| POST | `/api/auth/logout` | — |
| GET | `/api/auth/me` | — |
| GET | `/api/admin/blogs` | `?q= &status=published\|draft &featured=true &category= &page= &limit=` |
| POST | `/api/admin/blogs` | `{ title, slug, excerpt?, content?, category?, cover_image?, author_name?, author_avatar?, read_time?, published?, featured? }` |
| GET / PATCH / DELETE | `/api/admin/blogs/:id` | PATCH: any blog fields |
| POST | `/api/admin/upload` | `multipart/form-data` with `file` → `{ url }` |
| GET | `/api/admin/leads` | `?status= &source= &q= &page= &limit=` |
| PATCH / DELETE | `/api/admin/leads/:id` | PATCH: `{ status?, note? }` |
| GET | `/api/admin/stats` | dashboard numbers |
| GET / POST / PATCH / DELETE | `/api/admin/seo` | `?path=` for one page; PATCH `{ path, title?, description?, canonical?, robots_index?, robots_follow?, og_*?, schema_json?, in_sitemap?, sitemap_* }` |
| PUT | `/api/admin/seo/alts` | `{ path, alts: [{ src, alt }] }` |
| GET / PUT | `/api/admin/settings` | `{ site_url?, default_og_image?, head_code?, body_start_code?, body_end_code?, sitemap_extra_urls?, robots_txt? }` |
| POST | `/api/leads` | **public**: form submission |
| GET | `/api/blogs` | **public**: `?limit= &category= &featured=true` |
| GET | `/api/blogs/:slug` | **public**: one published post (+1 view) |

## Security notes

- The **service-role key** is only used on the server (`import "server-only"` prevents it from reaching the browser).
- Every admin API route checks the session **and** `ADMIN_EMAILS` before touching data.
- The public site uses the **anon key**, and RLS only allows reading published blogs.
- The `leads` table has no public policies; only the server can read or write it.
- `/admin` is marked `noindex`.

## Mouse-wheel scrolling

The admin is a full-screen layer with its own scroll area and `data-lenis-prevent`, so smooth-scroll libraries
(Lenis) don't block it. For the cleanest setup, move your public pages into an `app/(site)/` route group with
Header/Footer/smooth-scroll in that group's layout. Route groups don't change URLs.
