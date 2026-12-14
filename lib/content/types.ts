/* Service pages ke content types.
   3 templates hain:
   - "category"  → parent page   (BIM Services, Scan to BIM, CAD Services)
   - "detail"    → child + child-of-child pages (Architectural BIM, PDF to BIM ...)
   - "rendering" → 3D Rendering Services (alag design)                          */

import type { Faq, Link } from "@/types/content";

export interface Stat {
  value: string;
  label: string;
}

interface ServiceBase {
  slug: string;
  seo: { title: string; description: string };
  faq: { tag: string; title: string; text?: string; items: Faq[] };
  insights: { tag: string; title: string; text: string; articleSlugs: string[] };
  cta: { title: string; button: Link };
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
}

/* ---------- Detail (child / grandchild) ---------- */
export interface DetailService extends ServiceBase {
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
  approach: {
    title: string;
    text: string;
    steps: { title: string; points: string[] }[];
    ctaBox: { title: string; button: Link };
    image: string;
    /** sidebar "More Services" — current page apne aap highlight hota hai */
    moreServices: Link[];
  };
  whatSets: { title: string; text: string; items: { title: string; text: string }[] };
  scope: { title: string; text?: string; image: string; items: string[] };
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
}

export type ServicePage = CategoryService | DetailService | RenderingService;
