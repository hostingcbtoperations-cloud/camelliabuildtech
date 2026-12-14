import { cn } from "@/lib/utils";
import { ArrowUpRight } from "@/components/ui/Icons";

/* -------------------------------------------------------------------------- */
/*  Adeco blog card (home News + Insights page dono me same)                  */
/*  1px grey line (hover: 1px brand line left se) → category | CREATED date   */
/*  → image → title (hover: underline khinchti hai) → Read More ↗             */
/*  Sizes Adeco DevTools se:                                                  */
/*   category 14px #027DCD | date 14px #8D8D8D                                 */
/*   title 35.84px / line-height 1 / #000, margin 20px 0                       */
/*   Read More 16px / 600 / #000                                               */
/* -------------------------------------------------------------------------- */

export interface BlogCardData {
  slug: string;
  title: string;
  img: string;
  href: string;
  cat: string;
  date: string; // ISO — hamesha created_at (updated_at nahi)
}

/* Created date UTC me format: "2026-10-21T00:00:00+00:00" har timezone me
   "October 21, 2026" hi dikhega (ek din aage/peeche nahi) */
const formatCreated = (iso: string) => {
  const d = new Date(iso);
  if (Number.isNaN(+d)) return "";
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
};

export default function BlogCard({ a, onCategoryClick }: { a: BlogCardData; onCategoryClick?: (cat: string) => void }) {
  return (
    <article
      className={cn(
        "group relative border-t border-[#e5e5e5]", // 1px border
        // hover: 1px brand line left se bharti hai
        "before:absolute before:-top-px before:left-0 before:h-px before:w-full before:origin-left before:scale-x-0 before:bg-brand before:transition-transform before:duration-500 before:ease-out before:content-['']",
        "hover:before:scale-x-100",
      )}
    >
      {/* Meta row: category (left) | created date (right) — 14px */}
      <div className="flex h-[57px] items-center justify-between gap-3 px-[30px] text-[14px] leading-[1.24] font-medium tracking-[-0.02em] max-sm:px-[14px]">
        {onCategoryClick ? (
          <button
            type="button"
            onClick={() => onCategoryClick(a.cat)}
            className="min-w-0 truncate text-left text-[#027DCD] transition-colors hover:text-brand-dark"
          >
            {a.cat}
          </button>
        ) : (
          <a
            href={`/insights?category=${encodeURIComponent(a.cat)}`}
            className="min-w-0 truncate text-[#027DCD] transition-colors hover:text-brand-dark"
          >
            {a.cat}
          </a>
        )}
        <time dateTime={a.date} className="shrink-0 text-[#8D8D8D]">
          {formatCreated(a.date)}
        </time>
      </div>

      <a href={a.href} className="block aspect-[1.59] overflow-hidden bg-[#eef2f6]">
        <img
          src={a.img}
          alt={a.title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </a>

      {/* Title: 35.84px / line-height 1 / #000, margin 20px 0, max 2 line.
          Underline SIRF title text pe hover se, har line ke neeche left -> right */}
      <h3
        title={a.title}
        className="my-[20px] line-clamp-2 text-[clamp(26px,2.8vw,35.84px)] leading-[1] font-bold tracking-[-0.05em] text-[#000000] lg:text-[35.84px]"
      >
        <a
          href={a.href}
          className={cn(
            "box-decoration-clone bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat pb-[0.04em]",
            "bg-[length:0%_2px] bg-[position:0_100%]",
            "transition-[background-size] duration-500 ease-out hover:bg-[length:100%_2px] focus-visible:bg-[length:100%_2px]",
          )}
        >
          {a.title}
        </a>
      </h3>

      {/* Read More: 16px / 600 / line-height 1.5 / #000 */}
      <a
        href={a.href}
        className="inline-flex items-center gap-[0.55em] text-[16px] leading-[1.5] font-semibold tracking-[-0.02em] text-[#000000] transition-[gap,color] hover:gap-[0.8em] hover:text-brand"
      >
        <span>Read More</span>
        <ArrowUpRight size={16} strokeWidth={2} />
      </a>
    </article>
  );
}