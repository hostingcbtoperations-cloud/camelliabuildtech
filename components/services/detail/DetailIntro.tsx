import type { DetailService } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";
import SplitReveal from "@/components/ui/SplitReveal";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Adeco "Service description" section (screenshot se naap, 1536px desktop) */
/*  Desktop: left text | right 2x2 features                                   */
/*  Tablet:  text upar, features 2 column neeche                              */
/*  Mobile:  sab ek column (features ke beech line)                           */
/* -------------------------------------------------------------------------- */

/* Adeco jaisa same font: Switzer */
const sectionFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

/* body text (Adeco p CSS): 18px / line-height 27px (1.5) / letter-spacing -0.18px / #454545 / margin 0
   chhoti screen pe 16px tak */
const bodyText = "m-0 text-[clamp(16px,1.2vw,18px)] leading-[1.5] tracking-[-0.18px] text-[#454545] lg:text-[18px] lg:leading-[27px]";

export default function DetailIntro({ intro }: { intro: DetailService["intro"] }) {
  return (
    <section className={cn(sectionFont, "relative z-2 bg-[#FAF9F6] pt-[clamp(64px,8.2vw,125px)] pb-[clamp(64px,7.5vw,115px)]")}>
      <div
        className={cn(
          pageContainer,
          "grid grid-cols-1 gap-y-[clamp(36px,5vw,64px)]",
          // left (text) chauda, right (features) patla: ~60% / 40%
          // beech ka gap kam (pehle 64px tak, ab 32px tak)
          "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-x-[clamp(20px,2vw,32px)]",
        )}
      >
        {/* ---------------- Left: title + text ---------------- */}
        <div>
          {/* Title (Adeco h3 CSS): 41.6px / line-height 41.6px (1) / letter-spacing -1.664px (-0.04em) / margin 0 */}
          <SplitReveal
            text={intro.title}
            className="m-0 text-[clamp(30px,2.7vw,41.6px)] leading-[1] font-bold tracking-[-0.04em] text-[#000000] lg:text-[41.6px] lg:leading-[41.6px]"
          />

          <div className={cn("mt-[clamp(18px,2vw,30px)] space-y-[clamp(16px,1.5vw,22px)]", bodyText)}>
            {intro.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="m-0">
                {p}
              </p>
            ))}
          </div>

          {/* bold highlight line (Adeco h6 CSS): 20px / line-height 20px (1) / letter-spacing -0.8px (-0.04em) /
              #000 / bold / poori column width (ek line) / margin 0 (upar-neeche ka gap wrapper se) */}
          <div className="my-[clamp(24px,2.7vw,40px)]">
            <h6 className="m-0 text-[clamp(18px,1.3vw,20px)] leading-[1] font-bold tracking-[-0.04em] text-[#000000] lg:text-[20px] lg:leading-[20px] lg:tracking-[-0.8px]">
              {intro.highlight}
            </h6>
          </div>

          <div className={cn("space-y-[clamp(16px,1.5vw,22px)]", bodyText)}>
            {intro.after.map((p) => (
              <p key={p.slice(0, 24)} className="m-0">
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* ---------------- Right: 2x2 features ---------------- */}
        <div
          className={cn(
            // features ke beech kam jagah
            "grid content-start grid-cols-2 gap-x-[clamp(14px,1.3vw,20px)] gap-y-[clamp(28px,3vw,44px)]",
            "lg:pt-[clamp(8px,1vw,16px)]",
            "max-sm:grid-cols-1 max-sm:gap-y-0",
          )}
        >
          {intro.features.map((f) => (
            <div
              key={f.title}
              className={cn(
                "group relative border-t border-[#dcdde0] pt-[clamp(16px,1.4vw,22px)]",
                // hover pe upar brand color ki moti line (Adeco jaisa), left se fill hoti hai
                "before:absolute before:-top-px before:left-0 before:h-1 before:w-full before:origin-left before:scale-x-0 before:bg-brand before:transition-transform before:duration-500 before:content-['']",
                "hover:before:scale-x-100",
                // mobile: har item ke neeche jagah, agla item line se shuru
                "max-sm:pb-[24px]",
              )}
            >
              {/* feature title (Adeco h5 span CSS): 28px / 700 / line-height 28px (1) / letter-spacing -1.12px (-0.04em) / #000 */}
              <h5 className="m-0 text-[clamp(20px,1.6vw,24px)] leading-[1.1] font-bold tracking-[-0.04em] text-[#000000]">
                {f.title}
              </h5>
              {/* feature text (Adeco p CSS): 18px / 27px / -0.18px / #454545 / margin 0 — bodyText jaisa */}
              <p className="m-0 mt-[clamp(8px,0.9vw,14px)] text-[clamp(15px,1.05vw,16px)] leading-[1.5] tracking-[-0.16px] text-[#454545]">{f.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Adeco: image poori width (sirf page padding chhod ke) */}
      <div className={cn(pageContainer, "mt-[clamp(48px,7vw,110px)]")}>
        <img src={intro.image} alt="" className="block h-[clamp(240px,46vw,880px)] w-full object-cover" />
      </div>
    </section>
  );
}