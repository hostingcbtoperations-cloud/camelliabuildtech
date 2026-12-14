/* Service pages ke content types.
   5 templates hain:
   - "category"       → parent page   (BIM Services, Scan to BIM, CAD Services)
   - "detail"         → child + child-of-child pages (Architectural BIM, PDF to BIM ...)
   - "rendering"      → 3D Rendering Services (alag design)
   - "process"        → CAD Drafting / CAD Conversion (5-step process)
   - "arch-rendering" → 3D Architectural Rendering Services                      */

import type { Faq, Link } from "@/types/content";
import type { ArchRenderingService } from "./arch-rendering.types";
import type { BeforeAfterData } from "@/components/services/detail/BeforeAfterSection";
import type { ImageTextData } from "@/components/services/detail/ImageTextSection";
import type { DataFormatsData } from "@/components/services/detail/DataFormatsTable";
import type { IndustriesData } from "@/components/services/detail/IndustriesGrid";

export type { ArchRenderingService };

export interface Stat {
  value: string;
  label: string;
}

interface ServiceBase {
  slug: string;
  seo: { title: string; description: string };
  faq: { tag: string; title: string; text?: string; items: Faq[] };
  insights: { tag: string; title: string; text: string; articleSlugs: string[] };
  cta: { title: string; text?: string; button: Link };
}

/** Naye global sections (Before/After, Image+Text, Data Formats, Industries).
 *  Optional: page me na ho to sharedSections wala default dikhta hai. */
export interface ExtraSections {
  conversion?: BeforeAfterData;
  modeling?: ImageTextData;
  dataFormats?: DataFormatsData;
  industries?: IndustriesData;
}

/* ---------- Category (parent) ---------- */
export type CapabilityIcon = "building" | "cubes" | "chip" | "scan" | "compass" | "layers";

export interface CategoryService extends ServiceBase {
  template: "category";
  hero: { title: string; image: string };
  intro: {
    tag: string;
    title: string;
    text: string;
    button: Link;
    image: string;
    note: string;
    stats: [Stat, Stat];
  };
  capabilities: {
    tag: string;
    title: string;
    items: { icon: CapabilityIcon; title: string; text: string; href: string; image: string }[];
  };
  projects: { title: string; items: { tag: string; title: string; image: string; href: string }[] };
  lod?: { tag: string; title: string; text: string; items: { title: string; level: string; text: string; image: string }[] };
  deliverables?: any; // TODO: replace with your Deliverables data shape
  formService?: any; // TODO: replace with the type of FaqWithForm's defaultService
}

/* ---------- Detail (child / grandchild) ---------- */
export interface DetailService extends ServiceBase, ExtraSections {
  template: "detail";
  hero: { title: string; image: string };
  intro: {
    title: string;
    paragraphs: string[];
    highlight: string;
    after: string[];
    features: { title: string; text: string }[];
    image: string;
  };
  /** optional: jis page pe nahi hai (jaise Scan to CAD) wahan section nahi dikhega */
  approach?: {
    title: string;
    text: string;
    steps: { title: string; points: string[] }[];
    ctaBox: { title: string; button: Link };
    image: string;
    /** sidebar "More Services" — current page apne aap highlight hota hai */
    moreServices: Link[];
  };
  whatSets?: { title: string; text: string; items: { title: string; text: string }[] };
  scope?: { title: string; text?: string; image: string; items: string[] };
  benefits: { title: string; items: { title: string; text: string }[] };
}

/* ---------- 3D Rendering ---------- */
export interface RenderingService extends ServiceBase {
  template: "rendering";
  hero: { title: string; subtitle: string; image: string };
  stats: Stat[];
  showcase: { title: string; items: { title: string; image: string }[] };
  why: { title: string; items: { title: string; text: string; image: string; caption: string }[] };
  testimonials: {
    items: {
      quote: string;
      authors: { name: string; role: string; company: string; avatar: string }[];
      image: string;
      tag: string;
      location: string;
      project: string;
    }[];
  };
  /** optional: "Why … Matters Today" — challenge vs answer cards */
  matters?: {
    title: string;
    text: string;
    challenge: { title: string; text: string };
    answer: { title: string; text: string };
  };
}
/* ---------- Process (CAD Drafting / CAD Conversion) ---------- */
export type ProcessIcon = "drafting" | "shield" | "scale" | "layers";

export interface ProcessService extends ServiceBase, ExtraSections {
  template: "process";
  hero: { title: string; image: string };
  intro: { title: string; highlight: string; paragraphs: string[]; button: Link; images: string[] };
  banner: { image: string };
  process: {
    title: string;
    text: string;
    steps: { number: string; title: string; text: string; image: string }[];
  };
  why: { title: string; text: string; items: { icon: ProcessIcon; title: string; text: string }[] };
  benefits: { title: string; text: string; items: { title: string; text: string }[] };
  cta: { title: string; text?: string; button: Link };
}

export type ServicePage =
  | CategoryService
  | DetailService
  | RenderingService
  | ProcessService
  | ArchRenderingService;