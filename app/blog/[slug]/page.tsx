import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";

import SiteShell from "@/components/layout/SiteShell";
import InsightsCta from "@/components/insights/InsightsCta";
import BlogDetail from "@/components/blog/BlogDetail";

import { getBlogs, getBlogBySlug, type Blog } from "@/lib/api/blogs";
import { getBlogSlugs } from "@/lib/blogs";

import { buildMetadata, getSiteUrl } from "@/lib/seo";
import SeoJsonLd from "@/components/seo/SeoJsonLd";

// All published slugs are built at deployment time.
export const revalidate = false;
export const dynamic = "force-static";
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

type BlogExtra = {
  updated_at?: string | null;
  author_name?: string | null;
};

const load = cache(async (slug: string) => {
  const [post, all] = await Promise.all([getBlogBySlug(slug), getBlogs()]);

  if (!post) return null;

  const list: Blog[] = [...all].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  const i = list.findIndex((b) => b.slug === post.slug);
  const newer = i > 0 ? list[i - 1] ?? null : null;
  const older = i >= 0 ? list[i + 1] ?? null : null;

  const related = list
    .filter(
      (b) =>
        b.slug !== post.slug &&
        (b.category || "General") === (post.category || "General")
    )
    .slice(0, 3);

  return { post, newer, older, related };
});

export async function generateStaticParams() {
  // Do not depend on a limited blog listing.
  const slugs = await getBlogSlugs();

  // Prevent an accidental deployment containing no blogs when data is unavailable.
  if (!slugs.length) {
    throw new Error("No published blog slugs found during build");
  }

  return Array.from(new Set(slugs)).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) {
    return {
      title: "Article not found",
      robots: { index: false },
    };
  }

  const extra = post as Blog & BlogExtra;

  return buildMetadata(
    `/blog/${slug}`,
    {
      title: `${post.title} | Camellia Buildtech`,
      description: post.excerpt ?? "",
      image: post.cover_image || null,
      label: post.title,
    },
    {
      openGraph: {
        type: "article",
        publishedTime: post.created_at,
        modifiedTime: extra.updated_at ?? post.created_at,
        authors: extra.author_name ? [extra.author_name] : undefined,
      },
    }
  );
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const data = await load(slug);

  if (!data) notFound();

  const { post } = data;
  const extra = post as Blog & BlogExtra;

  if (process.env.NODE_ENV === "development") {
    console.log("[BLOG DETAIL]", {
      slug: post.slug,
      title: post.title,
      contentLength: post.content?.length ?? 0,
      hasContent: Boolean(post.content?.trim()),
      relatedArticles: data.related.length,
    });
  }

  const siteUrl = await getSiteUrl();
  const url = `${siteUrl}/blog/${slug}`;

  const image = post.cover_image
    ? /^https?:\/\//.test(post.cover_image)
      ? post.cover_image
      : `${siteUrl}${post.cover_image}`
    : undefined;

  const autoSchema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt ?? undefined,
      image,
      url,
      mainEntityOfPage: url,
      datePublished: post.created_at,
      dateModified: extra.updated_at ?? post.created_at,
      author: {
        "@type": "Organization",
        name: extra.author_name || "Camellia Buildtech",
      },
      publisher: {
        "@type": "Organization",
        name: "Camellia Buildtech",
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/camellia-logo.webp`,
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: `${siteUrl}/insights`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: url,
        },
      ],
    },
  ];

  return (
    <SiteShell>
      <SeoJsonLd path={`/blog/${slug}`} fallback={autoSchema} />
      <div className="relative z-2 bg-[#FAF9F6]">
        <BlogDetail {...data} />
        <InsightsCta />
      </div>
    </SiteShell>
  );
}
