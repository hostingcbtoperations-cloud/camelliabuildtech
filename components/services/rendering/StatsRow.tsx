import type { Stat } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";

export default function StatsRow({ stats }: { stats: Stat[] }) {
  return (
    <section className="relative z-2 bg-[#FAF9F6] pt-16 pb-[108px] max-md:pb-16">
      <div className={pageContainer}>
        <div className="grid grid-cols-4 border-t border-slate-100 pt-10 max-md:grid-cols-2 max-md:gap-y-10">
          {stats.map((s, i) => (
            <div key={s.label} className={i > 0 ? "border-l border-slate-100 pl-[33px] max-md:odd:border-l-0 max-md:odd:pl-0" : ""}>
              <p className="text-[56px] leading-none font-black tracking-[-0.05em] text-brand max-xs:text-[44px]">
                {s.value}
                <span className="font-semibold text-slate-900">+</span>
              </p>
              <p className="mt-3 text-[13px] font-bold tracking-[0.12em] text-slate-600 uppercase">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
