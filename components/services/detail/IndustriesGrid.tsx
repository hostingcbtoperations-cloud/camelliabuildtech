import { cn, pad2 } from "@/lib/utils";
import { pageContainer } from "@/components/ui/container";
import SplitReveal from "@/components/ui/SplitReveal";
import { bodyText, sectionY } from "./Typography";
import { sectionTitle } from "./Approach";
 

export interface IndustriesData {
  title: string;
  text: string;
  items: { title: string; image: string; href?: string }[];
}

const BRAND = "2,149,244";

/* Same cut (labels / numbers jaisa): upar-right + neeche-left kone kate */
const CARD_CLIP = "polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 28px 100%, 0 calc(100% - 28px))";
const TAG_CLIP = "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))";

/** Image cards: neeche navy -> brand fade, hover pe zoom + strips + arrow */
export default function IndustriesGrid({ data }: { data: IndustriesData }) {
  return (
    <section className={cn("relative z-2 bg-[#FAF9F6]", sectionY)}>
      <div className={pageContainer}>
        {/* Title + text: dono CENTER me, ek ke neeche ek */}
        <div className="mx-auto flex max-w-[960px] flex-col items-center gap-y-[clamp(16px,1.6vw,24px)] text-center">
          <SplitReveal text={data.title} className={cn(sectionTitle, "text-center")} />
          <p className={cn("max-w-[720px]", bodyText)}>{data.text}</p>
        </div>

        <ul className={cn("mt-[clamp(32px,3.6vw,56px)] grid grid-cols-1 gap-[clamp(12px,1.2vw,18px)] sm:grid-cols-2 lg:grid-cols-3")}>
          {data.items.map((it, i) => {
            const Tag = it.href ? "a" : "div";
            return (
              <li key={it.title}>
                <Tag
                  {...(it.href ? { href: it.href } : {})}
                  className="group relative block h-[clamp(300px,26vw,420px)] overflow-hidden bg-navy text-white"
                  style={{ clipPath: CARD_CLIP }}
                >
                  <img
                    src={it.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
                  />
                  {/* navy fade, hover pe brand */}
                  <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,25,44,0.95)_0%,rgba(11,25,44,0.4)_45%,rgba(11,25,44,0.1)_100%)]" />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: `linear-gradient(to top, rgba(${BRAND},0.9) 0%, rgba(${BRAND},0.35) 45%, transparent 75%)` }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        "repeating-linear-gradient(to right, rgba(255,255,255,0.07) 0px, rgba(255,255,255,0.015) 40px, transparent 80px, rgba(0,0,0,0.08) 109px, rgba(255,255,255,0.1) 110px)",
                      maskImage: "linear-gradient(to top, #000 0%, transparent 60%)",
                      WebkitMaskImage: "linear-gradient(to top, #000 0%, transparent 60%)",
                    }}
                  />

                  {/* number: same cut wala box (01 / 02 / 03) */}
                  <span
                    className="absolute top-[clamp(18px,1.6vw,26px)] left-[clamp(18px,1.6vw,26px)] grid size-[clamp(40px,3vw,48px)] place-items-center bg-[#027DCD] text-[clamp(15px,1.1vw,18px)] leading-none font-bold tracking-[-0.03em] text-white tabular-nums"
                    style={{ clipPath: TAG_CLIP }}
                  >
                    {pad2(i + 1)}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-[clamp(18px,1.8vw,30px)]">
                    <h3 className="text-[clamp(24px,2.3vw,36px)] leading-[1.1] font-bold tracking-[-0.05em]">{it.title}</h3>
                    <span
                      style={{ clipPath: TAG_CLIP }}
                      className="grid size-[clamp(46px,3.5vw,56px)] shrink-0 translate-y-2 place-items-center bg-[#FAF9F6] text-brand opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100 touch:translate-y-0 touch:opacity-100">
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 17 17 7M8 7h9v9" />
                      </svg>
                    </span>
                  </div>
                </Tag>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}