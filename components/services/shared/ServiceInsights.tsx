import { getArticlesBySlug } from "@/lib/content/articles";
import { getBlogs, type Blog } from "@/lib/api/blogs";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "@/components/ui/Icons";
import { pageContainer } from "@/components/ui/container";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";

/** Card ko sirf itna chahiye — API blog aur purana static Article dono fit hote hain */
export interface CardArticle {
  slug: string;
  title: string;
  excerpt: string;
  img: string;
  href: string;
  cat: string;
  date: string;
  readTime?: string;
}

const PLACEHOLDER = "/images/blog-placeholder.webp";

/* API ki date kisi bhi naam se aaye (created_at / createdAt / published_at / date) */
const pickDate = (b: Blog): string => {
  const r = b as unknown as Record<string, unknown>;
  const v = r.created_at ?? r.createdAt ?? r.published_at ?? r.publishedAt ?? r.date ?? r.updated_at;
  return v == null ? "" : String(v);
};

/* Safe date parse (Supabase "2026-12-03 10:20:30+00" bhi) — galat date -> null, NaN kabhi nahi */
const toDate = (v: string): Date | null => {
  if (!v) return null;
  const iso = v
    .trim()
    .replace(/^(\d{4}-\d{2}-\d{2}) /, "$1T")
    .replace(/(T[\d:.]+[+-]\d{2})$/, "$1:00")
    .replace(/(T[\d:.]+[+-]\d{2})(\d{2})$/, "$1:$2");
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d;
};

/* "03 Dec 2026" jaisa */
const showDate = (v: string) =>
  toDate(v)?.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) ?? "";

/** Supabase blog -> card */
const fromBlog = (b: Blog): CardArticle => ({
  slug: b.slug,
  title: b.title,
  excerpt: b.excerpt ?? "",
  img: b.cover_image || PLACEHOLDER,
  href: `/blog/${b.slug}`,
  cat: b.category || "General",
  date: pickDate(b),
  readTime: b.read_time != null ? String(b.read_time) : undefined,
});

/* "Architectural CAD Drafting Services" -> "architectural-cad-drafting-services" (URL slug jaisa) */
const slugify = (v: string) =>
  v
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/* "-services" / "-solutions" hata ke compare -> "architectural-bim" == "architectural-bim-services" */
const baseKey = (v: string) => slugify(v).replace(/-(services?|solutions?)$/, "");

/* `-a-b-` jaisa wrap, taaki sirf POORE shabd match hon ("bim" != "bimx") */
const wrap = (k: string) => `-${k}-`;

/**
 * Blog ki category is service page se kitni match karti hai (0 = bilkul nahi):
 *  3  exact            "Scan to BIM Services"  <->  /services/scan-to-bim
 *  2  parent category  blog "BIM Services"     ->   /services/architectural-bim-services
 *  1  child category   blog "Scan to BIM"      ->   /services/bim-services (parent page)
 */
const matchScore = (blogCat: string | null | undefined, service: string): number => {
  if (!blogCat || !service) return 0;
  const cat = baseKey(blogCat);
  const svc = baseKey(service);
  if (!cat || !svc) return 0;
  if (cat === svc) return 3;
  if (wrap(svc).includes(wrap(cat))) return 2;
  if (wrap(cat).includes(wrap(svc))) return 1;
  return 0;
};

const isDev = process.env.NODE_ENV !== "production";

/**
 * Articles API se:
 * A) `category` / `categories` diya ho (service page) -> SIRF matching category ke blogs
 *    sirf EXACT category ke blogs (latest pehle). Exact ek bhi na ho -> parent/child category ke.
 *    Kuch bhi na mile -> section nahi dikhega.
 *    `categories` (content me likhe exact naam) -> slug se match na ho tab bhi yahi chalega.
 * B) dono na ho -> purana tareeka: articleSlugs, phir latest blogs se 3 poore
 * C) API fail ho to purane static articles (getArticlesBySlug)
 */
async function loadArticles(
  articleSlugs: string[],
  category?: string,
  categories: string[] = [],
  limit = 3,
): Promise<CardArticle[]> {
  try {
    const blogs = (await getBlogs()).filter((b) => (b as { published?: boolean }).published !== false);
    const latest = [...blogs].sort((a, b) => (toDate(pickDate(b))?.getTime() ?? 0) - (toDate(pickDate(a))?.getTime() ?? 0));

    // A) Tag / category wise filter — dusri category ke blogs bilkul nahi
    if (category || categories.length) {
      const wanted = new Set(categories.map(baseKey).filter(Boolean));
      const scored = latest
        .map((b, order) => {
          const fromList = b.category && wanted.has(baseKey(b.category)) ? 3 : 0;
          return { b, order, score: Math.max(fromList, category ? matchScore(b.category, category) : 0) };
        })
        .filter((x) => x.score > 0)
        .sort((x, y) => y.score - x.score || x.order - y.order);

      // Sirf usi service ki category ke blogs (exact). Parent / child category ("BIM Services")
      // sirf tab, jab is service ka ek bhi blog na ho — mix kabhi nahi hoga.
      const exact = scored.filter((x) => x.score === 3);
      const use = exact.length ? exact : scored;

      if (isDev) {
        console.log(
          `[SERVICE INSIGHTS] page="${category ?? ""}" key="${category ? baseKey(category) : ""}" ` +
            `blogs=${blogs.length} exact=${exact.length} related=${scored.length - exact.length} showing=${Math.min(use.length, limit)}`,
        );
        if (scored.length === 0) {
          const cats = [...new Set(blogs.map((b) => b.category || "(none)"))];
          console.log(`[SERVICE INSIGHTS] no match. Blog categories in API: ${cats.join(" | ")}`);
        }
      }
      return use.slice(0, limit).map((x) => fromBlog(x.b));
    }

    const bySlug = new Map(latest.map((b) => [b.slug, b]));
    const picked: Blog[] = [];

    for (const s of articleSlugs) {
      if (picked.length >= limit) break;
      const b = bySlug.get(s);
      if (b && !picked.includes(b)) picked.push(b);
    }
    const cats = new Set(picked.map((b) => b.category || "General"));
    for (const b of latest) {
      if (picked.length >= limit) break;
      if (!picked.includes(b) && (cats.size === 0 || cats.has(b.category || "General"))) picked.push(b);
    }
    for (const b of latest) {
      if (picked.length >= limit) break;
      if (!picked.includes(b)) picked.push(b);
    }
    if (picked.length > 0) return picked.slice(0, limit).map(fromBlog);
  } catch (e) {
    /* API band / error — neeche static fallback */
    if (isDev) console.error("[SERVICE INSIGHTS] getBlogs failed", e instanceof Error ? e.message : e);
  }
  return getArticlesBySlug(articleSlugs) as CardArticle[];
}

/* Home "News & Insights" wala SAME card (Adeco jaisa):
   patli grey line (hover pe upar moti brand line) → category | date →
   image → bada title (hover pe underline) → Read More ↗ */
const cardFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

export function ServiceArticleCard({ article: a }: { article: CardArticle }) {
  const date = showDate(a.date);
  // read time: "5" -> "5 min read"; "5 min" jaisa pehle se likha ho to waisa hi
  const readTime = a.readTime ? (/^\d+$/.test(a.readTime.trim()) ? `${a.readTime.trim()} min read` : a.readTime) : "";
  return (
    <article
      className={cn(
        cardFont,
        // flex-col: Read More hamesha card ke neeche, teeno cards me ek line pe
        "group relative flex h-full flex-col border-t border-[#e5e5e5]",
        // hover: upar 5px brand line, left se bharti hai
        "before:absolute before:-top-px before:left-0 before:h-[clamp(3px,0.26vw,5px)] before:w-full before:origin-left before:scale-x-0 before:bg-brand before:transition-transform before:duration-500 before:ease-out before:content-['']",
        "hover:before:scale-x-100",
      )}
    >
      {/* Feature image: 16:9 + object-contain -> poori image, koi katti nahi */}
      <a href={a.href} className="block aspect-video overflow-hidden bg-[#eef2f6]">
        <img
          src={a.img}
          alt={a.title}
          loading="lazy"
          className="size-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </a>

      {/* [Category TAG]  date • read time — image ke neeche, MAIN TITLE ke upar */}
      <div className="mt-[clamp(20px,2.2vw,30px)] flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] leading-[1.24] font-medium tracking-[-0.02em]">
        <a
          href="/insights"
          className="min-w-0 truncate bg-[#027DCD] px-4 py-2 text-[12px] leading-none font-bold tracking-[-0.01em] text-white uppercase transition-colors hover:bg-brand"
          // TESTIMONIALS label jaisa cut: upar-right aur neeche-left dono kone kate
          style={{ clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))" }}
        >
          {a.cat}
        </a>
        {(date || readTime) && (
          <span className="flex shrink-0 items-center gap-2 text-[#8d8d8d]">
            {date && <time dateTime={toDate(a.date)?.toISOString()}>{date}</time>}
            {date && readTime && <span aria-hidden="true">•</span>}
            {readTime && <span>{readTime}</span>}
          </span>
        )}
      </div>

      {/* Title: 35.84px / #000 — MAX 2 line, phir "..."
          leading 1.1 + pb 0.12em: 2nd line ke g / y / p ka neeche wala hissa nahi katega,
          aur 3rd line ka upar wala hissa bhi nahi jhaankega */}
      <h3 className="mt-[clamp(14px,1.2vw,20px)] line-clamp-2 pb-[0.12em] text-[clamp(26px,2.8vw,35.84px)] leading-[1.1] font-bold tracking-[-0.05em] break-words text-[#000000] lg:text-[35.84px]">
        <a href={a.href}>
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

      {/* Read More: default black, hover pe brand; arrow ↗ hover pe → ghoomta hai.
          mt-auto: title chhota ho ya bada, Read More sab cards me same line pe */}
      <a
        href={a.href}
        className="more-link group/rm mt-auto box-border flex h-auto w-full flex-row flex-nowrap items-center gap-[7px] bg-transparent pt-[clamp(16px,1.8vw,24px)] text-start text-[16px] leading-6 font-semibold tracking-[-0.18px] text-[#000000] no-underline outline-0 transition-colors duration-300 hover:text-brand"
      >
        <span>Read More</span>
        <span className="inline-flex text-[22px] transition-transform duration-300 ease-out group-hover/rm:rotate-45">
          <ArrowUpRight size={22} strokeWidth={2} />
        </span>
      </a>
    </article>
  );
}

interface ServiceInsightsProps {
  tag: string;
  title: string;
  text: string;
  articleSlugs: string[];
  /** Optional: content me exact blog category naam, jaise ["Scan to BIM Services", "Point Cloud"]
      — slug se match na ho tab bhi ye blogs aayenge */
  categories?: string[];
  /** Service ka slug ya naam, jaise "architectural-bim-services" — isi category ke blogs pehle dikhenge */
  category?: string;
}

/** "Insights" section — API se 3 article cards + Explore button (server component) */
export default async function ServiceInsights({ tag, title, text, articleSlugs, category, categories }: ServiceInsightsProps) {
  const articles = await loadArticles(articleSlugs ?? [], category, categories ?? []);
  if (articles.length === 0) return null;

  return (
    <section className="relative z-2 bg-[#FAF9F6] py-24 max-md:py-20">
      <div className={pageContainer}>
        {/* Header: common SectionLabel (Testimonials / How We Work jaisa) + bada title + text */}
        <div className={cn(cardFont, "text-center")}>
          {/* label ko beech me laane ke liye flex wrapper */}
          <div className="flex justify-center">
            <SectionLabel>{tag}</SectionLabel>
          </div>
          <h2 className="m-0 text-[clamp(40px,6.2vw,80px)] leading-[1] font-bold tracking-[-0.055em] text-[#000000] lg:text-[80px]">
            {title}
          </h2>
          {text && (
            <p className="mx-auto mt-[clamp(16px,1.6vw,26px)] max-w-[720px] text-[clamp(16px,1.2vw,20px)] leading-[1.6] tracking-[-0.02em] text-[#454545]">
              {text}
            </p>
          )}
        </div>
        {/* Hamesha 3 column — 1 ya 2 blog hon tab bhi card ka size wahi rahega */}
        <div className="mt-16 grid grid-cols-1 gap-x-[clamp(16px,1.56vw,30px)] gap-y-14 md:grid-cols-3">
          {articles.map((a, i) => (
            <ServiceArticleCard key={`${a.slug}-${i}`} article={a} />
          ))}
        </div>
        {/* common Button (outline: white bg pe black border + black text, hover pe fill + arrow animation) */}
        <div className="mt-12 flex justify-center">
          <Button href="/insights" variant="outline">
            Explore All News & Insights Hub
          </Button>
        </div>
      </div>
    </section>
  );
}