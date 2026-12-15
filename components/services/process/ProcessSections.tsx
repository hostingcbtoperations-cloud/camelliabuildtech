import { Button } from "@/components/ui/Button";
import type { ProcessService, ProcessIcon } from "@/lib/content/services/types";
import { pageContainer } from "@/components/ui/container";
import ProcessBenefitsList from "./ProcessBenefitsList";
 
/* ===== Same font (Switzer) + Adeco text styles ===== */
const sectionFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";
/* section title: 700 / line-height 1.05 / -0.04em / #000 (pehle 900 black tha) */
const h2 = "m-0 text-[clamp(32px,3.3vw,50px)] leading-[1.05] font-bold tracking-[-0.04em] text-[#000000]";
/* paragraph (Adeco p): 18px / 27px / -0.18px / #454545 */
const lead = "m-0 text-[clamp(16px,1.2vw,18px)] leading-[1.5] tracking-[-0.18px] text-[#454545] lg:text-[18px] lg:leading-[27px]";

/* ===== Same cut (labels / numbers / cards jaisa): upar-right + neeche-left kone kate ===== */
const clip = (px: number) => `polygon(0 0, calc(100% - ${px}px) 0, 100% ${px}px, 100% 100%, ${px}px 100%, 0 calc(100% - ${px}px))`;
const CARD_CLIP = clip(18);
const TILE_CLIP = clip(12);
const TAG_CLIP = clip(10);

/* ---------- Icons ---------- */
function Icon({ name }: { name: ProcessIcon }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "drafting":
      return (
        <svg {...common}>
          <path d="M4 20l4-1 11-11-3-3L5 16l-1 4z" />
          <path d="M14 6l3 3" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "scale":
      return (
        <svg {...common}>
          <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />
        </svg>
      );
    case "layers":
      return (
        <svg {...common}>
          <path d="M12 3l9 5-9 5-9-5 9-5z" />
          <path d="M3 13l9 5 9-5" />
        </svg>
      );
  }
}

/* ---------- Auto-scrolling image rows ---------- */
const rowSpeeds = ["38s", "46s", "42s"];
const tileWidths = ["w-[300px] max-md:w-[210px]", "w-[220px] max-md:w-[150px]"];

function buildRows(images: string[]): string[][] {
  if (images.length >= 6) return [0, 1, 2].map((r) => images.filter((_, i) => i % 3 === r));
  // Few images: every row uses all of them, starting from a different one
  return [0, 1, 2].map((r) => [...images.slice(r % images.length), ...images.slice(0, r % images.length)]);
}

function ImageMarquee({ images }: { images: string[] }) {
  if (!images.length) return null;

  const rows = buildRows(images);

  return (
    <div
      className="marquee-box relative flex flex-col gap-4 overflow-hidden bg-[#f4f4f4] py-5"
      style={{ clipPath: CARD_CLIP }}
    >
      <style>{`
        @keyframes marquee-left {
          from { transform: translateX(0) }
          to { transform: translateX(-50%) }
        }

        @keyframes marquee-right {
          from { transform: translateX(-50%) }
          to { transform: translateX(0) }
        }

        .marquee-track {
          animation-name: marquee-left;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        .marquee-track.reverse {
          animation-name: marquee-right;
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>

      {rows.map((row, r) => (
        <div
          key={r}
          className="overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
          }}
        >
          <div
            className={`marquee-track flex w-max ${
              r % 2 ? "reverse" : ""
            }`}
            style={{ animationDuration: rowSpeeds[r] }}
          >
            {[...row, ...row].map((src, i) => (
              <div
                key={i}
                aria-hidden={i >= row.length}
                style={{ clipPath: TILE_CLIP }}
                className={`group/tile relative mr-4 h-[180px] shrink-0 overflow-hidden bg-slate-200 max-md:h-[120px] ${
                  tileWidths[(i + r) % 2]
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 ease-out group-hover/tile:scale-110"
                />

                <span className="pointer-events-none absolute inset-0 bg-brand/0 transition-colors duration-300 group-hover/tile:bg-brand/10" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Intro + collage + banner ---------- */
export function ProcessIntro({ intro, banner }: { intro: ProcessService["intro"]; banner: ProcessService["banner"] }) {
  return (
    <section className={`${sectionFont} relative z-2 bg-[#FAF9F6] pt-24 max-md:pt-14`}>
      <div className={pageContainer}>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 className={h2}>{intro.title}</h2>
            <p className={`mt-8 ${lead}`}>
              {intro.highlight && <strong className="font-semibold text-[#000000]">{intro.highlight} </strong>}
              {intro.paragraphs[0]}
            </p>
            {intro.paragraphs.slice(1).map((p) => (
              <p key={p} className={`mt-5 ${lead}`}>
                {p}
              </p>
            ))}
            {/* common Button — "brand" = bhara hua (fill) variant */}
            <Button href={intro.button.href} variant="brand" className="mt-9">
              {intro.button.label}
            </Button>
          </div>

          <ImageMarquee images={intro.images} />
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={banner.image} alt="" className="mx-auto mt-20 aspect-[16/8] w-full max-w-[1100px] object-cover max-md:mt-12" />
      </div>
    </section>
  );
}

/* ---------- Why Camellia Buildtech ---------- */
export function ProcessWhy({ data }: { data: ProcessService["why"] }) {
  return (
    <section className={`${sectionFont} relative z-2 bg-[#f4f4f4] py-28 max-md:py-16`}>
      <div className={pageContainer}>
        <div className="mx-auto max-w-[820px] text-center">
          <h2 className={h2}>{data.title}</h2>
          <p className={`mt-5 ${lead}`}>{data.text}</p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((it) => (
            <div
              key={it.title}
              style={{ clipPath: CARD_CLIP }}
              className="group bg-[#FAF9F6] p-[clamp(24px,2vw,32px)] transition-colors duration-300 hover:bg-brand hover:text-white"
            >
              {/* icon box: same cut, bada */}
              <span
                style={{ clipPath: TAG_CLIP }}
                className="flex size-[clamp(48px,3.6vw,56px)] items-center justify-center bg-[#027DCD] text-white transition-colors duration-300 group-hover:bg-[#FAF9F6] group-hover:text-brand [&_svg]:size-[clamp(24px,1.8vw,28px)]"
              >
                <Icon name={it.icon} />
              </span>
              <h3 className="mt-6 text-[clamp(20px,1.6vw,26px)] leading-[1.1] font-bold tracking-[-0.04em] text-[#000000] group-hover:text-white">{it.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.6] tracking-[-0.16px] text-[#454545] group-hover:text-white/90">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Benefits (2-column accordion) ---------- */
export function ProcessBenefits({ data }: { data: ProcessService["benefits"] }) {
  return (
    <section className={`${sectionFont} relative z-2 bg-[#FAF9F6] py-28 max-md:py-16`}>
      <div className={pageContainer}>
        <div className="mx-auto max-w-[900px] text-center">
          <h2 className={h2}>{data.title}</h2>
          {data.text && <p className={`mt-5 ${lead}`}>{data.text}</p>}
        </div>

        {/* same accordion (service Benefits jaisa) — client component alag file me */}
        <ProcessBenefitsList items={data.items} />
      </div>
    </section>
  );
}