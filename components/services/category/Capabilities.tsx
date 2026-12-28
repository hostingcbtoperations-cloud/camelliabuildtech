import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CapabilityIcon, CategoryService } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";
import { Button } from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Adeco "Our Focus" jaisa (screenshot se naap, 1536px desktop):             */
/*  grey bg · center tag + bada 2-line title · 3 white cards                  */
/*  card: upar bahar nikla brand icon box (do kone kate) → bada title →      */
/*  line → text → neeche poori width image (hover pe "Learn More" box)        */
/*                                                                            */
/*  Smooth scroll (lag fix):                                                  */
/*   • next/image + `sizes` → card jitni choti image (poori 2000px nahi)      */
/*   • hover pe sirf transform / opacity animate (no transition-all/filter)   */
/*   • section par content-visibility:auto → door ho to render skip          */
/*   • server component – koi scroll listener / JS nahi                       */
/* -------------------------------------------------------------------------- */

type Props = { data: CategoryService["capabilities"] };

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/* halka bhara hissa (duotone look) — white icon pe 22% white fill */
const soft = { fill: "currentColor", fillOpacity: 0.22, stroke: "none" } as const;

/* -------- Icons: duotone (halka fill + saaf line), BIM / CAD theme -------- */
const icons: Record<CapabilityIcon, ReactNode> = {
  /* Architectural: do towers + khidkiyan + darwaza + zameen ki line */
  building: (
    <>
      <path {...soft} d="M4 21V7l6-3v17zM14 21V10h6v11z" />
      <path d="M4 21V7l6-3v17M14 21V10h6v11M2.5 21h19" />
      <path d="M6.5 9h1.5M6.5 12h1.5M6.5 15h1.5M16 13h2M16 16h2" />
      <path d="M10 21v-3.5h4V21" />
    </>
  ),
  /* 3D BIM model: isometric cube stack, upar wala face bhara */
  cubes: (
    <>
      <path {...soft} d="M12 3l4 2.3L12 7.6 8 5.3z" />
      <path d="M12 3l4 2.3v4.6L12 12.2 8 9.9V5.3zM8 5.3l4 2.3 4-2.3M12 7.6v4.6" />
      <path d="M7.5 12.5l4 2.3v4.6l-4 2.3-4-2.3v-4.6zM3.5 14.8l4 2.3 4-2.3M7.5 17.1v4.6" />
      <path d="M16.5 12.5l4 2.3v4.6l-4 2.3-4-2.3v-4.6zM12.5 14.8l4 2.3 4-2.3M16.5 17.1v4.6" />
    </>
  ),
  /* MEP / systems: chip + circuit lines + beech me pulse */
  chip: (
    <>
      <rect {...soft} x="6" y="6" width="12" height="12" rx="2" />
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9 2.5V6M12 2.5V6M15 2.5V6M9 18v3.5M12 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" />
      <path d="M8.5 12h1.8l1-2 1.4 4 1-2h1.8" />
    </>
  ),
  /* Scan to BIM: scanner frame + point cloud dots + chalti scan line */
  scan: (
    <>
      <path d="M3.5 8V5a1.5 1.5 0 0 1 1.5-1.5h3M16 3.5h3A1.5 1.5 0 0 1 20.5 5v3M20.5 16v3a1.5 1.5 0 0 1-1.5 1.5h-3M8 20.5H5A1.5 1.5 0 0 1 3.5 19v-3" />
      <path {...soft} d="M7 12h10v4.5H7z" />
      <path d="M6.5 12h11" />
      <g fill="currentColor" stroke="none">
        <circle cx="8.5" cy="8.5" r="0.9" />
        <circle cx="12" cy="7.5" r="0.9" />
        <circle cx="15.5" cy="9" r="0.9" />
        <circle cx="9.5" cy="15" r="0.9" />
        <circle cx="14" cy="16" r="0.9" />
      </g>
    </>
  ),
  /* CAD drafting: compass + arc + ruler line */
  compass: (
    <>
      <path {...soft} d="M5 19.5a9 9 0 0 1 14 0z" />
      <circle cx="12" cy="4.5" r="1.8" />
      <path d="M11.2 6.2 7 17M12.8 6.2 17 17M8.4 13.5h7.2" />
      <path d="M3.5 20.5h17" />
      <path d="M5 19.5a9 9 0 0 1 14 0" strokeDasharray="1.5 2" />
    </>
  ),
  /* 3D rendering / layers: teen parat, upar wali bhari */
  layers: (
    <>
      <path {...soft} d="m12 3 9 4.8-9 4.8-9-4.8z" />
      <path d="m12 3 9 4.8-9 4.8-9-4.8z" />
      <path d="m3 12 9 4.8 9-4.8" />
      <path d="m3 16.2 9 4.8 9-4.8" />
    </>
  ),
};

/* icon box: do kone kate (top-right + bottom-left), 19px cut — Adeco CSS jaisa
   polygon(0 0, calc(100% - 19px) 0, 100% 19px, 100% 100%, 19px 100%, 0 calc(100% - 19px)) */
const ICON_CUT = "[clip-path:polygon(0_0,calc(100%_-_19px)_0,100%_19px,100%_100%,19px_100%,0_calc(100%_-_19px))]";

/* Adeco font stack */
const SWITZER = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif]";

/* Auto grid: card ke count ke hisaab se column (max 3)
   1 card -> 1 column (center) · 2 card -> 2 column · 3 ya zyada -> 3 column */
const gridFor = (count: number) => {
  if (count === 1) return { cols: "mx-auto max-w-[620px] grid-cols-1", sizes: "(min-width:640px) 620px, 100vw" };
  if (count === 2) return { cols: "sm:grid-cols-2", sizes: "(min-width:640px) 50vw, 100vw" };
  return { cols: "sm:grid-cols-2 lg:grid-cols-3", sizes: "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" };
};

export default function Capabilities({ data }: Props) {
  const grid = gridFor(data.items.length);

  return (
    <section
      className={cn(
        "relative bg-[#f3f4f6] py-[clamp(72px,8vw,120px)]",
        // render skip jab tak section screen ke paas na aaye → scroll smooth
        "[content-visibility:auto] [contain-intrinsic-size:auto_1500px]",
      )}
    >
      <div className={pageContainer}>
        {/* ---------- center tag + 2-line title ---------- */}
        <div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
          <SectionLabel align="center">{data.tag}</SectionLabel>
          {/* Section title (Adeco CSS): Switzer / 80px / 700 / line-height 80px / letter-spacing -3.2px / center
              chhoti screen pe 40px tak (line-height 1, -0.04em = same ratio) */}
          <h2
            className={cn(
              SWITZER,
              "m-0 text-center text-balance text-black",
              "text-[clamp(40px,5.2vw,80px)] leading-[1] font-bold tracking-[-0.04em]",
              "lg:text-[80px] lg:leading-[80px] lg:tracking-[-3.2px]",
            )}
          >
            {data.title}
          </h2>
        </div>

        {/* ---------- cards ---------- */}
        <ul className={cn("mt-[clamp(64px,6vw,96px)] grid gap-x-6 gap-y-16", grid.cols)}>
          {data.items.map((item, i) => (
            <li key={item.href} className="group relative flex flex-col bg-[#FAF9F6]">
              {/* brand icon (Adeco svg CSS, DevTools se): SVG KHUD hi box hai —
                  80 x 80 / display block / padding 22px / bg primary / clip-path 19px
                  -> andar icon EXACT 36 x 36. Card se 20px upar bahar, left 40px (title ke saath line me).
                  viewBox "2 2 20 20": icon ka khali margin kaat diya, taaki drawing poore 36px bhare
                  (pehle 24 ka viewBox tha -> drawing ~30px ki dikhti thi, Adeco se chhoti) */}
              <svg
                viewBox="2 2 20 20"
                aria-hidden="true"
                {...stroke}
                className={cn(
                  "absolute -top-[20px] left-[clamp(24px,2.6vw,40px)] z-[1]",
                  "box-border block size-[80px] shrink-0 overflow-hidden p-[22px]",
                  // hover pe koi movement nahi — icon hamesha stable
                  "bg-brand text-white",
                  ICON_CUT,
                )}
              >
                {icons[item.icon]}
              </svg>

              {/* text part — padding left/right icon ke saath same (40px desktop);
                  pt: icon box ka 60px andar + 32px gap */}
              <div className="flex flex-1 flex-col px-[clamp(24px,2.6vw,40px)] pb-8 pt-[92px]">
                {/* Card title (Adeco h4 CSS): Switzer / 35.84px / 700 / line-height 35.84px / letter-spacing -1.4336px
                    chhoti screen pe 26px tak (line-height 1, -0.04em = same ratio) */}
                <h3
                  className={cn(
                    SWITZER,
                    "m-0 text-black",
                    "text-[clamp(26px,2.8vw,35.84px)] leading-[1] font-bold tracking-[-0.04em]",
                    "lg:text-[35.84px] lg:leading-[35.84px] lg:tracking-[-1.4336px]",
                  )}
                >
                  <Link prefetch={false} href={item.href} className="outline-none after:absolute after:inset-0 after:z-0 focus-visible:underline">
                    {item.title}
                  </Link>
                </h3>
                <span aria-hidden="true" className="my-6 block h-px w-full bg-black/10" />
                {/* Description (Adeco CSS): Switzer / 18px / line-height 27px / letter-spacing -0.18px / #454545 / margin 0 */}
                <p className={cn(SWITZER, "m-0 text-[18px] leading-[27px] font-normal tracking-[-0.18px] text-[#454545]")}>
                  {item.text}
                </p>
              </div>

              {/* image – poori width, neeche; hover pe "Learn More" */}
              {/* image box (Adeco CSS): position relative / overflow hidden / height = padding-top 257.542px
                  on width 394.885px -> ratio 394.885 : 257.542 (har screen pe same shape) */}
              <div className="relative aspect-[394.885/257.542] w-full overflow-hidden bg-[#e5e7eb]">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes={grid.sizes}
                  quality={70}
                  loading={i < 3 ? "eager" : "lazy"}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                {/* Learn More box – sirf opacity + transform animate (sasta) */}
                <div
                  className={cn(
                    // hover pe poori image pe black overlay (inset 0) — white outline button saaf dikhe
                    "absolute inset-0 z-[2] grid place-items-center bg-black/50 opacity-0 transition-opacity duration-300",
                    "group-hover:opacity-100 group-focus-within:opacity-100",
                  )}
                >
                  <div className="translate-y-3 transition-transform duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0">
                    {/* outline-light: white border + white text, bg transparent — black overlay pe saaf dikhe */}
                    <Button href={item.href} variant="outline-light" tabIndex={-1} aria-hidden="true">
                      Explore More
                    </Button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}