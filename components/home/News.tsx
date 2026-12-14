import { getArticlesBySlug, homeNewsSlugs } from "@/lib/content/articles";
import { getBlogs, type Blog } from "@/lib/api/blogs";
import { cn } from "@/lib/utils";
import { pageContainer } from "@/components/ui/container";
import { ArrowUpRight } from "@/components/ui/Icons";

/** Card ko sirf itna chahiye — API blog aur purana static Article dono fit */
interface NewsItem {
  slug: string;
  title: string;
  img: string;
  href: string;
  cat: string;
  date: string;
}

const PLACEHOLDER = "/images/blog-placeholder.webp";

/* API ki date kisi bhi naam se aaye (created_at / createdAt / published_at / date) — pehli valid wali lo */
const pickDate = (b: Blog): string => {
  const r = b as unknown as Record<string, unknown>;
  const v = r.created_at ?? r.createdAt ?? r.published_at ?? r.publishedAt ?? r.date ?? r.updated_at;
  return v == null ? "" : String(v);
};

/* Safe date parse: Supabase "2026-12-03 10:20:30.123+00" (space wala) bhi chale.
   Galat / khali date -> null (NaN kabhi nahi dikhega) */
const toDate = (v: string): Date | null => {
  if (!v) return null;
  const iso = v
    .trim()
    .replace(/^(\d{4}-\d{2}-\d{2}) /, "$1T") // "2026-12-03 10:20" -> "2026-12-03T10:20"
    .replace(/(T[\d:.]+[+-]\d{2})$/, "$1:00") // "...+00" -> "...+00:00"
    .replace(/(T[\d:.]+[+-]\d{2})(\d{2})$/, "$1:$2"); // "...+0530" -> "...+05:30"
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d;
};

/* "03 Dec 2026" jaisa */
const showDate = (v: string) =>
  toDate(v)?.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) ?? "";

const fromBlog = (b: Blog): NewsItem => ({
  slug: b.slug,
  title: b.title,
  img: b.cover_image || PLACEHOLDER,
  href: `/blog/${b.slug}`,
  cat: b.category || "General",
  date: pickDate(b),
});

/**
 * Latest 3 news API (Supabase) se:
 * featured wale pehle, phir naye se purane.
 * API fail / khali ho to purane static articles (homeNewsSlugs).
 */
async function loadNews(limit = 3): Promise<NewsItem[]> {
  try {
    const blogs = await getBlogs();
    const sorted = [...blogs].sort(
      (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false) || (toDate(pickDate(b))?.getTime() ?? 0) - (toDate(pickDate(a))?.getTime() ?? 0),
    );
    if (sorted.length > 0) return sorted.slice(0, limit).map(fromBlog);
  } catch {
    /* neeche static fallback */
  }
  return getArticlesBySlug(homeNewsSlugs) as NewsItem[];
}

/* Header/Hero jaisa font: Switzer */
const sectionFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

/* Label (Adeco "TESTIMONIALS" jaisa): 14px / bold / uppercase / white, kate hue corners
   bg #0295f4 = site ka main brand blue (SectionLabel jaisa) */
function Tag({ children }: { children: string }) {
  return (
    <span
      className="inline-flex items-center bg-[#0295f4] px-[30px] py-3 text-[14px] leading-[1.24] font-bold tracking-[-0.02em] text-white uppercase"
      style={{
        clipPath:
          "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))",
      }}
    >
      {children}
    </span>
  );
}

/* Adeco card (1920px screenshot se naap, sab vw me — har screen pe same ratio):
   patli grey line (hover pe upar moti brand line) → category | date →
   image → bada title (hover pe underline) → Read More ↗ */
function NewsCard({ a }: { a: NewsItem }) {
  return (
    <article
      className={cn(
        "group relative border-t border-[#ECE7DD]",
        // hover: upar 5px brand line, left se bharti hai
        "before:absolute before:-top-px before:left-0 before:h-[clamp(3px,0.26vw,5px)] before:w-full before:origin-left before:scale-x-0 before:bg-brand before:transition-transform before:duration-500 before:ease-out before:content-['']",
        "hover:before:scale-x-100",
      )}
    >
      {/* Category | date: 14px (Adeco jaisa) */}
      <div className="flex h-[57px] items-center justify-between gap-3 px-[30px] text-[14px] leading-[1.24] font-medium tracking-[-0.02em] max-sm:px-[14px]">
        <a href="/insights" className="min-w-0 truncate text-[#027DCD] transition-colors hover:text-brand-dark">
          {a.cat}
        </a>
        {showDate(a.date) && (
          <time dateTime={toDate(a.date)?.toISOString()} className="shrink-0 text-[#A29C90]">
            {showDate(a.date)}
          </time>
        )}
      </div>

      {/* Feature image: 16:9 box (blog covers ka normal ratio) + object-contain
          -> poori image dikhti hai, koi side/upar-neeche se katti nahi */}
      <a href={a.href} className="block aspect-video overflow-hidden bg-[#F1EDE5]">
        <img
          src={a.img}
          alt={a.title}
          loading="lazy"
          className="size-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </a>

      {/* Title: 35.84px / line-height 1 / #000 — max 2 line, baaki "..." */}
      <h3 className="mt-[clamp(20px,2.2vw,30px)] line-clamp-2 text-[clamp(26px,2.8vw,35.84px)] leading-[1] font-bold tracking-[-0.05em] text-[#000000] lg:text-[35.84px]">
        <a href={a.href}>
          {/* underline animation: har line pe left -> right khinchti hai */}
          <span
            className={cn(
              "box-decoration-clone bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat",
              "bg-[length:0%_clamp(2px,0.16vw,3px)] bg-[position:0_92%]",
              "transition-[background-size] duration-500 ease-out group-hover:bg-[length:100%_clamp(2px,0.16vw,3px)]",
            )}
          >
            {a.title}
          </span>
        </a>
      </h3>

      {/* Read More = Adeco "a.more-link" CSS:
          flex row nowrap, items-center, gap 7px, box-border, width 100% (card = 395px), height 24px,
          default black, hover pe brand (var(--primary)), 16px / 600 / line-height 24px / letter-spacing -0.18px,
          text-align start, no underline, transparent bg.
          Hover: wahi ↗ arrow ghoom kar → ban jata hai (rotate 45deg) */}
      <a
        href={a.href}
        className="more-link group/rm mt-[clamp(16px,1.8vw,24px)] box-border flex h-6 w-full flex-row flex-nowrap items-center gap-[7px] bg-transparent text-start text-[16px] leading-6 font-semibold tracking-[-0.18px] text-[#000000] no-underline outline-0 transition-colors duration-300 hover:text-brand"
      >
        <span>Read More</span>
        <span className="inline-flex text-[22px] transition-transform duration-300 ease-out group-hover/rm:rotate-45">
          <ArrowUpRight size={22} strokeWidth={2} />
        </span>
      </a>
    </article>
  );
}

/** Home "News & Insights" — Adeco jaisa, API se latest 3 (server component) */
export default async function News() {
  const items = await loadNews();
  if (items.length === 0) return null;

  return (
    <section id="news" className={cn(sectionFont, "relative z-2 bg-[#FAF9F6] pt-[clamp(72px,9vw,170px)] pb-[clamp(64px,7.5vw,140px)]")}>
      <div className={pageContainer}>
        <div className="text-center">
          <Tag>News &amp; Insights</Tag>
          {/* Title: 80px / leading 1 / #000 (Adeco jaisa) */}
          <h2 className="mt-[clamp(20px,2.6vw,36px)] text-[clamp(40px,6.2vw,80px)] leading-[1] font-bold tracking-[-0.055em] text-[#000000] lg:text-[80px]">
            Read the latest
          </h2>
        </div>

        <div className="mt-[clamp(48px,5vw,96px)] grid grid-cols-1 gap-x-[clamp(16px,1.56vw,30px)] gap-y-14 md:grid-cols-3">
          {items.map((a) => (
            <NewsCard key={a.slug} a={a} />
          ))}
        </div>
      </div>
    </section>
  );
}