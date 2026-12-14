import { notFound } from "next/navigation";
import PostEditor from "@/components/admin/PostEditor";
import { getBlogById, getBlogCategories } from "@/lib/admin/queries";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { SITE_URL } from "@/lib/env";
import type { PageSeo } from "@/lib/seo-shared";

// Next 15+: params is a Promise
export default async function EditPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound(); // not a uuid

  const [post, categories] = await Promise.all([getBlogById(id), getBlogCategories().catch(() => [])]);
  if (!post) notFound();

  // this post's SEO entry (/blog/<slug>) — null if never customised
  const { data: seo } = await supabaseAdmin()
    .from("page_seo")
    .select("*")
    .eq("path", `/blog/${post.slug}`)
    .maybeSingle();

  return (
    <PostEditor
      key={post.id}
      initial={post}
      categories={categories}
      initialSeo={(seo as PageSeo | null) ?? null}
      siteUrl={SITE_URL}
    />
  );
}
