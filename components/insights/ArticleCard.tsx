import type { Article } from "@/types/content";
import { formatDate } from "@/lib/utils";
import { ArrowUpRight } from "@/components/ui/Icons";
import { ReadLink } from "./ReadLink";

interface ArticleCardProps {
  article: Article;
  onCategoryClick?: (category: string) => void;
}

export default function ArticleCard({ article: a, onCategoryClick }: ArticleCardProps) {
  return (
    <article className="group flex flex-col border-t-2 border-line-2 pt-2.5 transition-colors duration-300 hover:border-brand">
      <div className="mb-3 flex items-center justify-between gap-3 text-xs">
        <button type="button" onClick={() => onCategoryClick?.(a.cat)} className="text-left font-bold text-brand hover:underline">
          {a.cat}
        </button>
        <time dateTime={a.date} className="shrink-0 font-medium text-subtle">
          {formatDate(a.date)}
        </time>
      </div>

      <a href={a.href} className="block aspect-[713/374] overflow-hidden border border-line-2 bg-[#eef2f6]">
        <img src={a.img} alt={a.title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
      </a>

      <h3 className="mt-[18px] text-[21px] leading-[1.25] font-extrabold tracking-[-0.05em] text-ink max-xs:text-xl">
        <a href={a.href} className="hover:text-brand">
          {a.title}
        </a>
      </h3>
      <p className="mt-2.5 text-[13px] leading-[1.6] font-medium text-copy-soft">{a.excerpt}</p>

      {/* Read More hamesha card ke bottom pe */}
      <ReadLink href={a.href} className="mt-auto self-start pt-[22px]">
        Read More <ArrowUpRight size={13} strokeWidth={2.2} />
      </ReadLink>
    </article>
  );
}
