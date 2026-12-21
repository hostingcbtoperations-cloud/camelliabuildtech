import type { CSSProperties } from "react";
import { processSteps } from "@/lib/content/home";
import { cn, pad2 } from "@/lib/utils";
import SectionLabel from "@/components/ui/SectionLabel";

/* Header/Hero jaisa font: Switzer */
const sectionFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

/* Number badge ka clip-path (original): 20px kate corners */
const BADGE_CLIP = "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))";

export default function HowWeWork() {
  const n = processSteps.length;

  return (
    <section
      id="how"
      className={cn(
        sectionFont,
        "relative z-1 flex flex-col max-md:flex-wrap bg-[#D1DEE4]",
        "[--stick-top:40px] max-md:[--stick-top:20px]",
        "mt-[-200px] mr-0 mb-0 ml-0",
        "pt-[350px] pr-[20px] pb-[150px] pl-[20px]",
        "max-lg:pt-[300px] max-md:mt-[-120px] max-md:pt-[200px] max-md:pb-[90px]",
      )}
    >
      <div className="grid w-full grid-cols-2 items-start gap-x-[clamp(20px,2vw,40px)] max-lg:mx-auto max-lg:w-[min(640px,100%)] max-lg:grid-cols-1">
        {/* Left: sticky heading */}
        <div className="sticky top-(--stick-top) max-lg:static max-lg:mb-8">
          <SectionLabel>How We Work</SectionLabel>
          <h2 className="m-0 text-[clamp(38px,5.6vw,80px)] leading-[1] font-[600] tracking-[-0.04em] text-black lg:text-[80px] lg:leading-[80px] max-md:text-[40px] max-xs:text-[34px]">
            Check out how
            <br />
            our process
            <br />
            works
          </h2>
        </div>

        {/*
          --badge : number badge size
          --pad   : card padding
          --step  : stack offset = badge + pad  (pichhle card ka sirf header dikhe)
          --gap   : sticky gap
        */}
        <div
          style={{ "--n": n } as CSSProperties}
          className={cn(
            "[--gap:0px]",
            "[--badge:80px] [--pad:40px]",
            /* ★ FIX: step 0 -> sab cards ek hi jagah (same top) pe rukte hain,
               naya card pichhle ko poora dhak leta hai, upar koi patti/space nahi */
            "[--step:0px]",
            "[--tg:clamp(14px,2.4vw,46px)] max-xs:[--tg:14px]",
            "max-lg:[--badge:60px] max-lg:[--pad:26px]",
            "max-md:[--gap:0px] max-xs:[--badge:52px] max-xs:[--pad:18px]",
          )}
        >
          {processSteps.map((s, i) => {
            const hl = s.highlight;
            const last = i === n - 1;
            return (
              <div
                key={s.title}
                /* ★ FIX: last card pe ab "top: -69px" hack nahi hai.
                   Sab cards (last bhi) ek hi formula se stick hote hain,
                   isliye last card pichhle card ko theek uski jagah se dhakta hai
                   aur upar adhi-kati cream patti nahi dikhti. */
                style={
                  {
                    "--i": i,
                    top: "calc(var(--stick-top) + var(--gap) + var(--i) * var(--step))",
                  } as CSSProperties
                }
                className={cn(
                  sectionFont,
                  "sticky flex flex-col gap-0 overflow-hidden border-0 p-(--pad) text-[18px] leading-[27px] tracking-[-0.18px] text-[#454545]",
                  last
                    ? /* ★ FIX: last card ki height bhi baaki cards jaisi (392px),
                         taaki pichhla card iske peeche poora chhup jaye */
                      "stack-last mb-0 h-[392px] max-lg:h-auto max-lg:min-h-[392px]"
                    : "mb-[70px] h-[392px] max-lg:h-auto max-lg:min-h-[392px] max-md:mb-10",
                  hl ? "bg-brand text-white" : "bg-[#FAF9F6]",
                )}
              >
                <div className="flex items-center">
                  <h6
                    style={{ clipPath: BADGE_CLIP }}
                    className={cn(
                      sectionFont,
                      "m-0 mt-0 mb-0 block shrink-0 border-0 text-center",
                      "w-(--badge) h-(--badge) text-[20px] leading-(--badge) font-[600] tracking-[-0.8px]",
                      hl ? "bg-[#FAF9F6] text-brand" : "bg-accent text-[#ffffff]",
                    )}
                  >
                    ({pad2(i + 1)})
                  </h6>
                  <h3
                    className={cn(
                      "flex h-(--badge) min-w-0 flex-1 items-center border-b border-line-soft pl-(--tg)",
                      "m-0 text-[clamp(22px,2.5vw,35.84px)] leading-(--badge) font-[600] tracking-[-0.04em] whitespace-nowrap lg:text-[35.84px]",
                      hl ? "text-white" : "text-black",
                    )}
                  >
                    {s.title}
                  </h3>
                </div>

                <div className="mt-6 md:mt-[clamp(24px,3.2vw,56px)] md:pr-(--badge) md:pl-(--badge)">
                  <span
                    className={cn(
                      "block text-[14px] leading-[14px] font-semibold tracking-[-0.28px] uppercase",
                      hl ? "text-white/80" : "text-[#8d8d8d]",
                    )}
                  >
                    {s.step}
                  </span>

                  <p
                    className={cn(
                      "mt-[clamp(14px,1.6vw,20px)] mb-0 text-[clamp(15px,1.25vw,22px)] leading-[1.4] font-normal tracking-[-0.18px] lg:text-[22px]",
                      hl ? "text-white/95" : "text-[#454545]",
                    )}
                  >
                    {s.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}