import type { RenderingService } from "@/lib/content/services/types";
import { cn } from "@/lib/utils";
import { pageContainer } from "@/components/ui/container";
import type { Crumb } from "@/components/ui/PageHero";

/** Lamba dark hero (720px) + subtitle + breadcrumb */
export default function RenderingHero({ hero, crumbs }: { hero: RenderingService["hero"]; crumbs: Crumb[] }) {
  return (
    <section className="relative h-[720px] overflow-hidden bg-[#05080d] pt-(--header-h) text-white max-md:h-auto max-md:min-h-[560px] max-md:pb-24">
      <div style={{ backgroundImage: `url('${hero.image}')` }} className="absolute inset-0 bg-cover bg-center" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(3,6,12,0.8),rgba(3,6,12,0.45)_60%,rgba(3,6,12,0.3)),linear-gradient(to_top,rgba(4,30,60,0.75),transparent_45%)]" />

      <div className={cn(pageContainer, "relative h-full")}>
        <h1 className="max-w-[900px] pt-[84px] text-[72px] leading-[1.06] font-black tracking-[-0.05em] max-md:text-[48px] max-xs:pt-16 max-xs:text-[36px]">
          {hero.title}
        </h1>
        <p className="mt-[22px] max-w-[640px] text-lg leading-[1.63] text-white/90 max-xs:text-base">{hero.subtitle}</p>

        <nav aria-label="Breadcrumb" className="absolute bottom-0 left-0 max-md:static max-md:mt-10">
          <ol className="flex h-11 items-center gap-3 bg-[#FAF9F6] px-6 text-sm font-medium text-slate-600 [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,0_100%)] max-md:inline-flex">
            {crumbs.map((c, i) => (
              <li key={c.href} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-brand" />}
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="text-slate-600">
                    {c.label}
                  </span>
                ) : (
                  <a href={c.href} className="font-bold text-slate-900 hover:text-brand">
                    {c.label}
                  </a>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
