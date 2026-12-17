import type { ReactNode } from "react";
import type { CategoryService } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { MultiLine } from "@/components/ui/MultiLine";
import { SectionTag } from "@/components/ui/SectionTag";

/* -------------------------------------------------------------------------- */
/*  Adeco "What we do" jaisa (screenshot se naap, 1536px desktop):            */
/*  tag → 2 line bada title → [badi image | text + button]                    */
/*  image ke neeche-right 2 stat boxes overlap, image ke neeche bold note     */
/*  Content wahi — sirf design                                                 */
/* -------------------------------------------------------------------------- */

/* -------- NAYE icons: duotone (halka bhara hissa + saaf line) -------- */
const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "size-full",
} as const;
const soft = { fill: "currentColor", fillOpacity: 0.2, stroke: "none" } as const;

/* Engineer / experience: hard hat (dome bhara, brim, beech ki ridge) */
const HardHat = () => (
  <svg {...iconProps}>
    <path {...soft} d="M4 15a8 8 0 0 1 16 0z" />
    <path d="M4 15a8 8 0 0 1 16 0" />
    <path d="M10 7.4V5.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1.9M10 15v-4.5M14 15v-4.5" />
    <path d="M3 15h18a1 1 0 0 1 1 1v1a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 17v-1a1 1 0 0 1 1-1z" />
  </svg>
);

/* Projects: building + crane (construction) */
const Building = () => (
  <svg {...iconProps}>
    <path {...soft} d="M4 21V9.5h8.5V21z" />
    <path d="M4 21V9.5h8.5V21" />
    <path d="M6.5 12.5h1M9 12.5h1M6.5 15.5h1M9 15.5h1M6.5 18.5h1M9 18.5h1" />
    <path d="M16 21V3.5M16 3.5h5.5M16 3.5l-5 3M16 6.5l2.5-3M20.5 3.5v3.5" />
    <path d="M20.5 7v1a1 1 0 1 1-1.2 1" />
    <path d="M2.5 21h19" />
  </svg>
);

/* Logo: /Favicon-White.png (public folder) — card ke right side me, STABLE (koi animation nahi) */
const Emblem = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src="/Favicon-White.png"
    alt=""
    aria-hidden="true"
    draggable={false}
    className="size-full object-contain select-none"
  />
);

/* Adeco jaisa same font: Switzer */
const sectionFont = "font-[family-name:'Switzer',Helvetica,Arial,sans-serif]";

/* sizes (Adeco 1536px pe): image 604px, stats image-top se kam se kam 358px neeche */
const IMG_H = "clamp(360px,39.3vw,604px)";
const STATS_TOP = "clamp(220px,23.3vw,358px)";

/* Adeco font stack — title + description dono me same */
const SWITZER = "font-[family-name:'Switzer',Helvetica,Arial,sans-serif]";

export default function CategoryIntro({ intro }: { intro: CategoryService["intro"] }) {
  const [s1, s2] = intro.stats;
  return (
    <section className={cn(sectionFont, "relative z-2 bg-[#FAF9F6] pt-[clamp(64px,9vw,140px)] pb-[clamp(64px,8vw,125px)]")}>
      <div className={pageContainer}>
        {/* Tag: SectionLabel / SectionTag wala same component (14px / 700, 29px box, kate corners) */}
        <SectionTag>{intro.tag}</SectionTag>

        {/* Main title (Adeco CSS): Switzer / 80px / 700 / line-height 80px / letter-spacing -3.2px
            chhoti screen pe 42px tak (line-height 1, -0.04em = same ratio) */}
        <h2
          className={cn(
            SWITZER,
            "m-0 mt-[clamp(20px,2.6vw,40px)] text-left text-[#000000]",
            "text-[clamp(42px,5.2vw,80px)] leading-[1] font-bold tracking-[-0.04em]",
            "lg:text-[80px] lg:leading-[80px] lg:tracking-[-3.2px]",
          )}
        >
          <MultiLine lines={intro.title.split("\n")} />
        </h2>

        {/* ---------------- Image | text, stats overlap ---------------- */}
        <div
          className={cn(
            "relative mt-[clamp(36px,5vw,76px)] grid grid-cols-1 gap-y-8",
            "lg:grid-cols-[minmax(0,66fr)_minmax(0,28fr)] lg:grid-rows-[auto_1fr] lg:gap-x-[6.5%] lg:gap-y-0",
          )}
          style={{ ["--stats-top" as string]: STATS_TOP }}
        >
          {/* Left: image + note */}
          <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <img src={intro.image} alt="" className="block w-full object-cover" style={{ height: IMG_H }} />
            {/* note (Adeco h6 CSS): 20px / line-height 20px (1) / letter-spacing -0.8px (-0.04em) / #000 / bold */}
            <div className="mt-[clamp(32px,7.5vw,115px)] max-lg:mt-8">
              <h6 className="m-0 max-w-[408px] lg:max-w-[clamp(200px,100vw-810px,408px)] text-[clamp(18px,1.3vw,20px)] leading-[1] font-bold tracking-[-0.04em] text-[#000000] lg:text-[20px] lg:leading-[20px] lg:tracking-[-0.8px]">
                {intro.note}
              </h6>
            </div>
          </div>

          {/* Right: text + outline button. Row 1 ki height = text + button + gap (kam se kam STATS_TOP),
              isliye text kitna bhi lamba ho, stats hamesha button ke neeche se shuru honge */}
          <div className="max-lg:order-first lg:col-start-2 lg:row-start-1 lg:min-h-(--stats-top) lg:pb-12">
            {/* Description (Adeco CSS): Switzer / 18px / line-height 27px / letter-spacing -0.18px / #454545 / margin 0 */}
            <p
              className={cn(
                SWITZER,
                "m-0 box-border text-start text-[18px] leading-[27px] font-normal tracking-[-0.18px] text-[#454545] normal-case",
              )}
            >
              {intro.text}
            </p>
            <Button href={intro.button.href} variant="outline" className="mt-[clamp(24px,2.9vw,44px)]">
              {intro.button.label}
            </Button>
          </div>

          {/* Stats: desktop pe row 2 me, image ke neeche-right overlap (absolute nahi), chhoti screen pe neeche.
              Width kam se kam 52.8%; number lamba ho to box khud chauda hota hai (min-content), font nahi badalta */}
          <div className="grid grid-cols-[repeat(2,minmax(min-content,1fr))] max-sm:grid-cols-1 lg:relative lg:z-1 lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:w-min lg:min-w-[52.8%] lg:self-start lg:justify-self-end">
            <StatBox icon={<HardHat />} stat={s1} className="bg-[#d2deea] text-[#273862]" />
            <StatBox icon={<Building />} stat={s2} className="bg-brand text-white" extra={<Emblem />} />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatBox({ icon, stat, className, extra }: { icon: ReactNode; stat: { value: string; label: string }; className: string; extra?: ReactNode }) {
  return (
    <div
      className={cn(
        "relative flex flex-col justify-between gap-y-8 overflow-hidden px-[clamp(24px,3.9vw,61px)] pt-[clamp(32px,4.8vw,74px)] pb-[clamp(32px,4.2vw,65px)]",
        "min-h-[clamp(300px,35.2vw,540px)] max-sm:min-h-[280px]",
        className,
      )}
    >
      {/* icon: bada (pehle 51px, ab 72px tak) */}
      <span className="block size-[clamp(56px,4.7vw,72px)]">{icon}</span>
      {/* logo: right side, kone se thoda andar (katta nahi) */}
      {extra && (
        <span className="pointer-events-none absolute top-[clamp(24px,3vw,48px)] right-[clamp(20px,2.6vw,40px)] size-[clamp(80px,8.5vw,130px)] opacity-90">
          {extra}
        </span>
      )}
      <div>
        {/* count (Adeco counter-number CSS): 81.28px / 700 / line-height 81.28px (1) / letter-spacing -3.2512px (-0.04em)
            rang: pehle box me #273862, doosre me white (box ka text color) */}
        <p className="m-0 block text-[clamp(52px,5.3vw,81.28px)] leading-[1] font-bold tracking-[-0.04em] lg:text-[81.28px] lg:leading-[81.28px] lg:tracking-[-3.2512px]">
          {stat.value}
        </p>
        {/* label (Adeco .elementor-element-79fe6ce CSS): 18px / line-height 27px / letter-spacing -0.18px /
            underline / normal weight / width ~228px (isliye 2 line me tootta hai).
            Andar number + agla shabd ("25 years", "500 projects") <strong> 600 me */}
        <p className="relative mt-[clamp(8px,0.9vw,14px)] max-w-[228px] text-[clamp(16px,1.2vw,18px)] leading-[1.5] font-normal tracking-[-0.18px] underline decoration-1 underline-offset-[5px] lg:text-[18px] lg:leading-[27px]">
          {boldNumber(stat.label)}
        </p>
      </div>
    </div>
  );
}

/* "With over 25 years of experience" -> "25 years" bold (600), baaki normal */
function boldNumber(text: string): ReactNode {
  const m = text.match(/\d[\d,.]*\+?\s+\S+/);
  if (!m || m.index === undefined) return text;
  return (
    <>
      {text.slice(0, m.index)}
      <strong className="font-semibold">{m[0]}</strong>
      {text.slice(m.index + m[0].length)}
    </>
  );
}