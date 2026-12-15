import type { ReactNode } from "react";
import type { CategoryService } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";
import { SectionTag } from "@/components/ui/SectionTag";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { MultiLine } from "@/components/ui/MultiLine";

const HardHat = () => (
  <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z" />
    <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5M4 15v-3a6 6 0 0 1 6-6M14 6a6 6 0 0 1 6 6v3" />
  </svg>
);
const Building = () => (
  <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="2" width="16" height="20" rx="2" />
    <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
  </svg>
);
const Emblem = () => (
  <svg viewBox="0 0 40 40" width="50" height="50" aria-hidden="true">
    <path d="M20 3 35 11.5v17L20 37 5 28.5v-17z" fill="none" stroke="#fff" strokeWidth="3" />
    <path d="M20 12a8 8 0 1 0 6.9 12" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
    <circle cx="20" cy="20" r="2.6" fill="#fff" />
  </svg>
);

export default function CategoryIntro({ intro }: { intro: CategoryService["intro"] }) {
  const [s1, s2] = intro.stats;
  return (
    <section className="relative z-2 bg-[#FAF9F6] pt-24 pb-[136px] max-md:pt-20 max-md:pb-20">
      <div className={pageContainer}>
        <SectionTag>{intro.tag}</SectionTag>
        <h2 className="mt-7 text-[68px] leading-[0.94] font-black tracking-[-0.05em] text-slate-900 max-md:text-[48px] max-md:leading-[1.05] max-xs:text-[36px]">
          {/* content me "\n" = design wali line break */}
          <MultiLine lines={intro.title.split("\n")} />
        </h2>

        {/* image (731px) | text + button;  stats boxes image ke neeche-right overlap karte hain */}
        <div className="relative mt-[62px] grid grid-cols-[731px_1fr] gap-x-5 max-lg:grid-cols-[1fr_1fr] max-md:grid-cols-1 max-md:gap-y-8">
          <div>
            <img src={intro.image} alt="" className="h-[580px] w-full object-cover max-md:h-[380px]" />
            <p className="mt-10 max-w-[300px] text-base leading-[29px] font-bold text-slate-900 max-lg:max-w-[420px]">{intro.note}</p>
          </div>

          <div className="pt-3.5 max-md:pt-0">
            <p className="max-w-[440px] text-base leading-[1.7] text-slate-600">{intro.text}</p>
            {/* common outline Button (white bg pe black outline, same hover animation) */}
            <Button href={intro.button.href} variant="outline" className="mt-5">
              {intro.button.label}
            </Button>
          </div>

          <div className="absolute top-[438px] right-0 grid h-[309px] w-[580px] grid-cols-2 max-lg:static max-lg:col-span-full max-lg:mt-4 max-lg:w-full max-xs:h-auto max-xs:grid-cols-1">
            <StatBox icon={<HardHat />} stat={s1} className="bg-[#d2deea] text-slate-900" />
            <StatBox icon={<Building />} stat={s2} className="bg-brand text-white" extra={<Emblem />} />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatBox({ icon, stat, className, extra }: { icon: ReactNode; stat: { value: string; label: string }; className: string; extra?: ReactNode }) {
  return (
    <div className={cn("relative flex flex-col justify-between px-11 pt-14 pb-11 max-xs:min-h-[240px] max-xs:px-8", className)}>
      <span>{icon}</span>
      {extra && <span className="absolute top-7 right-7">{extra}</span>}
      <div>
        <p className="text-[64px] leading-none font-black tracking-[-0.05em]">{stat.value}</p>
        <p className="mt-3 text-sm font-medium">{stat.label}</p>
      </div>
    </div>
  );
}