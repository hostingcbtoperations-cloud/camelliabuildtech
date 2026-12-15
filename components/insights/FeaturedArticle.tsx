import type { FeaturedArticle as Featured } from "@/types/content";
import { ArrowUpRight, ClockIcon, UserIcon } from "@/components/ui/Icons";
import { ReadLink } from "./ReadLink";

export default function FeaturedArticle({ article: a }: { article: Featured }) {
  return (
    <article className="group mb-[72px] grid grid-cols-[1.15fr_1fr] border border-line bg-[#FAF9F6] shadow-[0_10px_30px_rgba(15,20,35,0.05)] max-md:mb-14 max-md:grid-cols-1">
      <a href={a.href} className="block min-h-[360px] overflow-hidden bg-[#eef2f6] max-md:aspect-video max-md:min-h-0">
        <img src={a.img} alt={a.title} className="size-full object-cover transition-transform duration-600 group-hover:scale-[1.04]" />
      </a>

      <div className="flex flex-col px-[30px] pt-7 pb-6 max-xs:px-[18px] max-xs:pt-[22px] max-xs:pb-[18px]">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="bg-brand px-2.5 py-[5px] font-bold text-white">Featured Insight</span>
          <span className="font-bold text-brand">{a.cat}</span>
          <i className="size-1 rounded-full bg-faint" />
        </div>

        <span className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-medium text-subtle">
          <ClockIcon />
          {a.readTime}
        </span>

        <h2 className="mt-3.5 text-[clamp(24px,2.4vw,32px)] leading-[1.22] font-extrabold tracking-[-0.05em] text-ink">
          <a href={a.href} className="hover:text-brand">
            {a.title}
          </a>
        </h2>
        <p className="mt-[18px] text-sm leading-[1.65] font-medium text-copy">{a.excerpt}</p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line-soft pt-[22px] max-xs:flex-col max-xs:items-start">
          <span className="inline-flex items-center gap-2.5 text-xs font-semibold text-menu">
            <span className="grid size-7 place-items-center bg-[#eef2f6] text-copy-soft">
              <UserIcon />
            </span>
            {a.author}
          </span>
          <ReadLink href={a.href}>
            Read Article <ArrowUpRight size={13} strokeWidth={2.2} />
          </ReadLink>
        </div>
      </div>
    </article>
  );
}
