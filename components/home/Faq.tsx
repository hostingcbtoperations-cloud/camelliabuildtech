"use client";

import { useEffect, useRef, useState } from "react";
import { faqs } from "@/lib/content/home";
import { cn, pad2 } from "@/lib/utils";
import { SectionTag } from "@/components/ui/SectionTag";
import { ChevronDown } from "@/components/ui/Icons";
import ProjectForm from "./ProjectForm";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0); // ek time pe ek hi open
  const [heights, setHeights] = useState<number[]>([]);
  const answers = useRef<(HTMLDivElement | null)[]>([]);

  // answers ki height measure (resize pe dobara)
  useEffect(() => {
    const measure = () => setHeights(answers.current.map((el) => el?.scrollHeight ?? 0));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <section id="faq" className="relative z-2 bg-blueprint py-[72px] max-md:pt-[52px]">
      <div className="mx-auto max-w-[1288px] px-10 max-md:px-6">
        <SectionTag>Find Your Answers</SectionTag>
        <h2 className="mt-3.5 text-5xl leading-[1.05] font-extrabold tracking-[-0.05em] text-ink max-md:text-[38px] max-xs:text-[32px]">Popular Questions</h2>
        <p className="mt-[18px] text-[15px] font-medium tracking-[-0.01em] text-copy">
          Everything you need to know about our BIM &amp; CAD outsourcing workflow, pricing, and turnaround times.
        </p>

        <div className="mt-14 grid grid-cols-2 items-start gap-[26px] max-md:mt-9 max-md:grid-cols-1">
          {/* Accordion */}
          <div className="flex flex-col gap-3">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              const h = heights[i];
              return (
                <div
                  key={f.q}
                  className={cn(
                    "border bg-[#FAF9F6] transition-[border-color,box-shadow] duration-250",
                    isOpen ? "border-[#d5dce5] shadow-[0_8px_24px_rgba(15,20,35,0.05)]" : "border-line",
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center gap-[22px] p-[22px] text-left text-ink max-xs:gap-3.5 max-xs:px-4 max-xs:py-[18px]"
                  >
                    <span className={cn("min-w-8 shrink-0 text-lg font-bold transition-colors", isOpen ? "text-accent" : "text-faint")}>{pad2(i + 1)}</span>
                    <span className="flex-1 text-lg leading-[1.25] font-extrabold tracking-[-0.04em] max-xs:text-base">{f.q}</span>
                    <ChevronDown size={18} className={cn("shrink-0 transition-transform duration-300", isOpen && "rotate-180")} />
                  </button>
                  <div
                    id={`faq-a-${i}`}
                    ref={(el) => {
                      answers.current[i] = el;
                    }}
                    style={{ maxHeight: isOpen ? (h ? `${h}px` : "none") : "0px" }}
                    className="overflow-hidden transition-[max-height] duration-400"
                  >
                    <p className="pr-10 pb-7 pl-[76px] text-base leading-[1.6] font-medium text-copy max-xs:pr-4 max-xs:pb-[22px] max-xs:pl-[62px] max-xs:text-[15px]">
                      {f.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <ProjectForm />
        </div>
      </div>
    </section>
  );
}
