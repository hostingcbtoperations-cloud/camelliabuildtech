/* -------------------------------------------------------------------------- */
/*  Database row types (match supabase/schema.sql)                             */
/* -------------------------------------------------------------------------- */

export type Blog = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  category: string | null;
  cover_image: string | null;
  author_name: string | null;
  author_avatar: string | null;
  published: boolean;
  featured: boolean;
  views_count: number;
  read_time: string | null;
  created_at: string;
  updated_at: string;
};

/** List view (no heavy `content` column) */
export type BlogListItem = Omit<Blog, "content">;

export const BLOG_LIST_COLUMNS =
  "id,title,slug,excerpt,category,cover_image,author_name,author_avatar,published,featured,views_count,read_time,created_at,updated_at";

export type LeadSource = "contact" | "project";
export type LeadStatus = "new" | "contacted" | "closed";

export type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  source: LeadSource;
  status: LeadStatus;
  subject: string | null;
  message: string | null;
  project_type: string | null;
  budget: string | null;
  location: string | null;
  note: string | null;
  created_at: string;
  updated_at: string;
};
