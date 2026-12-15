import { totalProjects, whyPanels } from "@/lib/content/home";
import { cn, pad2 } from "@/lib/utils";
import { MultiLine } from "@/components/ui/MultiLine";
import CraneHook from "@/components/ui/CraneHook";
import WhyCount from "./WhyCount";
import SectionLabel from "@/components/ui/SectionLabel";

/* Header/Hero jaisa font: Switzer */
const sectionFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

/* Right panel ka background: #1A1A1A -> white text ka contrast 17.4 (Adeco jaisa) */
const DARK = "bg-[#1A1A1A]";

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      className={cn(
        sectionFont,
        "relative z-2 grid grid-cols-2 items-start [--why-h:100vh] max-md:grid-cols-1",
        DARK,
      )}
    >
      {/* Left: panels ek ke upar ek stack */}
      <div className="relative">
        {whyPanels.map((p, i) => (
          <div
            key={i}
            style={{ backgroundImage: `url('${p.bg}')` }}
            // flex center: white card panel ke beech me (upar-neeche + left-right), original jaisa
            className="sticky top-0 flex h-(--why-h) min-h-[560px] items-center justify-center overflow-hidden bg-[#2a3547] bg-cover bg-center not-first:shadow-[0_-22px_40px_rgba(0,10,30,0.35)] max-md:h-[560px] max-md:min-h-0 max-md:px-6"
          >
            {/* Adeco jaisa: photo pe koi dark overlay nahi */}

            {/* White card: panel ke beech me centered (width ~57%) */}
            <div
              className={
                "relative flex w-[57%] min-h-[420px] flex-col justify-between bg-[#FAF9F6] " +
                "px-[clamp(28px,3.2vw,60px)] pt-[clamp(56px,4.4vw,72px)] pb-[clamp(40px,3.4vw,60px)] " +
                "max-lg:w-[76%] " +
                "max-md:min-h-[400px] max-md:w-full max-md:px-6 max-md:pt-12 max-md:pb-8"
              }
            >
              {/* Number badge: chhota, card ke upar se bahar nikla hua */}
              {/* Adeco jaisa: ~46px badge, aadha card ke upar bahar, kata kona */}
              <span className="absolute -top-[22px] left-[clamp(28px,3.2vw,60px)] grid size-[46px] place-items-center bg-accent text-[18px] leading-none font-bold tracking-[-0.02em] text-white clip-corner-10 max-md:left-6">
                {pad2(i + 1)}
              </span>

              {/* Title — Adeco h4: 35.84px / line-height 35.84px / -1.4336px (-0.04em) / 700 / #000 / width 280 / margin 0 */}
              <h3 className="m-0 max-w-[280px] text-[clamp(28px,2.6vw,35.84px)] leading-[1] font-bold tracking-[-0.04em] text-[#000000] lg:text-[35.84px] lg:leading-[35.84px] lg:tracking-[-1.4336px] max-md:text-[32px]">
                <MultiLine lines={p.title} />
              </h3>

              {/* Paragraph — Adeco p: 18px / line-height 27px / -0.18px / #454545 / width 280 / margin 0 */}
              <p className="m-0 max-w-[280px] text-[18px] leading-[27px] font-normal tracking-[-0.18px] text-[#454545] max-md:max-w-none max-md:text-[17px]">
                {p.text}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Right: sticky panel (Adeco jaisa plain dark, koi blue gradient nahi) */}
      <div
        className={cn(
          "sticky top-0 min-h-(--why-h) overflow-hidden max-md:relative max-md:top-0 max-md:-order-1 max-md:h-auto max-md:min-h-0 max-md:pb-10",
          DARK,
        )}
      >
        {/* Neeche ka glow (Adeco jaisa): neeche se brand color upar fade, left me halka -> right me strong,
            upar vertical glass strips. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%]">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, var(--color-brand) 0%, color-mix(in srgb, var(--color-brand) 75%, transparent) 20%, color-mix(in srgb, var(--color-brand) 35%, transparent) 50%, transparent 85%)",
              maskImage: "linear-gradient(to right, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.75) 45%, black 100%)",
              WebkitMaskImage: "linear-gradient(to right, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.75) 45%, black 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "repeating-linear-gradient(to right, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.02) 40px, rgba(0,0,0,0) 70px, rgba(0,0,0,0.3) 86px, rgba(255,255,255,0.08) 87px)",
              maskImage: "linear-gradient(to top, black 0%, black 40%, transparent 90%)",
              WebkitMaskImage: "linear-gradient(to top, black 0%, black 40%, transparent 90%)",
            }}
          />
        </div>

        {/* Original right container (ca08101):
              display flex / column / justify-content space-between / padding 150px 20px /
              bg #1a1a1a / color #454545 / 18px / 27px / -0.18px / height = screen (sticky) */}
        <div className="relative flex min-h-(--why-h) flex-col justify-between px-[20px] py-[150px] text-[18px] leading-[27px] tracking-[-0.18px] text-[#454545] max-md:min-h-0 max-md:px-6 max-md:pt-14 max-md:pb-0">
          {/* Content group: label + title + paragraph + count (original jaisa count paragraph ke theek neeche) */}
          <div>
          {/* Label: padding 0 20px 2px (height 29px), margin-bottom 30px, 10px kate corners */}
          <SectionLabel compact>Why Choose Us</SectionLabel>

          {/* Title: fixed 80px / 700 / line-height 80px / -3.2px / white (desktop pe hamesha 80px) */}
          <h2 className="relative z-1 m-0 mb-4 max-w-[720px] text-[80px] leading-[80px] font-[600] tracking-[-3.2px] text-white max-lg:text-[clamp(40px,7vw,80px)] max-lg:leading-[1] max-lg:tracking-[-0.04em] max-md:text-[clamp(40px,11vw,60px)]">
            We Keep an Eye on Every Detail
          </h2>

          {/* Paragraph (original): 22px / line-height 33px / -0.18px / #8d8d8d / margin 0 /
              poori width (~592px = container - 40px padding). Upar ka gap title ke mb-4 se. */}
          <p className="relative z-1 m-0 w-full text-[22px] leading-[33px] font-normal tracking-[-0.18px] text-[#8d8d8d] max-lg:text-[clamp(16px,2.2vw,22px)] max-lg:leading-[1.5] max-md:text-[17px]">
            We work to fully understand our clients&apos; definitions of success, tailoring our BIM, CAD, and engineering solutions to best suit their
            needs and provide maximum value.
          </p>

          {/* Count: paragraph ke theek neeche, upar koi extra gap nahi (styles WhyCount.tsx me) */}
          <div className="relative z-1 mt-0 shrink-0 text-left max-md:mt-6">
            <WhyCount total={totalProjects} />
          </div>
          </div>
        </div>


        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-[7%] w-[clamp(56px,5.5vw,104px)] origin-top animate-swing-sm max-md:right-6 max-md:w-12"
        >
          <CraneHook id="why" />
        </div>
      </div>
    </section>
  );
}