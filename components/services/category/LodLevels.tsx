import type { CategoryService } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHead from "../shared/SectionHead";

export default function LodLevels({ data }: { data: NonNullable<CategoryService["lod"]> }) {
  const n = data.items.length;

  return (
    <section className="relative z-2 overflow-hidden bg-[#f5f5f5] pt-28 pb-[120px] max-md:py-20">
      <div className={pageContainer}>
        <SectionHead tag={data.tag} title={data.title} align="center" />
        <p className="mx-auto mt-5 max-w-[760px] text-center text-lg leading-[1.6] text-slate-600 max-xs:text-base">{data.text}</p>

        {/* Sab cards EK LINE me.
            Desktop (lg+): poori width me fit.
            Tablet/Mobile: same line, side-swipe (scroll-snap), scrollbar chhupa hua. */}
        <div
          className={[
            "mt-20 flex items-center max-md:mt-12",
            "max-lg:-mx-5 max-lg:snap-x max-lg:snap-mandatory max-lg:overflow-x-auto max-lg:px-5 max-lg:pb-6 max-lg:pt-2",
            "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          ].join(" ")}
        >
          {data.items.map((l, i) => (
            <div key={l.level} className="contents">
              {/* Card */}
              <article className="group relative flex min-w-0 flex-1 basis-0 flex-col items-center bg-[#FAF9F6] p-5 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.35)] max-lg:w-[230px] max-lg:flex-none max-lg:snap-center max-xs:w-[72vw]">
                {/* Upar brand line: hover pe left se bharti hai */}
                <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />

             
                {/* Image */}
                <div className="aspect-square w-full overflow-hidden border border-slate-100 bg-slate-50 p-2">
                  <img
                    src={l.image}
                    alt={`${l.title} (${l.level})`}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* LOD badge: COMMON SectionLabel — 29px / padding 0 20px 2px / 14px 600 uppercase / 10px kate kone.
                    align center: card ke beech. mt-5: image se gap. mb-0: label ka 30px margin hataya.
                    animate={false}: har card me fade-in nahi, seedha dikhe */}
                <SectionLabel align="center" animate={false} className="mt-5 mb-0">
                  {l.level}
                </SectionLabel>

                {/* Title: fixed 2-line height -> sab cards barabar */}
                <h3 className=" flex min-h-[2.9em] items-center justify-center text-[15px] leading-[1.45] font-bold tracking-[-0.02em] text-slate-900 lg:text-base">
                  {l.title}
                </h3>
              </article>

              {/* Arrow: har do card ke beech (last ke baad nahi) */}
              {i < n - 1 && (
                <div className="relative flex w-12 shrink-0 items-center justify-center self-stretch max-xl:w-9 max-lg:w-12" aria-hidden="true">
                  {/* Dashed connector line */}
                  <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-brand/30" />
                  {/* Gol arrow */}
                  <span className="relative flex size-9 items-center justify-center rounded-full bg-brand text-white shadow-[0_8px_18px_-6px_rgba(0,0,0,0.35)] ring-4 ring-[#f5f5f5] max-xl:size-7">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.75} strokeLinecap="round" strokeLinejoin="round" className="size-4 max-xl:size-3.5">
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile/tablet pe swipe hint */}
        <p className="mt-2 hidden items-center justify-center gap-2 text-xs font-semibold tracking-[0.08em] text-slate-400 uppercase max-lg:flex">
          Swipe
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
          </svg>
        </p>
      </div>
    </section>
  );
}