import { aboutImages, coreValues } from "@/lib/content/about";
import { cn, pad2 } from "@/lib/utils";
import { ValueIconSvg } from "../AboutIcons";
import { aboutContainer } from "../container";

/*
 * Adeco "Why choose us / Core values" (1920px screen pe naap):
 *  - title 64px bold, line-height ~0.97, 2 lines
 *  - title -> line 108px, line -> "Core values" ~153px, "Core values" 120px center
 *  - "Core values" -> cards 125px
 *  - 4 cards: har ek ~459 x 646, side padding 60px, top 66px, bottom 75px
 *  - number badge 53 x 46 (top-right kona kata), card border pe aadha bahar
 *  - card title 56px bold, text 26px / 1.56, icon 95px bottom pe
 *  Sab sizes clamp(min, vw, 1920 wali value) -> chhoti screens pe proportionally chhote.
 */
/* Header/Hero jaisa font: Switzer */
const sectionFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

/* Label (Adeco "WHY CHOOSE US" jaisa): 14px / bold / uppercase / white, kate hue corners
   bg #027DCD = brand blue ka dark shade -> white text ka contrast 4.36 (original jaisa) */
function Label({ children }: { children: string }) {
  return (
    <span
      className="inline-flex items-center bg-[#027DCD] px-[30px] py-3 text-[14px] leading-[1.24] font-bold tracking-[-0.02em] text-white uppercase"
      style={{
        clipPath:
          "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))",
      }}
    >
      {children}
    </span>
  );
}

export default function CoreValues() {
  // Adeco jaisa: hamesha 3rd card (index 2) highlight, hover/click se nahi badalta
  const active = 2;

  return (
    <section className={cn(sectionFont, "relative z-2 overflow-hidden bg-[#0a1625] pb-[clamp(80px,8vw,150px)] text-white")}>
      {/* ===== Upar wala hissa: photo + navy fade (cards se thoda pehle poora solid) ===== */}
      <div className="relative pt-[clamp(80px,10vw,190px)] pb-[clamp(64px,6.5vw,125px)]">
        <div style={{ backgroundImage: `url('/492-1920x1600.jpg')` }} className="absolute inset-0 bg-cover bg-center" />
        {/* Adeco se naap: photo pe shuru se ~65% navy, neeche badhte-badhte cards se ~40px pehle 100% */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,22,37,0.62)_0%,rgba(10,22,37,0.7)_30%,rgba(10,22,37,0.84)_60%,rgba(10,22,37,0.95)_80%,#0a1625_92%)]" />

        <div className={cn(aboutContainer, "relative")}>
          <Label>{coreValues.tag}</Label>

          {/* Title: 41.6px / line-height 1 / white */}
          <h2 className="mt-[clamp(24px,2.35vw,36px)] max-w-[22em] text-[clamp(28px,3.2vw,41.6px)] leading-[1] font-bold tracking-[-0.05em] text-[#ffffff] lg:text-[41.6px] max-xs:leading-[1.05] max-xs:tracking-[-0.04em]">
            {coreValues.title}
          </h2>

          {/* patli divider line */}
          <div className="mt-[clamp(48px,5.6vw,108px)] h-px w-full bg-[#FAF9F6]/20" />

          {/* "Core values": 80px / line-height 1 / white */}
          <h3 className="mt-[clamp(56px,8vw,153px)] text-center text-[clamp(44px,6.2vw,80px)] leading-[1] font-bold tracking-[-0.055em] text-[#ffffff] lg:text-[80px]">
            {coreValues.heading}
          </h3>
        </div>
      </div>

      {/* ===== Cards (solid navy pe) ===== */}
      <div className={cn(aboutContainer, "relative")}>
        <div
          className={cn(
            "grid grid-cols-4",
            "max-lg:grid-cols-2 max-lg:gap-x-6 max-lg:gap-y-12 max-xs:grid-cols-1",
          )}
        >
          {coreValues.items.map((v, i) => {
            const on = i === active;
            return (
              <article
                key={v.title}
                className={cn(
                  "relative flex flex-col border",
                  // desktop: 4 cards saath me, borders ek doosre me mil jaate hain
                  "h-[clamp(460px,33.6vw,646px)] lg:-ml-px lg:first:ml-0",
                  "px-[clamp(24px,3.15vw,60px)] pt-[clamp(40px,3.45vw,66px)] pb-[clamp(36px,3.9vw,75px)]",
                  "max-lg:h-auto max-lg:min-h-[420px]",
                  on ? "z-1 border-brand bg-brand" : "border-white/15 bg-transparent",
                )}
              >
                {/* number badge: top-right kona kata, border pe aadha bahar */}
                <span
                  className={cn(
                    "absolute top-0 left-[clamp(24px,3.15vw,60px)] grid -translate-y-1/2 place-items-center bg-[#FAF9F6]",
                    "h-[clamp(34px,2.4vw,46px)] w-[clamp(40px,2.75vw,53px)]",
                    "text-[14px] leading-[1.24] font-bold tracking-[-0.02em] text-[#000000]", // number: 14px / black (contrast 21)
                    "[clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)]",
                  )}
                >
                  {pad2(i + 1)}
                </span>

                {/* Card title: 35.84px / line-height 1 / white */}
                <h4 className="text-[clamp(28px,2.8vw,35.84px)] leading-[1] font-bold tracking-[-0.05em] text-[#ffffff] lg:text-[35.84px]">{v.title}</h4>

                <p
                  className={cn(
                    // Card text: 18px / line-height 1.5 / #FFFFFF99 (white 60%, Adeco jaisa)
                    "mt-[clamp(12px,1.05vw,20px)] max-w-[240px] text-[18px] leading-[1.5] font-normal tracking-[-0.02em] max-lg:max-w-none",
                    on ? "text-white/80" : "text-[#FFFFFF99]",
                  )}
                >
                  {v.text}
                </p>

                <span
                  className={cn(
                    "mt-auto pt-[clamp(32px,3vw,56px)] [&_svg]:size-[64px]", // icon 64px (Adeco jaisa)
                    on ? "text-white" : "text-accent",
                  )}
                >
                  <ValueIconSvg name={v.icon} />
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}