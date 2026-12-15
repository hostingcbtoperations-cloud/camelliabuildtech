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
        /* Original container CSS (Elementor e65c9c2):
           background-color: #D1DEE4
           display: flex; flex-direction: column; flex-wrap (mobile): wrap
           margin: -200px 0 0 0   -> upar wale section ke neeche 200px ghus jata hai
           padding: 350px 20px 150px 20px
           z-1: upar wala section (Services, z-2) overlap wale hisse me upar dikhe */
        "relative z-1 flex flex-col max-md:flex-wrap bg-[#D1DEE4]",
        // Sticky ke time upar ka gap (original: label + card dono screen top se ~60px).
        // Header ab niche scroll pe chhup jata hai, isliye header-h jitna gap nahi chahiye.
        "[--stick-top:40px] max-md:[--stick-top:20px]", // original: sticky card inset top 40px
        "mt-[-200px] mr-0 mb-0 ml-0",
        "pt-[350px] pr-[20px] pb-[150px] pl-[20px]",
        // tablet/mobile: chhoti screen pe itna bada gap zyada lagta hai -> thoda kam
        "max-lg:pt-[300px] max-md:mt-[-120px] max-md:pt-[200px] max-md:pb-[90px]",
      )}
    >
      {/* Andar ka content: koi max-width nahi -> container ki 20px padding tak poori width
          (original jaisa: left heading aur right cards dono edge se sirf 20px door).
          Desktop: 2 barabar column (original me ~50/50) */}
      <div className="grid w-full grid-cols-2 items-start gap-x-[clamp(20px,2vw,40px)] max-lg:mx-auto max-lg:w-[min(640px,100%)] max-lg:grid-cols-1">
        {/* Left: sticky heading */}
        <div className="sticky top-(--stick-top) max-lg:static max-lg:mb-8">
          {/* Shared label: neeche 30px gap khud deta hai */}
          <SectionLabel>How We Work</SectionLabel>
          {/* Title: 80px / 700 / line-height 80px (1) / letter-spacing -3.2px (-0.04em) */}
          <h2 className="m-0 text-[clamp(38px,5.6vw,80px)] leading-[1] font-[600] tracking-[-0.04em] text-black lg:text-[80px] lg:leading-[80px] max-md:text-[40px] max-xs:text-[34px]">
            Check out how
            <br />
            our process
            <br />
            works
          </h2>
        </div>

        {/*
          Sab sizes in variables se aate hain (screen width ke saath scale):
          --badge : number badge size   (1914px par 120px)
          --pad   : card padding        (1914px par 60px)
          --step  : stack offset = badge + pad
          --gap   : header ke neeche sticky gap
        */}
        <div
          style={{ "--n": n } as CSSProperties}
          className={cn(
            "[--gap:0px]", // neeche ka gap section ki 150px padding se (original jaisa)
            // desktop: badge exact 80px, card padding 40px (original CSS)
            "[--badge:80px] [--pad:40px]",
            "[--step:calc(var(--badge)+var(--pad))]",
            // --tg: badge aur title ke beech gap (1914px par 46px)
            "[--tg:clamp(14px,2.4vw,46px)] max-xs:[--tg:14px]",
            "max-lg:[--badge:60px] max-lg:[--pad:26px]",
            "max-md:[--gap:0px] max-xs:[--badge:52px] max-xs:[--pad:18px]",
          )}
        >
          {processSteps.map((s, i) => {
            const hl = s.highlight;
            // Last card (original .elementor-element-1af435b): position relative (sticky nahi),
            // height auto (~439px, content jitni), padding 40px, bg primary
            const last = i === n - 1;
            return (
              <div
                key={s.title}
                
                style={
                  last
                    ?  ({ top: "-69px" } as CSSProperties)
                    : ({
                        "--i": i,
                        // har card thoda neeche stick hota hai => stack me header dikhte hain
                        top: "calc(var(--stick-top) + var(--gap) + var(--i) * var(--step))",
                      } as CSSProperties)
                }
                className={cn(
                  // Original card: flex column / padding 40px (1280px screen pe, --pad) / bg #fff /
                  // color #454545 / 18px / 27px / -0.18px / border nahi
                  // Original box (cffd2e0): display flex / column / gap 0 / padding 40px / height 420px /
                  // bg #fff / color #454545 / Switzer 18px / 27px / -0.18px / border 0 / sticky top 40px
                  sectionFont,
                  "flex flex-col gap-0 overflow-hidden border-0 p-(--pad) text-[18px] leading-[27px] tracking-[-0.18px] text-[#454545]",
                  // cards ke beech gap: original ~36px
                  last
      ? "stack-last relative mb-0"   // ← yahan "stack-last" add kiya
      : "sticky mb-[70px] h-[392px] max-lg:h-auto max-lg:min-h-[392px] max-md:mb-10",
                  hl ? "bg-brand text-white" : "bg-[#FAF9F6]",
                )}
              >
                <div className="flex items-center">
                  {/* Number badge — original h6 CSS:
                      width 80px / height 80px / color #fff / Switzer / font-size 20px / line-height 80px /
                      letter-spacing -0.8px / text-align center / margin 0 / border 0 / clip-path 20px */}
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
                      // Title (h4): 35.84px / line-height = badge height (80px @1280) / -1.4336px (-0.04em) / margin 0
                      "m-0 text-[clamp(22px,2.5vw,35.84px)] leading-(--badge) font-[600] tracking-[-0.04em] whitespace-nowrap lg:text-[35.84px]",
                      hl ? "text-white" : "text-black",
                    )}
                  >
                    {s.title}
                  </h3>
                </div>

                {/* Step + text: title ke neeche se shuru (Adeco jaisa indent + bada gap) */}
                {/* Original: step + text badge ke right edge se shuru (sirf badge jitna indent),
                    right me bhi badge jitni jagah -> text width ~362px @1280 */}
                {/* upar ka gap KAM (pehle 140px tak, ab 56px tak) */}
                <div className="mt-6 md:mt-[clamp(24px,3.2vw,56px)] md:pr-(--badge) md:pl-(--badge)">
                  <span
                    className={cn(
                      // Step: 14px / 600 / line-height 14px / -0.28px / #8d8d8d
                      "block text-[14px] leading-[14px] font-semibold tracking-[-0.28px] uppercase",
                      hl ? "text-white/80" : "text-[#8d8d8d]",
                    )}
                  >
                    {s.step}
                  </span>

                  <p
                    className={cn(
                      // Paragraph: 22px / 30.8px (1.4) / -0.18px / #454545 / margin 0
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