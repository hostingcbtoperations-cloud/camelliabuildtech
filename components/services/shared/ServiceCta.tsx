import type { Link } from "@/types/content";
import { Button } from "@/components/ui/Button";
import { MultiLine } from "@/components/ui/MultiLine";
import { pageContainer } from "@/components/ui/container";
import { cn } from "@/lib/utils";

/* Default background (jab admin me image na di ho) */
const DEFAULT_BG = "/851-1920x900.jpg";
/* Default overlay (andhera) — 0 = bilkul nahi, 100 = poora kaala */
const DEFAULT_OVERLAY = 75;

/* 0–100 ke beech rakho; galat value aaye to default */
const toOverlay = (v: unknown) => {
  const n = typeof v === "string" ? parseFloat(v) : typeof v === "number" ? v : NaN;
  return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : DEFAULT_OVERLAY;
};

/** Dark image ke upar bada heading + common outline Button.
 *  Admin se badal sakte ho:  cta.image  (background image URL)  aur  cta.overlay  (0–100, kitna andhera) */
export default function ServiceCta({
  title,
  button,
  image,
  overlay,
}: {
  title: string;
  button: Link;
  /** background image URL — khali ho to default image */
  image?: string;
  /** overlay ka andhera 0–100 (default 75) */
  overlay?: number | string;
}) {
  const bg = image?.trim() || DEFAULT_BG;
  const o = toOverlay(overlay) / 100; // 0–1
  const top = o.toFixed(2);
  const bottom = Math.min(1, o + 0.1).toFixed(2); // neeche thoda zyada dark (text saaf padhe)

  return (
    <section
      style={{ backgroundImage: `url('${"/cta-images.webp"}')` }}
      className="relative z-2 overflow-hidden bg-midnight bg-cover bg-center py-[clamp(80px,9vw,140px)] text-white"
    >
      {/* Adeco jaisi vertical glass strips, neeche ki taraf */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background:repeating-linear-gradient(to_right,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.015)_50px,transparent_100px,rgba(0,0,0,0.08)_149px,rgba(255,255,255,0.1)_150px)] [mask-image:linear-gradient(to_top,#000_0%,transparent_70%)]"
      />

      <div className={cn(pageContainer, "relative text-center")}>
        <h2 className="mx-auto max-w-[1100px] text-[clamp(32px,4.2vw,64px)] leading-[1.05] font-bold tracking-[-0.055em]">
          {/* content me "\n" = nayi line */}
          <MultiLine lines={title.split("\n")} />
        </h2>

        {/* common outline Button (dark bg pe white outline, same hover animation) */}
        <div className="mt-[clamp(28px,3vw,44px)] flex justify-center">
          <Button href={button.href} variant="outline-light">
            {button.label}
          </Button>
        </div>
      </div>
    </section>
  );
}