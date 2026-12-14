import { z } from "zod";

/* -------------------------------------------------------------------------- */
/*  Request validation (zod) — used by the API routes                          */
/* -------------------------------------------------------------------------- */

const text = (max: number) => z.string().trim().max(max);

/** required string with a friendly message when the field is missing (zod v4) */
const str = (message: string) => z.string({ error: message }).trim();

export const loginSchema = z.object({
  email: str("Enter your email address").toLowerCase().email("Enter a valid email address"),
  password: z.string({ error: "Enter your password" }).min(6, "Password must be at least 6 characters"),
});

/* ---------- blogs ---------- */
const blogFields = {
  title: str("Title is required").min(3, "Title must be at least 3 characters").max(200),
  slug: str("Slug is required")
    .max(200)
    .min(3, "Slug must be at least 3 characters")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug can only contain lowercase letters, numbers and hyphens"),
  excerpt: text(300),
  content: z.string().max(200_000),
  category: text(60),
  cover_image: text(1000),
  author_name: text(100),
  author_avatar: text(1000),
  read_time: text(30),
  published: z.boolean(),
  featured: z.boolean(),
};

export const blogCreateSchema = z.object({
  ...blogFields,
  excerpt: blogFields.excerpt.optional(),
  content: blogFields.content.optional(),
  category: blogFields.category.optional(),
  cover_image: blogFields.cover_image.optional(),
  author_name: blogFields.author_name.optional(),
  author_avatar: blogFields.author_avatar.optional(),
  read_time: blogFields.read_time.optional(),
  published: blogFields.published.optional(),
  featured: blogFields.featured.optional(),
});

export const blogUpdateSchema = z.object(blogFields).partial();

/** "" → null for optional text columns, so the DB stays clean */
export function cleanBlog<T extends Record<string, unknown>>(data: T) {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(data)) {
    if (v === undefined) continue;
    out[k] = typeof v === "string" && v === "" && k !== "title" && k !== "slug" ? null : v;
  }
  return out;
}

/* ---------- leads ---------- */
export const leadCreateSchema = z.object({
  name: str("Please enter your name").min(2, "Please enter your name").max(100),
  email: str("Please enter your email").toLowerCase().email("Please enter a valid email").max(200),
  phone: text(30).optional(),
  source: z.enum(["contact", "project"]).optional(),
  subject: text(200).optional(),
  message: text(5000).optional(),
  project_type: text(100).optional(),
  budget: text(100).optional(),
  location: text(100).optional(),
  website: z.string().optional(), // honeypot — real users leave it empty
});

export const leadUpdateSchema = z.object({
  status: z.enum(["new", "contacted", "closed"]).optional(),
  note: text(5000).optional(),
});

/** First validation message, for a friendly API error */
export const firstIssue = (err: z.ZodError) => err.issues[0]?.message ?? "Invalid data";

/* ---------- SEO ---------- */
export const seoPathSchema = str("Page path is required")
  .max(300)
  .regex(/^\/[A-Za-z0-9\-._~/%]*$/, "Path must start with / — e.g. /services/my-page");

const jsonLd = z
  .string()
  .max(50_000)
  .transform((v, ctx) => {
    if (!v.trim()) return null;
    try {
      const parsed: unknown = JSON.parse(v);
      if (!parsed || typeof parsed !== "object") throw new Error("not an object");
      return parsed as object;
    } catch {
      ctx.addIssue({ code: "custom", message: "Schema is not valid JSON — check commas and quotes" });
      return z.NEVER;
    }
  });

export const seoPageSchema = z.object({
  path: seoPathSchema,
  label: text(150).optional(),
  title: text(200).optional(),
  description: text(500).optional(),
  canonical: text(500).optional(),
  robots_index: z.boolean().optional(),
  robots_follow: z.boolean().optional(),
  og_title: text(200).optional(),
  og_description: text(500).optional(),
  og_image: text(1000).optional(),
  schema_json: jsonLd.optional(), // send the raw JSON text
  in_sitemap: z.boolean().optional(),
  sitemap_priority: z.number().min(0).max(1).optional(),
  sitemap_changefreq: z.enum(["always", "hourly", "daily", "weekly", "monthly", "yearly", "never"]).optional(),
});

export const imageAltsSchema = z.object({
  path: seoPathSchema,
  alts: z.array(z.object({ src: z.string().min(1).max(2000), alt: text(300) })).max(500),
});

export const settingsSchema = z.object({
  site_url: text(300).optional(),
  default_og_image: text(1000).optional(),
  head_code: z.string().max(50_000).optional(),
  body_start_code: z.string().max(50_000).optional(),
  body_end_code: z.string().max(50_000).optional(),
  sitemap_extra_urls: z.string().max(50_000).optional(),
  robots_txt: z.string().max(20_000).optional(),
});

/** PUT /api/admin/seo — create or update; `from_path` moves the entry when a blog slug changes */
export const seoUpsertSchema = seoPageSchema.extend({
  from_path: seoPathSchema.optional(),
  group_name: text(60).optional(),
  default_title: text(200).optional(),
  default_description: text(500).optional(),
  default_og_image: text(1000).optional(),
});
