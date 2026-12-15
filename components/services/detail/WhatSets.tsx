import type { DetailService } from "@/lib/content/services/types";
import SplitReveal from "@/components/ui/SplitReveal";
import { cn, pad2 } from "@/lib/utils";
import { bodyText, headGap, sectionTitle } from "./Typography";

/* Number badge: labels jaisa cut (upar-right + neeche-left kone kate) */
const BADGE_CLIP =
  "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))";

/* 2 EXTRA cards (data ke 4 ke baad 05, 06) — text apne hisaab se badlo.
   Agar page ke data me pehle se 6+ items hon to ye nahi jodte */
const EXTRA_ITEMS = [
  {
    title: "Quality Checks",
    text: "Every model goes through clash detection and a QA review against the source drawings before delivery.",
  },
  {
    title: "Final Delivery",
    text: "Native Revit files, IFC exports, and drawing sheets are delivered to your standards, ready to use.",
  },
];

/* Rang ka pattern: EK-EK chhod ke — 1 dark (indigo), 2 blue, 3 dark, 4 blue ...
   (3 column grid me har line me bhi alternate dikhta hai, pattern kabhi nahi toot-ta) */
const isBlue = (i: number) => i % 2 === 1;

/* Adeco ka dark INDIGO (stat box / counter jaisa) — ek jagah se badlo */
const DARK = "#1D2748";

/** "What sets our work apart" — har point ek CARD:
 *  upar border pe white number badge (01), bada bold title, neeche text */
export default function WhatSets({
  data,
}: {
  data: NonNullable<DetailService["whatSets"]>;
}) {
  const items =
    data.items.length >= 6
      ? data.items
      : [
          ...data.items,
          ...EXTRA_ITEMS.map((e) => ({ ...data.items[0], ...e })),
        ];
  return (
    <div className="mt-[clamp(56px,6vw,93px)]">
      <SplitReveal text={data.title} className={sectionTitle} />
      <p className={cn(headGap, bodyText)}>{data.text}</p>

      <ul className="mt-[clamp(28px,3vw,44px)] grid grid-cols-1 gap-x-[clamp(12px,1.2vw,18px)] gap-y-[clamp(12px,1.2vw,18px)] sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => {
          const blue = isBlue(i);
          return (
            <li
              key={it.title}
              style={blue ? undefined : { backgroundColor: DARK }}
              className={cn(
                "group relative flex min-h-[clamp(240px,18vw,300px)] flex-col px-[clamp(20px,1.8vw,30px)] overflow-hidden pt-[clamp(24px,2.2vw,34px)] pb-[clamp(28px,2.8vw,44px)] transition-transform duration-300 hover:-translate-y-1",
                blue ? "bg-brand text-white" : "text-white",
              )}
            >
              {/* bada halka number — watermark (neeche-right), hover pe thoda roshan */}
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute right-[5px] -bottom-[0.10em] text-[clamp(84px,7vw,128px)] leading-none font-bold tracking-[-0.06em] tabular-nums transition-colors duration-300 select-none",
                  blue
                    ? "text-white/15 group-hover:text-white/25"
                    : "text-white/[0.06] group-hover:text-brand/25",
                )}
              >
                {pad2(i + 1)}
              </span>

              {/* top row: chhota number badge (cut) + patli line */}
              <div className="mb-[clamp(28px,2.6vw,40px)] flex items-center gap-3">
                <span
                  style={{ clipPath: BADGE_CLIP }}
                  className={cn(
                    "grid size-[44px] shrink-0 place-items-center text-[16px] leading-none font-bold tracking-[-0.02em] tabular-nums",
                    blue ? "bg-[#FAF9F6] text-brand" : "bg-brand text-white",
                  )}
                >
                  {pad2(i + 1)}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-px w-[100px] shrink-0 transition-all duration-500 group-hover:w-[160px]",
                    blue ? "bg-[#FAF9F6]/40" : "bg-[#FAF9F6]/20",
                  )}
                />
              </div>

              {/* title: bada bold */}
              <h3 className="relative m-0 text-[clamp(24px,1.9vw,32px)] leading-[1.05] font-bold tracking-[-0.05em] text-white">
                {it.title}
              </h3>

              {/* text */}
              <p
                className={cn(
                  "relative mt-[clamp(12px,1.2vw,18px)] text-[clamp(15px,1.1vw,17px)] leading-[1.6] tracking-[-0.02em]",
                  blue ? "text-white/90" : "text-white/65",
                )}
              >
                {it.text}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
