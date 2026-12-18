import type { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/ui/PageHero";
import CategoryIntro from "@/components/services/category/CategoryIntro";
import Capabilities from "@/components/services/category/Capabilities";
import { Button } from "@/components/ui/Button";
import { pageContainer } from "@/components/ui/container";
import { MultiLine } from "@/components/ui/MultiLine";
import { cn } from "@/lib/utils";
import type { CategoryService } from "@/lib/content/services/types";
import { buildMetadata } from "@/lib/seo"; // ★ SEO
import SeoJsonLd from "@/components/seo/SeoJsonLd"; // ★ SEO

/* ==========================================================================
   /services — Adeco "Services" page jaisa:
   Banner → What We Do (image + stats) → Our Focus (6 cards) → CTA
   Rakho: app/services/page.tsx
   Content neeche hai (intro, focus, cta) — text / slug / images yahin badlo.
   ========================================================================== */

const PATH = "/services"; // ★ SEO

// ★ SEO — admin se edit hoga; admin me khaali ho to ye default use hoga
export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(PATH, {
    title: "Services | CAD Drafting Services (CDS)",
    description:
      "BIM, Scan to BIM, CAD drafting & conversion and 3D rendering services for architects, engineers and builders — all in one place.",
    label: "Services",
  });
}

const href = (slug: string) => `/services/${slug}`;
/* picsum "?grayscale" = image pehle se black-white aati hai,
   isliye CSS `grayscale` filter ki zarurat nahi (scroll pe lag nahi hota) */
const dummy = (seed: string, w: number, h: number) => `https://picsum.photos/seed/${seed}/${w}/${h}?grayscale`; // asli images daalo

/* ---------- What We Do (CategoryIntro) ---------- */
const intro: CategoryService["intro"] = {
  tag: "What We Do",
  title: "Leading BIM & CAD\nservices partner",
  text: "We are your partners in turning design ideas into accurate, buildable documentation — dedicated to superior quality and exceptional service every step of the way.",
  button: { label: "Get In Touch", href: "/contact" },
  image: "/2151003670.webp",
  note: "We believe every model and drawing should be accurate, coordinated, and built around our clients' needs.",
  stats: [
    { value: "8+", label: "Countries served" },
    { value: "724+", label: "Projects completed" },
  ],
};

/* ---------- Our Focus (Capabilities) — 6 cards ---------- */
const focus: CategoryService["capabilities"] = {
  tag: "Our Focus",
  title: "We offer the best BIM & CAD solutions",
  items: [
    {
      icon: "building",
      title: "BIM Services",
      text: "Coordinated, data-rich BIM models that help you design, detect clashes and build with confidence.",
      href: href("bim-services"),
      image: "/515219387040.webp",
    },
    {
      icon: "scan",
      title: "Scan to BIM Services",
      text: "Raw laser scan point clouds turned into accurate 3D Revit models and AutoCAD 2D drawings.",
      href: href("scan-to-bim-services"),
      image: "/scannn.webp",
    },
    {
      icon: "cubes",
      title: "MEP BIM Services",
      text: "Clash-free mechanical, electrical and plumbing models coordinated with architecture and structure.",
      href: href("mep-bim-services"),
      image: "/299019048192.webp", // TODO: MEP ki apni image lagao
    },
    {
      icon: "chip",
      title: "Architectural BIM Services",
      text: "Detailed Revit models and documentation for architectural design, approvals and construction.",
      href: href("architectural-bim-services"),
      image: "/modern-building-blueprint-with-interior-design_1299106-20367.webp",
    },
    {
      icon: "compass",
      title: "CAD Drafting Services",
      text: "Plans, elevations, sections and construction drawings — from concept to construction-ready sets.",
      href: href("cad-drafting-services"),
      image: "/1762604172144.webp",
    },
    {
      icon: "layers",
      title: "CAD Conversion Services",
      text: "PDFs, sketches and 2D drawings converted into clean, editable and accurate CAD files.",
      href: href("cad-services"),
      image: "/163883830284.webp",
    },
  ],
};

/* ---------- CTA ---------- */
const cta = {
  title: "Ready to bring\nyour vision to life?",
  button: { label: "Request A Quote", href: "/contact" },
  image: "/cta-images.webp",
};

/** Adeco CTA (screenshot se naap, 1536px): 550px uncha, black-white image (halka shade),
 *  left 94px heading (2 lines), right outline button — dono vertically center.
 *
 *  Scroll performance:
 *   • CSS `grayscale` filter hataya – 1920px image pe filter har scroll frame repaint karata tha.
 *     Ab image khud black-white hai (picsum ?grayscale). Apni image lagao to usse bhi
 *     pehle se black-white export karo.
 *   • `content-visibility:auto` – jab tak section screen ke paas nahi aata, browser
 *     use render hi nahi karta.
 *   • width/height + decoding="async" – layout shift aur main-thread decode nahi. */
function ServicesCta() {
  return (
    <section className="relative -mb-1 z-2 overflow-hidden bg-[#111] [contain-intrinsic-size:auto_550px] [content-visibility:auto]">
      <img
        src={cta.image}
        alt=""
        width={1920}
        height={700}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />

      {/* Background Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/45"
      />

      {/* Centered Content */}
      <div
        className={cn(
          pageContainer,
          "relative flex min-h-[clamp(340px,35.8vw,550px)] flex-col items-center justify-center gap-[clamp(24px,2.6vw,40px)] py-[clamp(56px,6vw,96px)] text-center",
        )}
      >
        <h2 className="text-[clamp(40px,6.1vw,94px)] leading-[1] font-bold tracking-[-0.065em] text-white">
          <MultiLine lines={cta.title.split("\n")} />
        </h2>

        <Button
          href={cta.button.href}
          variant="outline-light"
          className="shrink-0"
        >
          {cta.button.label}
        </Button>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <SiteShell>
      <SeoJsonLd path={PATH} /> {/* ★ SEO — admin ka Schema (khaali ho to kuch nahi) */}
      <PageHero
        title="Services"
        image={"/33964.webp"}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
        mutedCurrent
      />
      <CategoryIntro intro={intro} />
      <Capabilities data={focus} />
      <ServicesCta />
    </SiteShell>
  );
}