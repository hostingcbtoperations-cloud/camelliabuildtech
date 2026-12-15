import type { ReactNode } from "react";
import type { CapabilityIcon, CategoryService } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";
import { ArrowUpRight } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import SectionHead from "@/components/services/shared/SectionHead";
 
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const icons: Record<CapabilityIcon, ReactNode> = {
  building: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M9 21v-4h6v4M8.5 7.5h2M13.5 7.5h2M8.5 11.5h2M13.5 11.5h2" />
    </>
  ),
  cubes: (
    <>
      <path d="M12 2.5 16 4.8v4.6L12 11.7 8 9.4V4.8z" />
      <path d="M7.5 10.5l4 2.3v4.6l-4 2.3-4-2.3v-4.6zM16.5 10.5l4 2.3v4.6l-4 2.3-4-2.3v-4.6z" />
    </>
  ),
  chip: (
    <>
      <rect x="5" y="5" width="14" height="14" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
    </>
  ),
  scan: <path d="M4 9V5h4M16 5h4v4M20 15v4h-4M8 19H4v-4" />,
  compass: (
    <>
      <circle cx="12" cy="5" r="2" />
      <path d="M11 7 6 20M13 7l5 13M8 15h8" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
};

/** Child services ke cards (icon + title + text + image, hover pe "Learn More") */
export default function Capabilities({ data }: { data: CategoryService["capabilities"] }) {
  const two = data.items.length === 2;
  return (
    <section className="relative z-2 bg-[#f5f5f5] pt-[104px] pb-28 max-md:py-20">
      <div className={pageContainer}>
        <SectionHead tag={data.tag} title={data.title} align="center" />

        {/* 3 cards = poori width; 2 cards = beech me (420px each) */}
        <div
          className={cn(
            "mt-[70px] grid gap-y-20 max-xs:grid-cols-1",
            two ? "mx-auto max-w-[880px] grid-cols-2 gap-x-10 max-md:gap-x-6" : "grid-cols-3 gap-x-[50px] max-lg:gap-x-6 max-md:grid-cols-2",
          )}
        >
          {data.items.map((c) => (
            <article key={c.title} className="group relative flex flex-col border border-slate-100 bg-[#FAF9F6]">
              <span className="absolute -top-11 left-9 grid size-[82px] place-items-center bg-brand text-white clip-corner-14">
                <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true" {...stroke}>
                  {icons[c.icon]}
                </svg>
              </span>

              <div className={cn("px-9 pt-[80px] max-lg:h-auto max-lg:pb-8", two ? "min-h-[280px] pb-10" : "h-[340px]")}>
                <h3 className={cn("border-b border-slate-200 pb-6 leading-[1.1] font-black tracking-[-0.05em] text-slate-900 max-lg:text-[26px]", two ? "text-[26px]" : "text-[30px]")}>
                  <a href={c.href} className="transition-colors hover:text-brand">
                    {c.title}
                  </a>
                </h3>
                <p className="mt-6 text-[15px] leading-[1.6] text-slate-600">{c.text}</p>
              </div>

              <a href={c.href} className={cn("relative block overflow-hidden max-md:h-[260px]", two ? "h-[322px]" : "h-[330px]")}>
                <img src={c.image} alt={c.title} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 grid place-items-center bg-black/0 transition-colors duration-300 group-hover:bg-black/25">
                  <span className="flex h-12 translate-y-3 items-stretch border border-white/30 bg-ink-deep/85 text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="flex items-center px-7 text-base font-bold">Learn More</span>
                    <span className="grid w-14 place-items-center border-l border-white/30">
                      <ArrowUpRight size={14} strokeWidth={2} />
                    </span>
                  </span>
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
