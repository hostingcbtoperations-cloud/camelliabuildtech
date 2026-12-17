/* -------------------------------------------------------------------------- */
/*  EXAMPLE — public blog listing that reads your Supabase `blogs` table.     */
/*  Copy the data-fetching part into your existing app/blog/page.tsx and keep */
/*  your own design.                                                          */
/* -------------------------------------------------------------------------- */
import Link from "next/link";
import { getPublishedBlogs } from "@/lib/blogs";
import { formatDate } from "@/lib/admin/format";

export const revalidate = 60; // refresh the list every 60 seconds


export default async function BlogPage() {
  const posts = await getPublishedBlogs({ limit: 50 });

  return (
    <main className="mx-auto max-w-6xl px-5 py-20">
      <h1 className="text-4xl font-black tracking-tight">Blog</h1>

      {posts.length === 0 ? (
        <p className="mt-8 text-slate-500">No posts yet.</p>
      ) : (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Link key={p.id} href={`/blog/${p.slug}`} className="group block">
              <div className="aspect-[16/10] overflow-hidden rounded-xl bg-slate-100">
                {p.cover_image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.cover_image}
                    alt={p.title}
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
              </div>
              <p className="mt-4 text-sm text-slate-500">
                {p.category && <span className="font-semibold text-slate-700">{p.category} · </span>}
                {formatDate(p.created_at)} {p.read_time && `· ${p.read_time}`}
              </p>
              <h2 className="mt-1 text-xl font-bold group-hover:underline">{p.title}</h2>
              {p.excerpt && <p className="mt-2 line-clamp-2 text-slate-600">{p.excerpt}</p>}
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
