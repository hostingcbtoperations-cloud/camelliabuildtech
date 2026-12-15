"use client";

import { useState, type CSSProperties } from "react";
import type { Faq } from "@/types/content";
import { cn, pad2 } from "@/lib/utils";
import { ChevronDown } from "@/components/ui/Icons";

interface FaqListProps {
  items: Faq[];
  /** "compact" = category page (form ke saath), "wide" = detail page, "large" = 3D rendering,
   *  "adeco" = Adeco jaisa (detail FAQ: number | sawaal | chevron, Adeco ke exact font sizes) */
  size?: "compact" | "wide" | "large" | "adeco";
  id?: string;
}

/** Accordion — ek time pe ek open. Height CSS grid trick se animate hoti hai (JS measure ki zarurat nahi) */
export default function FaqList({ items, size = "wide", id = "faq" }: FaqListProps) {
  const [open, setOpen] = useState<number | null>(0);
  if (size === "adeco") return <AdecoFaq items={items} id={id} open={open} setOpen={setOpen} />;

  const large = size === "large";
  const compact = size === "compact";

  return (
    <div className={cn("flex flex-col", large ? "gap-5" : "gap-3.5")}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div
            key={f.q}
            className={cn(
              "border bg-[#FAF9F6] transition-[border-color,box-shadow] duration-250",
              isOpen ? "border-slate-300 shadow-[0_8px_24px_rgba(15,20,35,0.05)]" : "border-slate-200",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`${id}-a-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className={cn(
                "flex w-full items-center text-left text-slate-900",
                large ? "gap-6 px-9 py-[30px] max-xs:px-5" : "gap-5 px-7 py-[26px] max-xs:gap-3.5 max-xs:px-4",
              )}
            >
              <span
                className={cn(
                  "min-w-8 shrink-0 font-bold tabular-nums transition-colors",
                  large ? "text-[20px]" : compact ? "text-[16px]" : "text-[18px]",
                  isOpen ? "text-brand" : "text-slate-300",
                )}
              >
                {pad2(i + 1)}
              </span>
              <span
                className={cn(
                  "flex-1 font-extrabold tracking-[-0.04em]",
                  large
                    ? "text-[clamp(22px,1.9vw,30px)] leading-[1.25]"
                    : compact
                      ? "text-[19px] leading-[1.3] max-xs:text-[17px]"
                      : "text-[clamp(20px,1.6vw,26px)] leading-[1.25] max-xs:text-[18px]",
                )}
              >
                {f.q}
              </span>
              <ChevronDown size={22} className={cn("shrink-0 transition-transform duration-300", isOpen && "rotate-180")} />
            </button>
            <div id={`${id}-a-${i}`} className={cn("grid transition-[grid-template-rows] duration-400", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden">
                <p
                  className={cn(
                    "text-slate-600",
                    large
                      ? "pr-12 pb-8 pl-[92px] text-[19px] leading-[1.7] max-xs:pl-5"
                      : "pr-10 pb-7 pl-[80px] leading-[1.7] max-xs:pr-4 max-xs:pl-[62px]",
                    compact ? "text-[17px]" : !large && "text-[clamp(17px,1.2vw,19px)]",
                  )}
                >
                  {f.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ============================ ADECO STYLE ============================
   Har item ek white box (patli grey border), beech me 30px gap.
   [ 01 ]   [ sawaal (20px / 700 / -0.8px / #1f2124) ]   [ ˅ ]
            jawab (18px / 27px / -0.18px / #454545), sawaal ke theek neeche
   Khula item: number brand rang, baaki halka grey. */
function AdecoFaq({
  items,
  id,
  open,
  setOpen,
}: {
  items: Faq[];
  id: string;
  open: number | null;
  setOpen: (i: number | null) => void;
}) {
  // spacing ek jagah: padding-x, number ki chaudai, number-sawaal gap -> jawab ka indent inhi se
  const vars = {
    "--fx": "clamp(20px,2.4vw,46px)",
    "--fn": "clamp(36px,3vw,48px)",
    "--fg": "clamp(16px,4.2vw,60px)",
  } as CSSProperties;

  return (
    <div style={vars} className="flex flex-col gap-[clamp(16px,1.6vw,30px)]">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div
            key={f.q}
            className={cn(
              "border bg-[#FAF9F6] transition-colors duration-300",
              isOpen ? "border-[#dcdde0]" : "border-[#e5e5e5] hover:border-[#cfd3d8]",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`${id}-a-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="group flex w-full items-center gap-(--fg) px-(--fx) py-[clamp(24px,2.2vw,40px)] text-left"
            >
              {/* number */}
              <span
                className={cn(
                  "w-(--fn) shrink-0 text-[clamp(18px,1.4vw,24px)] leading-none font-bold tracking-[-0.03em] tabular-nums transition-colors duration-300",
                  isOpen ? "text-brand" : "text-[#c4c7cc] group-hover:text-[#8d8d8d]",
                )}
              >
                {pad2(i + 1)}
              </span>
              {/* sawaal — Adeco: 20px / 700 / line-height 20px / -0.8px / #1f2124 */}
              <span className="flex-1 text-[clamp(18px,1.6vw,26px)] leading-[1.2] font-bold tracking-[-0.04em] text-[#1f2124]">
                {f.q}
              </span>
              {/* chevron */}
              <ChevronDown
                size={24}
                className={cn(
                  "shrink-0 text-[#1f2124] transition-transform duration-300",
                  isOpen && "rotate-180",
                )}
              />
            </button>

            <div
              id={`${id}-a-${i}`}
              className={cn("grid transition-[grid-template-rows] duration-400 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
            >
              <div className="overflow-hidden">
                {/* jawab — Adeco: 18px / 27px / -0.18px / #454545; sawaal ke theek neeche se shuru */}
                <p className="m-0 max-w-[880px] pr-(--fx) pb-[clamp(28px,2.6vw,48px)] pl-[calc(var(--fx)+var(--fn)+var(--fg))] text-[clamp(16px,1.25vw,20px)] leading-[1.5] tracking-[-0.18px] text-[#454545] max-xs:pl-(--fx)">
                  {f.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}