import type { DetailService } from "@/lib/content/services/types";
import { cn, pad2 } from "@/lib/utils";
import { pageContainer } from "@/components/ui/container";
import SplitReveal from "@/components/ui/SplitReveal";

/* ================= CONFIG ================= */

const BRAND = "2,149,244";

/* Award-table jaisi ek row: (01) | bold text | ↗ — beech me patli line */
function ScopeRow({ item, n }: { item: string; n: number }) {
  return (
    <li className="group grid grid-cols-[clamp(44px,4vw,64px)_minmax(0,1fr)_auto] items-center gap-x-4 border-b border-[#e5e5e5] py-[clamp(16px,1.5vw,24px)] transition-colors duration-300 hover:border-brand">
      <span className="text-[clamp(15px,1.15vw,18px)] leading-none font-medium tracking-[-0.02em] text-[#8d8d8d] tabular-nums transition-colors duration-300 group-hover:text-brand">
        ({pad2(n)})
      </span>
      <span className="text-[clamp(18px,1.5vw,24px)] leading-[1.2] font-bold tracking-[-0.04em] text-[#000000]">{item}</span>
      <span aria-hidden="true" className="size-[18px] text-[#c4c7cc] transition-[color,transform] duration-300 group-hover:rotate-45 group-hover:text-brand">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-full">
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </span>
    </li>
  );
}

/* ================= PROPS ================= */

interface ScopeProps {
  data: DetailService["scope"];
}

/* ================= MAIN COMPONENT ================= */

export default function Scope({ data }: ScopeProps) {
  // Fix: data is possibly undefined
  if (!data) {
    return null;
  }

  const { title, text, image, items } = data;
  // HAMESHA: image LEFT side (sticky), list RIGHT side — rows kitni bhi hon

  return (
    <section className="relative z-2 overflow-x-clip bg-[#FAF9F6] py-[clamp(72px,8.5vw,130px)]">
      {/* ================= BLUEPRINT BACKGROUND =================
          NOTE: section pe overflow-hidden NAHI — wo sticky ko tod deta hai.
          overflow-x-clip side se bahar ka hissa kaatta hai, sticky chalta rehta hai. */}

      <div
        aria-hidden="true"
        className="bg-blueprint pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_55%_at_100%_0%,#000_0%,transparent_70%)]"
      />

      <div className={cn(pageContainer, "relative")}>
        {/* ================= HEADER ================= */}

        {/* Title + text: dono CENTER me, ek ke neeche ek */}
        <div className="mx-auto flex max-w-[960px] flex-col items-center gap-y-[clamp(16px,1.6vw,24px)] text-center">
          <SplitReveal
            text={title}
            className="text-center text-[clamp(32px,3.3vw,50px)] leading-[1.08] font-bold tracking-[-0.055em] text-[#0b0b0c]"
          />

          {text && (
            <p className="max-w-[720px] text-[clamp(15px,1.2vw,18px)] leading-[1.8] tracking-[-0.01em] text-[#5c6068]">
              {text}
            </p>
          )}
        </div>

        {/* ================= BODY: image LEFT | list RIGHT ================= */}

        <div className="mt-[clamp(40px,4.6vw,72px)] grid grid-cols-1 items-start gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-[clamp(32px,3.4vw,56px)]">
          {/* ================= IMAGE: hover pe STACKED CARDS =================
              Scroll karte waqt image left me tiki (sticky) rehti hai, list chalti rehti hai.
              Default: sirf image (koi border / shadow nahi), peeche ki layers chhupi.
              Hover: 2 gradient layers (light blue + brand) neeche-right khulti hain + kone me ghoomta gol badge */}
          <div className="group/img relative pr-[24px] pb-[24px] lg:sticky lg:top-[calc(var(--header-h,88px)+24px)] lg:self-start">
            {/* layer 2 (sabse peeche) — hover pe 24px khulti */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-[24px] bottom-[24px] bg-[linear-gradient(135deg,var(--color-brand)_0%,#027DCD_100%)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/img:translate-x-[24px] group-hover/img:translate-y-[24px]"
            />
            {/* layer 1 (beech) — hover pe 12px khulti */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-[24px] bottom-[24px] bg-[linear-gradient(135deg,#bae6fd_0%,#38bdf8_100%)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/img:translate-x-[12px] group-hover/img:translate-y-[12px]"
            />

            {/* image (sabse upar) — border nahi, shadow nahi */}
            <div className="relative overflow-hidden bg-[#eef2f6] ring-1 ring-black/5">
              <img
                src={image}
                alt=""
                loading="lazy"
                // image KATTI NAHI: apni asli ratio me poori dikhti hai (h-auto)
                className="block h-auto max-h-[720px] w-full object-contain transition-transform duration-[1.2s] ease-out group-hover/img:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover/img:opacity-60"
                style={{ background: `linear-gradient(to top, rgba(${BRAND},0.25) 0%, transparent 40%)` }}
              />

              {/* neeche patli brand line: hover pe left se poori bharti hai */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[4px] origin-left scale-x-0 bg-[linear-gradient(90deg,#38bdf8,var(--color-brand))] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/img:scale-x-100"
              />

              {/* hover pe: kone me ghoomta gol badge ("SCOPE OF WORK •") + beech me ↗ */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-[clamp(12px,1.4vw,20px)] right-[clamp(12px,1.4vw,20px)] grid size-[clamp(96px,8vw,124px)] scale-75 place-items-center rounded-full bg-[#0b1625]/85 text-white opacity-0 backdrop-blur-sm transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/img:scale-100 group-hover/img:opacity-100"
              >
                <svg viewBox="0 0 100 100" className="absolute inset-0 size-full motion-safe:animate-[spin_12s_linear_infinite]">
                  <defs>
                    <path id="scope-ring" d="M50 50 m-37 0 a37 37 0 1 1 74 0 a37 37 0 1 1 -74 0" />
                  </defs>
                  {/* textLength = gol ki poori lambai (2πr ≈ 232) -> text bina overlap ke poora gol bharta hai */}
                  <text className="fill-current text-[10px] font-bold uppercase">
                    <textPath href="#scope-ring" textLength="230" lengthAdjust="spacing">
                      Scope of work • Scope of work •{" "}
                    </textPath>
                  </text>
                </svg>
                <span className="grid size-[38%] place-items-center rounded-full bg-brand">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-[55%]">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </span>
              </span>
            </div>
          </div>

          {/* ================= SCOPE LIST — hamesha RIGHT side (rows kitni bhi hon) ================= */}
          <div>
            <ul>
              {items.map((item, i) => (
                <ScopeRow key={`${item}-${i}`} item={item} n={i + 1} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}