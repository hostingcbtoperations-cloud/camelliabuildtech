import type { CategoryService } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";
import { ArrowUpRight } from "@/components/ui/Icons";
import SectionHead from "@/components/services/shared/SectionHead";
 
/** "Sample Deliverables" — dark image card + title/text + "Inspect" link */
export default function Deliverables({ data }: { data: NonNullable<CategoryService["deliverables"]> }) {
  return (
    <section className="relative z-2 bg-slate-50 pt-24 pb-[100px] max-md:py-20">
      <div className={pageContainer}>
        <SectionHead tag={data.tag} title={data.title} align="center" />
        <p className="mx-auto mt-5 max-w-[680px] text-center text-base leading-[1.65] text-slate-600">{data.text}</p>

        <div className="mt-14 grid grid-cols-3 gap-6 max-md:grid-cols-2 max-xs:grid-cols-1">
          {data.items.map((d:any) => (
            <article key={d.title} className="group flex flex-col border border-slate-200 bg-[#FAF9F6]">
              <a href={d.href} className="relative block h-[300px] overflow-hidden bg-[#1a1f2e] p-2 max-xs:h-[240px]">
                <img src={d.image} alt={d.title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                <span className="absolute top-4 left-4 bg-[#1a1f2e]/90 px-2.5 py-1.5 text-[10px] font-bold tracking-[0.08em] text-sky uppercase">{d.tag}</span>
              </a>
              <div className="flex flex-1 flex-col px-6 pt-6 pb-5">
                <h3 className="text-lg font-bold tracking-[-0.02em] text-slate-900">{d.title}</h3>
                <p className="mt-2 text-[13px] leading-[1.55] text-slate-500">{d.text}</p>
                <a
                  href={d.href}
                  className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-bold text-brand transition-colors hover:text-brand-dark max-md:mt-5"
                >
                  {d.linkLabel}
                  <ArrowUpRight size={12} strokeWidth={2} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
