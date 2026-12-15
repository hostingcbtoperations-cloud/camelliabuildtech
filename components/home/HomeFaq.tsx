"use client";

import { useId, useState } from "react";
import { cn, pad2 } from "@/lib/utils";
import { pageContainer } from "@/components/ui/container";
import SectionLabel from "@/components/ui/SectionLabel";
import { MultiLine } from "@/components/ui/MultiLine";

/* -------------------------------------------------------------------------- */
/*  Home FAQ — Adeco "The most common questions" jaisa (1920px screenshot se  */
/*  naap, sab vw me → har screen pe same ratio)                               */
/*  tag + bada title (center) → FAQ accordion (center)                        */
/*  Rakho: components/home/HomeFaq.tsx  ·  content neeche FAQ me badlo        */
/* -------------------------------------------------------------------------- */

export interface HomeFaqData {
  tag: string;
  title: string; // "\n" = nayi line
  items: { q: string; a: string }[];
}

export const FAQ: HomeFaqData = {
  tag: "Find Your Answers",
  title: "The most common\nquestions",
  items: [
    {
      q: "What exactly can you take off my team's plate?",
      a: "Everything between the idea and the build: BIM modeling, Scan to BIM, CAD drafting, PDF/sketch-to-CAD conversion and photoreal 3D rendering. Think of us as your extended production team — you design, we document.",
    },
    {
      q: "How fast can you deliver?",
      a: "Most drawing sets and models are delivered in 1–3 weeks, and urgent revisions often within 24–48 hours. You get a clear schedule before we start — and we stick to it.",
    },
    {
      q: "Will your files fit straight into our workflow?",
      a: "Yes. We work in Revit, AutoCAD, Navisworks and 3ds Max and deliver RVT, DWG, DXF, IFC, NWD or PDF — built on your templates, layers and standards, so your team can pick them up instantly.",
    },
    {
      q: "How do you guarantee accuracy?",
      a: "Every deliverable passes a multi-step QA check — dimensions, clash detection, code compliance and a senior review — before it reaches you. Fewer RFIs, less rework on site.",
    },
    {
      q: "Is my project data safe with you?",
      a: "Absolutely. We sign NDAs on request, use secure file transfer and access-controlled workspaces, and your drawings are never shared or reused.",
    },
    {
      q: "How do we get started?",
      a: "Send us your drawings, scans or a short brief. Within 24 hours you'll get a fixed quote and timeline — no hidden fees, no obligation.",
    },
  ],
};

const Chevron = ({ open }: { open: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={cn("size-[clamp(18px,1.2vw,24px)] transition-transform duration-400", open && "rotate-180")}
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export default function HomeFaq({ data = FAQ }: { data?: HomeFaqData }) {
  const [open, setOpen] = useState<number | null>(0); // pehla khula (Adeco jaisa)
  const uid = useId();

  return (
    <section id="faq" className="relative z-2 bg-[#FAF9F6] pt-[clamp(64px,6vw,115px)] pb-[clamp(64px,7.5vw,140px)]">
      <div className={pageContainer}>
        {/* Tag + title: center (shared label, neeche 30px gap khud deta hai) */}
        <div className="flex flex-col items-center text-center">
          <SectionLabel align="center">{data.tag}</SectionLabel>
          <h2 className="m-0 text-[clamp(42px,6.25vw,120px)] leading-[0.97] font-bold tracking-[-0.065em] text-[#0b0b0c]">
            <MultiLine lines={data.title.split("\n")} />
          </h2>
        </div>

        {/* FAQ accordion: beech me (center), max ~1253px chauda */}
        <div className="mx-auto mt-[clamp(36px,4.8vw,92px)] w-full max-w-[1253px]">
          {/* ---------------- Accordion ---------------- */}
          <ul className="flex flex-col gap-[clamp(14px,1.56vw,30px)]">
            {data.items.map((it, i) => {
              const isOpen = open === i;
              const btnId = `${uid}-q${i}`;
              const panelId = `${uid}-a${i}`;
              return (
                <li key={it.q} className={cn("border transition-colors duration-300", isOpen ? "border-[#dcdde0]" : "border-[#e5e5e5] hover:border-[#c9ccd1]")}>
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group grid w-full grid-cols-[clamp(44px,5.7vw,109px)_1fr_auto] items-center gap-x-[clamp(8px,1vw,16px)] px-[clamp(16px,2.35vw,45px)] py-[clamp(20px,2.1vw,40px)] text-left"
                    >
                      <span
                        className={cn(
                          "text-[clamp(16px,1.35vw,26px)] font-semibold tracking-[-0.02em] tabular-nums transition-colors",
                          isOpen ? "text-brand" : "text-[#c8cacf]",
                        )}
                      >
                        {pad2(i + 1)}
                      </span>
                      <span className="text-[clamp(17px,1.56vw,30px)] leading-[1.2] font-semibold tracking-[-0.05em] text-[#0b0b0c] transition-colors group-hover:text-brand">
                        {it.q}
                      </span>
                      <span className={cn("text-[#0b0b0c] transition-colors", isOpen && "text-brand")}>
                        <Chevron open={isOpen} />
                      </span>
                    </button>
                  </h3>

                  {/* smooth open/close */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={cn("grid transition-[grid-template-rows] duration-400 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p
                        className={cn(
                          "pr-[clamp(16px,4.5vw,86px)] pb-[clamp(24px,3.1vw,60px)] pl-[calc(clamp(16px,2.35vw,45px)+clamp(44px,5.7vw,109px)+clamp(8px,1vw,16px))]",
                          "text-[clamp(15px,1.35vw,26px)] leading-[1.56] tracking-[-0.02em] text-[#4b4f58] max-sm:pl-[clamp(16px,2.35vw,45px)]",
                          "transition-opacity duration-400",
                          isOpen ? "opacity-100" : "opacity-0",
                        )}
                      >
                        {it.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}