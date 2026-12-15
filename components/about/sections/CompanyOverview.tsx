import { aboutImages, overview } from "@/lib/content/about";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "@/components/ui/Icons";
import { BookmarkIcon } from "../AboutIcons";
import RotatingBadge from "../RotatingBadge";
import { aboutContainer } from "../container";

/*
 * Adeco "Company Overview" (1920px screen pe naap):
 *  - title 120px / bold / line-height 1 / -0.055em
 *  - 3 columns: left ~503px | 120px gap | image 590 x 900 | 120px gap | right ~503px
 *  - left: rotating badge (285px) upar, paragraphs neeche (32px, dark) -> image ke bottom se aligned
 *  - right: Vision / Mission (border-top, title 44px, text 26px grey), button bottom pe
 *  Sab sizes clamp(min, vw, 1920 wali value) -> chhoti screens pe proportionally chhote.
 */
/* Header/Hero jaisa font: Switzer */
const sectionFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

/* Label (Adeco "COMPANY OVERVIEW" jaisa): 14px / bold / uppercase / white, kate hue corners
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

export default function CompanyOverview() {
  return (
    <section className={cn(sectionFont, "relative z-2 bg-[#FAF9F6] pt-[clamp(80px,11.5vw,220px)] pb-[clamp(80px,10vw,190px)]")}>
      <div className={aboutContainer}>
        <Label>{overview.tag}</Label>

        {/* Title: 80px / line-height 1 / #000 (contrast 21, Adeco jaisa) */}
        <h2 className="mt-[clamp(24px,2.35vw,36px)] max-w-[1150px] text-[clamp(40px,6.2vw,80px)] leading-[1] font-bold tracking-[-0.055em] text-[#000000] lg:text-[80px] max-xs:tracking-[-0.04em]">
          {overview.title}
        </h2>

        <div
          className={cn(
            "mt-[clamp(48px,5.7vw,110px)] grid grid-cols-[minmax(0,1fr)_clamp(260px,30.7vw,590px)_minmax(0,1fr)] gap-x-[clamp(32px,6.25vw,120px)]",
            "max-md:grid-cols-1 max-md:gap-y-12",
          )}
        >
          {/* Left: badge upar, text neeche (image ke bottom se aligned) */}
          <div className="flex min-w-0 flex-col justify-between gap-[clamp(40px,4vw,80px)]">
            {/* Rotating badge: 188px (Adeco jaisa) */}
            <div className="aspect-square w-[clamp(150px,14vw,188px)] shrink-0 [&>*]:!h-full [&>*]:!w-full">
              <RotatingBadge text={overview.badgeText} />
            </div>
            <div className="flex flex-col gap-[clamp(20px,2.5vw,48px)]">
              {overview.paragraphs.map((p) => (
                <p
                  key={p.slice(0, 20)}
                  className="max-w-[360px] text-[clamp(18px,1.6vw,22px)] leading-[1.4] font-normal tracking-[-0.02em] text-[#000000] lg:text-[22px] max-md:max-w-none"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>

          {/* Middle: image 590 x 900 */}
          <img
            src={"/634-704x1240.jpg"}
            alt="Glass facade panel being installed on a high-rise"
            className="h-[clamp(420px,46.9vw,900px)] w-full object-cover max-md:h-auto max-md:aspect-[590/900] max-md:max-h-[640px]"
          />

          {/* Right: Vision / Mission + button (bottom pe) */}
          <div className="flex min-w-0 flex-col">
            {overview.blocks.map((b) => (
              <div
                key={b.title}
                className="border-t border-slate-200 pt-[clamp(24px,1.9vw,36px)] pb-[clamp(32px,3.4vw,66px)]"
              >
                <div className="flex items-start justify-between gap-4">
                  {/* Vision / Mission: 28px / line-height 1 / #000 */}
                  <h3 className="text-[28px] leading-[1] font-bold tracking-[-0.05em] text-[#000000]">
                    {b.title}
                  </h3>
                  <span className="mt-[0.3em] shrink-0 text-brand [&_svg]:size-[clamp(22px,1.6vw,30px)]">
                    <BookmarkIcon />
                  </span>
                </div>
                {/* Text: 18px / line-height 1.5 / #454545 (contrast 9.58) */}
                <p className="mt-[clamp(20px,2.9vw,40px)] max-w-[300px] text-[18px] leading-[1.5] font-normal tracking-[-0.02em] text-[#454545] max-md:max-w-none">
                  {b.text}
                </p>
              </div>
            ))}

            <a
              href={overview.cta.href}
              className="group mt-auto flex h-[clamp(56px,3.95vw,76px)] items-stretch self-start border border-[#111] text-[#111] transition-colors hover:border-brand hover:bg-brand hover:text-white max-md:mt-4"
            >
              <span className="flex items-center pr-[clamp(32px,4.5vw,86px)] pl-[clamp(20px,1.65vw,32px)] text-[clamp(16px,1.25vw,24px)] font-semibold tracking-[-0.02em]">
                {overview.cta.label}
              </span>
              <span className="grid w-[clamp(56px,3.95vw,76px)] place-items-center border-l border-[#111] transition-colors group-hover:border-white/40">
                <ArrowUpRight size={18} strokeWidth={2} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}