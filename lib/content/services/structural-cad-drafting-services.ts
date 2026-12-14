import type { ProcessService } from "./types";
import { dummy } from "./helpers";

// NOTE: images abhi dummy hain — downloads ka screenshot bhejo to "/filename" paths laga denge.
// Content matched to the live page: camelliabuildtech.com/services/structural-cad-drafting-services
// Original page sections: Intro (collage) → Banner → 6-step Process → Why Camellia → Benefits
// → FAQ → CTA → Insights
export const structuralCadDraftingServices: ProcessService = {
  template: "process",
  slug: "structural-cad-drafting-services",

  /* ================= SEO ================= */
  seo: {
    title: "Structural CAD Drafting Services",
    description:
      "Structural CAD drafting that turns engineering designs into code-compliant, construction-ready drawings — framing plans, GA drawings, foundation plans, rebar detailing and more.",
  },

  /* ================= HERO ================= */
  hero: {
    title: "Structural CAD Drafting Services",
    image: dummy("structural-cad-drafting-hero", 1920, 750),
  },

  /* ================= INTRO ================= */
  // Original par highlight line nahi hai
  intro: {
    title: "Precision Structural Documentation. Build with Certainty.",
    highlight: "",
    paragraphs: [
      "Structural CAD Drafting serves as the vital link between the engineering calculations and the implementation process on site. Structural drafting at Camellia Buildtech converts structural designs into drawings that are ready to be built according to code.",
    ],
    button: { label: "Request a Quote", href: "/contact" },
    images: [
      dummy("structural-cad-drafting-collage-1", 600, 420),
      dummy("structural-cad-drafting-collage-2", 600, 420),
      dummy("structural-cad-drafting-collage-3", 600, 420),
      dummy("structural-cad-drafting-collage-4", 600, 420),
    ],
  },

  /* ================= BANNER ================= */
  banner: { image: dummy("structural-cad-drafting-banner", 1520, 720) },

  /* ================= PROCESS ================= */
  process: {
    title: "Our Structural CAD Drafting Process",
    text: "",
    steps: [
      {
        number: "01",
        title: "Project Onboarding & Scope Alignment",
        text: "We begin by reviewing your design calculations, structural models, sketches, and markups. Every scope, standard, and deliverable is clearly defined before production begins.",
        image: dummy("structural-cad-drafting-step-1", 900, 600),
      },
      {
        number: "02",
        title: "Standards & Template Setup",
        text: "It is important to understand your CAD standards. Our approach is to conform to your layering standards, dimensioning standards, title block standards, as well as relevant building codes (IS, BS, ACI, etc.).",
        image: dummy("structural-cad-drafting-step-2", 900, 600),
      },
      {
        number: "03",
        title: "2D & 3D Drawing Production",
        text: "Our team delivers precise structural 2D CAD drafting and structural 3D CAD drafting services—including framing plans, general arrangement drawings, foundation plans, beam and column schedules, and reinforced concrete detailing.",
        image: dummy("structural-cad-drafting-step-3", 900, 600),
      },
      {
        number: "04",
        title: "Internal QA/QC & Coordination",
        text: "All dimensions, checks, and specifications are checked by senior engineers and checkers. We work with architectural and mechanical engineering planning information to catch clashes.",
        image: dummy("structural-cad-drafting-step-4", 900, 600),
      },
      {
        number: "05",
        title: "Client Review & Revisions",
        text: "The drawings come to you for your inspection through mark-ups and collaboration sessions. Each revision is noted, and the changes are made systematically.",
        image: dummy("structural-cad-drafting-step-5", 900, 600),
      },
      {
        number: "06",
        title: "Final Delivery & Ongoing Support",
        text: "Final drawings and models are delivered in your preferred formats (.DWG, .DXF, PDF, Revit). We remain available for future adjustments, additional phases, and new work packages.",
        image: dummy("structural-cad-drafting-step-6", 900, 600),
      },
    ],
  },

  /* ================= WHY CAMELLIA ================= */
  // Original par title ke neeche subtext nahi hai
  why: {
    title: "Why Camellia Buildtech?",
    text: "",
    items: [
      {
        icon: "drafting", // live icon: building
        title: "Structural Drafting Specialists",
        text: "We are professionals in structural engineering drawings, including reinforced concrete drawings, steel framing drawings, and precast drawings.",
      },
      {
        icon: "shield",
        title: "Rigorous Quality Assurance",
        text: "Every drawing undergoes multi-level QA/QC checks to ensure dimensional accuracy, code compliance, and coordination with other disciplines.",
      },
      {
        icon: "scale",
        title: "Scalable Project Capacity",
        text: "Whether you need a single structural sheet or documentation for a multi-tower development, our team of 50+ BIM professionals scales to meet your project demands.",
      },
      {
        icon: "layers",
        title: "Standardized CAD Deliverables",
        text: "We deliver clean, organized CAD files with proper layering, line weights, and title blocks—ready for your internal workflows and construction teams.",
      },
    ],
  },

  /* ================= BENEFITS ================= */
  // Live layout: left col → Boost / Ensure / Accelerate, right col → Control / Maintain / Simplify
  benefits: {
    title: "Benefits of Our Structural CAD Drafting Services",
    text: "",
    items: [
      {
        title: "Boost Project Capacity",
        text: "Scale your structural documentation without overburdening in-house teams. Focus on engineering while we handle the drafting.",
      },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Ensure Document Precision", text: "Accurate drawings help cut site queries, RFIs and rework." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Accelerate Project Timelines", text: "Dedicated teams and a structured workflow shorten turnaround." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Control Operational Costs", text: "Agreed scope and predictable delivery help you manage drafting budgets." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Maintain Design Consistency", text: "Drawings follow your CAD standards, so every sheet stays consistent." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Simplify Revision Management", text: "Changes are tracked so your drawing set stays current and coordinated." },
    ],
  },

  /* ================= FAQ ================= */
  faq: {
    tag: "FAQ",
    title: "Frequently Asked Questions",
    text: "",
    items: [
      {
        q: "What types of structural CAD drawings do you provide?",
        a: "We offer frame planning, general arrangement drawings, foundation planning, beam/column/slab details, rebar detailing and bar bending schedules, steel connection details, and precast member drawings.",
      },
      {
        q: "What CAD software and file formats do you support?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We use AutoCAD, Revit, Tekla, Advance Steel and other tools, and deliver DWG, DXF, PDF or Revit files.",
      },
      {
        q: "How do you ensure drawing accuracy and quality?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Senior engineers and checkers review each drawing, including coordination with architectural and MEP information.",
      },
      {
        q: "Can you work with our existing CAD standards and templates?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. We match your layers, dimension styles, title blocks and annotations before production starts.",
      },
      {
        q: "What is your typical turnaround time for structural drafting projects?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Standard drafting work usually takes 24–72 hours, depending on scope and complexity. We fix the timeline at kickoff.",
      },
      {
        q: "Do you handle revisions after delivery?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. We incorporate your feedback and remain available for further support.",
      },
    ],
  },

  /* ================= CTA ================= */
  // Original par CTA me subtext nahi hai; button text hi lamba hai
  cta: {
    title: "Ready to get your structural\ndocumentation built with\nprecision?",
    text: "",
    button: { label: "Get Your Construction Documents Ready", href: "/contact" },
  },

  /* ================= INSIGHTS ================= */
  insights: {
    tag: "Insights & Guides",
    title: "Related Structural CAD Drafting\nServices Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for Structural CAD Drafting Services.",
    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },
};