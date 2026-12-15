import type { CategoryService } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHead from "../shared/SectionHead";

export default function Projects({ data }: { data: CategoryService["projects"] }) {
  return (
    <section className="relative z-2 bg-[#FAF9F6] pt-[120px] pb-28 max-md:py-20">
      <div className={pageContainer}>
        <SectionHead title={data.title} align="center" />
        <div className="mt-10 grid grid-cols-3 gap-6 max-md:grid-cols-2 max-xs:grid-cols-1">
          {data.items.map((p) => (
            <a key={p.title} href={p.href} className="group relative block h-[340px] overflow-hidden bg-slate-200 max-xs:h-[280px]">
              <img src={p.image} alt={p.title} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,rgba(4,10,20,0.85),transparent)]" />
              {/* div (span nahi): SectionLabel andar <div> deta hai — span ke andar div galat HTML hai */}
              <div className="absolute inset-x-7 bottom-7">
                {/* tag: COMMON SectionLabel — 29px / padding 0 20px 2px / 14px 600 uppercase / 10px kate kone.
                    mb-0: label ka 30px neeche margin hataya (title ka gap mt-3 se).
                    animate={false}: card me fade-in nahi, seedha dikhe */}
                <SectionLabel className="mb-0" animate={false}>
                  {p.tag}
                </SectionLabel>
                {/* title: font-weight 700 */}
                <span className="mt-3 block text-2xl leading-[1.15] font-bold tracking-[-0.04em] text-white">{p.title}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}