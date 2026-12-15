import type { RenderingService } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";
import SplitReveal from "@/components/ui/SplitReveal";

function Track({ items, hidden }: { items: RenderingService["showcase"]["items"]; hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 gap-5 pr-5">
      {items.map((it) => (
        <figure key={it.title} className="relative h-[320px] w-[340px] shrink-0 overflow-hidden bg-slate-800 max-xs:h-[260px] max-xs:w-[260px]">
          <img src={it.image} alt={hidden ? "" : it.title} loading="lazy" className="size-full object-cover" />
          <span className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,rgba(0,0,0,0.75),transparent)]" />
          <figcaption className="absolute right-7 bottom-8 left-7 text-[28px] leading-[1.15] font-black tracking-[-0.05em] text-white">{it.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** "We create 3D renders..." + cards ki chalti hui patti (hover pe rukti hai) */
export default function Showcase({ data }: { data: RenderingService["showcase"] }) {
  return (
    <section className="relative z-2 overflow-hidden border-t border-slate-100 bg-[#FAF9F6] pt-[97px] pb-[49px] max-md:pt-16">
      <div className={pageContainer}>
        <SplitReveal
          text={data.title}
          className="mx-auto max-w-[760px] text-center text-[52px] leading-[1.1] font-black tracking-[-0.05em] text-slate-900 max-md:text-[38px] max-xs:text-[30px]"
        />
      </div>
      <div className="mt-[130px] flex w-max animate-[marquee_45s_linear_infinite] hover:[animation-play-state:paused] max-md:mt-14">
        <Track items={data.items} />
        <Track items={data.items} hidden />
      </div>
    </section>
  );
}
