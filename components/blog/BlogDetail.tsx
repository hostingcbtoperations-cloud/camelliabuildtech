import type { CSSProperties } from "react";
import type { Blog } from "@/lib/api/blogs";
import { pageContainer } from "@/components/ui/container";
import { cn } from "@/lib/utils";
import { bodyText } from "../services/detail/Typography";
import CommentForm from "./CommentForm";

/* -------------------------------------------------------------------------- */
/*  Blog detail — Adeco jaisa:                                                 */
/*  chhota image banner + breadcrumb tab → center meta + title → badi cover   */
/*  image → article body → prev / next → related                              */
/* -------------------------------------------------------------------------- */

const BRAND = "2,149,244";
const PLACEHOLDER = "/images/blog-placeholder.webp";
const mask = (v: string): CSSProperties => ({ maskImage: v, WebkitMaskImage: v });

const fmtDate = (d: string) => {
  const date = new Date(d);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      });
};
const cat = (b: Blog) => b.category || "General";
const img = (b: Blog) => b.cover_image || PLACEHOLDER;
/** tags: Supabase me "tags" column ho (array ya "a, b" string) to dikhte hain */
const tagsOf = (b: Blog): string[] => {
  const t = (b as Blog & { tags?: string[] | string | null }).tags;
  if (!t) return [];
  return (Array.isArray(t) ? t : t.split(",")).map((x) => x.trim()).filter(Boolean);
};

/** content HTML ho to waisa hi, plain text ho to khali line pe paragraph */
function Body({ content }: { content: string }) {
  const isHtml = /<\/?[a-z][\s\S]*>/i.test(content);
  if (isHtml) return <div dangerouslySetInnerHTML={{ __html: content }} />;
  return (
    <>
      {content
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i}>{p}</p>
        ))}
    </>
  );
}

/* article ke andar ke HTML tags ki styling (Adeco jaisa) */
const prose = cn(
  bodyText,
  "[&_p]:mb-[1.2em] [&_p:last-child]:mb-0",
  "[&_h2]:mt-[1.6em] [&_h2]:mb-[0.6em] [&_h2]:text-[clamp(26px,2.4vw,36px)] [&_h2]:leading-[1.1] [&_h2]:font-bold [&_h2]:tracking-[-0.05em] [&_h2]:text-[#0b0b0c]",
  "[&_h3]:mt-[1.4em] [&_h3]:mb-[0.5em] [&_h3]:text-[clamp(21px,1.8vw,26px)] [&_h3]:leading-[1.2] [&_h3]:font-bold [&_h3]:tracking-[-0.045em] [&_h3]:text-[#0b0b0c]",
  "[&_a]:text-brand [&_a]:underline [&_a]:underline-offset-2",
  "[&_strong]:font-semibold [&_strong]:text-[#0b0b0c]",
  "[&_ul]:mb-[1.2em] [&_ul]:list-disc [&_ul]:pl-[1.2em] [&_ol]:mb-[1.2em] [&_ol]:list-decimal [&_ol]:pl-[1.2em] [&_li]:mb-1 [&_li]:marker:text-brand",
  "[&_img]:my-[1.6em] [&_img]:h-auto [&_img]:w-full [&_img]:object-cover",
  // quote: Adeco jaisa bordered box, beech me bada bold text
  "[&_blockquote]:my-[1.8em] [&_blockquote]:border [&_blockquote]:border-[#e2e3e6] [&_blockquote]:px-[clamp(20px,4vw,64px)] [&_blockquote]:py-[clamp(32px,5vw,80px)] [&_blockquote]:text-center",
  "[&_blockquote]:text-[clamp(22px,2.3vw,34px)] [&_blockquote]:leading-[1.1] [&_blockquote]:font-bold [&_blockquote]:tracking-[-0.05em] [&_blockquote]:text-[#0b0b0c]",
  "[&_table]:my-[1.6em] [&_table]:w-full [&_th]:bg-navy [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:text-white [&_td]:border-b [&_td]:border-[#e2e3e6] [&_td]:px-4 [&_td]:py-3",
);

const Arrow = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {dir === "left" ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
  </svg>
);

export default function BlogDetail({
  post,
  newer,
  older,
  related,
}: {
  post: Blog;
  newer: Blog | null;
  older: Blog | null;
  related: Blog[];
}) {
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/insights" },
     
  ];
console.log(post,"post")
  return (
    <article>
      {/* ================= Banner: image + brand fade + strips + breadcrumb ================= */}
      <section className="relative h-[clamp(220px,22vw,340px)] overflow-hidden bg-navy pt-(--header-h)">
        <div style={{ backgroundImage: `url('${img(post)}')` }} className="absolute inset-0 bg-cover bg-center" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,rgba(3,10,20,0.55),rgba(3,10,20,0.2))]" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: `linear-gradient(164deg, transparent 35%, rgba(${BRAND},0.35) 55%, rgba(${BRAND},0.85) 80%, rgba(${BRAND},1) 100%)`,
            ...mask("linear-gradient(to right, transparent 5%, black 40%)"),
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "repeating-linear-gradient(to right, rgba(255,255,255,0.07) 0px, rgba(255,255,255,0.02) 40px, transparent 80px, rgba(0,0,0,0.06) 124px, rgba(255,255,255,0.10) 125px)",
            ...mask("linear-gradient(164deg, transparent 45%, black 75%)"),
          }}
        />

        <div className={cn(pageContainer, "absolute inset-x-0 bottom-0")}>
          <nav aria-label="Breadcrumb" className="w-fit max-w-full">
            <ol className="flex h-[clamp(38px,2.7vw,48px)] items-center gap-[clamp(8px,0.9vw,14px)] overflow-hidden bg-[#FAF9F6] px-[clamp(14px,1.6vw,26px)] text-[clamp(12px,0.95vw,15px)] font-medium tracking-[-0.02em] whitespace-nowrap text-[#7a7d84] [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,0_100%)]">
              {crumbs.map((c) => (
                <li key={c.href} className="flex items-center gap-[clamp(8px,0.9vw,14px)]">
                  <a href={c?.href} className="underline decoration-1 underline-offset-[3px] transition-colors hover:text-brand">
                    {c.label}
                  </a>
                  <span aria-hidden="true" className="size-[3px] rounded-full bg-[#7a7d84]" />
                </li>
              ))}
              <li aria-current="page" className="min-w-0 truncate text-[#0b0b0c] max-sm:hidden">
                {post.title}
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* ================= Meta + title ================= */}
      <header className={cn(pageContainer, "pt-[clamp(48px,5.5vw,84px)] text-center")}>
        <p className="flex flex-wrap items-center justify-center gap-x-[clamp(12px,1.2vw,18px)] gap-y-1 text-[clamp(13px,0.95vw,15px)] font-medium tracking-[-0.01em] text-[#7a7d84]">
          <span className="text-brand transition-colors hover:text-brand-dark">
            {cat(post)}
          </span>
          <time dateTime={post.created_at}>{fmtDate(post.created_at)}</time>
          <span>
            By <span className="text-[#0b0b0c]">{post.author_name || "Camellia Buildtech"}</span>
          </span>
          {post.read_time != null && <span>{String(post.read_time)}</span>}
        </p>
        <h1 className="mx-auto mt-[clamp(12px,1.2vw,18px)] max-w-[1100px] text-[clamp(30px,3.6vw,56px)] leading-[1.05] font-bold tracking-[-0.055em] text-balance text-[#0b0b0c]">
          {post.title}
        </h1>
      </header>

      {/* ================= Cover image ================= */}
      <div className={cn(pageContainer, "mt-[clamp(24px,2.6vw,40px)]")}>
        <img src={img(post)} alt={post.title} className="block h-full w-full object-contain" />
      </div>

      {/* ================= Body ================= */}
      <div className={cn(pageContainer, "pt-[clamp(28px,3vw,48px)]")}>
        <div className="px-[clamp(0px,1.8vw,34px)]">
          {post.excerpt && (
            <p className="mb-[1.4em] text-[clamp(18px,1.45vw,22px)] leading-[1.55] font-semibold tracking-[-0.03em] text-[#0b0b0c]">
              {post.excerpt}
            </p>
          )}
          <div className={prose}>
            <Body content={post.content ?? ""} />
          </div>

          {/* Tags (na hon to category) */}
          <p className="mt-[clamp(48px,6vw,120px)] border-b border-[#e2e3e6] pb-[clamp(20px,2.2vw,34px)] text-[clamp(14px,1.15vw,18px)] tracking-[-0.02em] text-[#7a7d84]">
            {tagsOf(post).length > 0 ? (
              <>
                Tags: <span className="font-semibold text-[#0b0b0c]">{tagsOf(post).join(", ")}</span>
              </>
            ) : (
              <>
                Category:{" "}
                <span className="font-semibold text-[#0b0b0c] transition-colors hover:text-brand">
                  {cat(post)}
                </span>
              </>
            )}
          </p>

          {/* ================= Prev / Next ================= */}
          {(older || newer) && (
            <nav aria-label="More articles" className="grid grid-cols-1 gap-8 border-b border-[#e2e3e6] py-[clamp(28px,3.6vw,68px)] sm:grid-cols-2">
              {older ? <PostLink post={older} dir="prev" /> : <span />}
              {newer && <PostLink post={newer} dir="next" />}
            </nav>
          )}

          <CommentForm postSlug={post.slug} />
        </div>
      </div>

      {/* ================= Related ================= */}
      {related.length > 0 && (
        <section className={cn(pageContainer, "pt-[clamp(56px,6vw,96px)] pb-[clamp(64px,7.5vw,115px)]")}>
          <h2 className="text-[clamp(28px,3vw,46px)] leading-[1.08] font-bold tracking-[-0.055em] text-[#0b0b0c]">Related Articles</h2>
          <ul className="mt-[clamp(24px,2.6vw,40px)] grid grid-cols-1 gap-x-[clamp(16px,1.6vw,24px)] gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <a href={`/blog/${r.slug}`} className="group block">
                  <span className="block aspect-[16/10] overflow-hidden">
                    <img src={img(r)} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                  </span>
                  <span className="mt-4 flex gap-3 text-[13px] font-medium text-[#7a7d84]">
                    <span className="text-brand">{cat(r)}</span>
                    <time dateTime={r.created_at}>{fmtDate(r.created_at)}</time>
                  </span>
                  <span className="mt-2 block text-[clamp(19px,1.5vw,23px)] leading-[1.2] font-bold tracking-[-0.045em] text-[#0b0b0c] transition-colors group-hover:text-brand">
                    {r.title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      {related.length === 0 && <div className="pb-[clamp(64px,7.5vw,115px)]" />}
    </article>
  );
}

/** Previous / Next: thumbnail + label + title (Adeco jaisa) */
function PostLink({ post, dir }: { post: Blog; dir: "prev" | "next" }) {
  const next = dir === "next";
  return (
    <a href={`/blog/${post.slug}`} className={cn("group flex items-center gap-[clamp(14px,2vw,30px)]", next && "flex-row-reverse text-right sm:justify-self-end")}>
      <img src={img(post)} alt="" loading="lazy" className="size-[clamp(72px,7.8vw,120px)] shrink-0 object-cover" />
      <span className="min-w-0">
        <span className={cn("flex items-center gap-2.5 text-[clamp(11px,0.95vw,14px)] font-semibold tracking-[0.18em] text-[#7a7d84] uppercase", next && "justify-end")}>
          {!next && <Arrow dir="left" />}
          {next ? "Next post" : "Previous post"}
          {next && <Arrow dir="right" />}
        </span>
        <span className="mt-[clamp(6px,0.9vw,14px)] line-clamp-2 block text-[clamp(17px,1.7vw,26px)] leading-[1.25] font-bold tracking-[-0.045em] text-[#0b0b0c] transition-colors group-hover:text-brand">
          {post.title}
        </span>
      </span>
    </a>
  );
}