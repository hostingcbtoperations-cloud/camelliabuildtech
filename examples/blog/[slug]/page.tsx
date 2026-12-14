/* -------------------------------------------------------------------------- */
/*  EXAMPLE — single blog post page reading from Supabase.                     */
/*  Copy into app/blog/[slug]/page.tsx (or merge with your existing page).     */
/* -------------------------------------------------------------------------- */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogBySlug, getBlogSlugs, incrementBlogViews } from "@/lib/blogs";
import { formatDate } from "@/lib/admin/format";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

// pre-build every published post
export async function generateStaticParams() {
  return (await getBlogSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getBlogBySlug((await params).slug);
  if (!post) return {};
  return {
    title: `${post.title} | Camellia Buildtech`,
    description: post.excerpt ?? undefined,
    openGraph: { images: post.cover_image ? [post.cover_image] : [] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) notFound();

  void incrementBlogViews(slug); // +1 view

  return (
    <main className="mx-auto max-w-3xl px-5 py-20">
      <p className="text-sm text-slate-500">
        {post.category && <span className="font-semibold text-slate-700">{post.category} · </span>}
        {formatDate(post.created_at)} {post.read_time && `· ${post.read_time}`}
      </p>
      <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">{post.title}</h1>
      {post.author_name && <p className="mt-4 text-slate-600">By {post.author_name}</p>}

      {post.cover_image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.cover_image} alt={post.title} className="mt-10 aspect-[16/9] w-full rounded-2xl object-cover" />
      )}

      {/* Plain text: keeps line breaks. If you store HTML, use a sanitizer (e.g. isomorphic-dompurify)
          and dangerouslySetInnerHTML; if you store Markdown, use react-markdown. */}
      <article className="mt-10 text-lg leading-relaxed whitespace-pre-line text-slate-800">{post.content}</article>
    </main>
  );
}
