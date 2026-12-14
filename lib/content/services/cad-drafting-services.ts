import type { ProcessService } from "./types";
import { dummy } from "./helpers";

// NOTE: images abhi dummy hain — downloads ka screenshot bhejo to "/filename" paths laga denge.
// Content matched to the live page: camelliabuildtech.com/services/cad-drafting-services
// Original page sections: Intro (collage) → Banner → 5-step Process → Why Camellia → Benefits
// → FAQ → CTA → Insights
export const cadDraftingServices: ProcessService = {
  template: "process",
  slug: "cad-drafting-services",

  /* ================= SEO ================= */
  seo: {
    title: "CAD Drafting Services",
    description:
      "Professional CAD drafting services — from concept to construction-ready documentation. Accurate plans, elevations, sections and construction drawings for architects, engineers and builders.",
  },

  /* ================= HERO ================= */
  // live subtitle: "From Concept to Construction-Ready Documentation"
  hero: { title: "CAD Drafting Services", image: dummy("cad-drafting-hero", 1920, 750) },

  /* ================= INTRO ================= */
  intro: {
    title: "CAD Drafting Services: From Concept to Construction-Ready Documentation",
    highlight: "Accuracy that builds on itself.",
    paragraphs: [
      "We offer professional CAD drafting services that turn your architectural ideas into accurate drawings. As a partner to top-tier AEC companies in 8+ countries, we provide you with accurate documents that ensure error-free construction and reduce project timelines.",
      "We help architects, engineers, and builders convert sketches, PDFs, and design concepts into flawless CAD drafts - so you can focus on design while we handle the technical details.",
    ],
    button: { label: "Request a Quote", href: "/contact" },
    images: [
      dummy("cad-drafting-collage-1", 600, 420),
      dummy("cad-drafting-collage-2", 600, 420),
      dummy("cad-drafting-collage-3", 600, 420),
      dummy("cad-drafting-collage-4", 600, 420),
    ],
  },

  /* ================= BANNER ================= */
  banner: { image: dummy("cad-drafting-banner", 1520, 720) },

  /* ================= PROCESS ================= */
  process: {
    title: "The Vision of Your Dreams, Built Digitally",
    text: "With our tried-and-tested 5-step procedure, each drawing is guaranteed to be accurate and clear.",
    steps: [
      {
        number: "01",
        title: "Project Discovery and Requirement Review",
        text: "We first understand your project scope, review your current drawings/models, and identify your particular CAD standards. These prerequisites ensure that our deliveries are well in line with what you expect.",
        image: dummy("cad-drafting-step-1", 900, 600),
      },
      {
        number: "02",
        title: "Planning and Resource Allocation",
        text: "We assign dedicated drafters with relevant expertise to your project—whether residential, commercial, or industrial. Our scalable team of 50+ BIM professionals can handle projects of any size or complexity.",
        image: dummy("cad-drafting-step-2", 900, 600),
      },
      {
        number: "03",
        title: "Drafting and Documentation Development",
        text: "Our drafts will be created, including plans, elevations, sections, and construction drawings, with the help of software such as AutoCAD and Revit. We will collaborate according to your templates, layers, and building regulations from day one.",
        image: dummy("cad-drafting-step-3", 900, 600),
      },
      {
        number: "04",
        title: "Coordination and Quality Assurance",
        text: "The drawings go through a meticulous process of ensuring accuracy in dimensions and proper documentation, in addition to following the code. This QA process eliminates the problem of \"garbage in, garbage out,\" which is common in BIM.",
        image: dummy("cad-drafting-step-4", 900, 600),
      },
      {
        number: "05",
        title: "Final Delivery and Ongoing Support",
        text: "You will receive your documents ready for production in DWG, PDF, DXF, or Revit formats and with detailed revision notes. Need any amendments? We take care of post-delivery support according to the agreed upon scope of work.",
        image: dummy("cad-drafting-step-5", 900, 600),
      },
    ],
  },

  /* ================= WHY CAMELLIA ================= */
  why: {
    title: "Why Camellia Buildtech?",
    // live text as-is ("distribution arm" / "distributing ... assets" — original wording)
    text: "We act as an extension to your distribution arm, not merely as a vendor. We have a proven track record in distributing more than 100 assets to 20+ clients across the globe.",
    items: [
      {
        icon: "drafting",
        title: "Architectural Drafting Specialists:",
        text: "Our drafters understand building components, construction logic, and architectural detailing—not just software commands.",
      },
      {
        icon: "shield",
        title: "Rigorous Quality Assurance:",
        text: "Every deliverable is reviewed to our zero-error standard before it reaches you.",
      },
      {
        icon: "scale",
        title: "Scalable Project Capacity:",
        text: "Need to scale up for a large project? We deploy additional drafters without compromising quality or timelines.",
      },
      {
        icon: "layers",
        title: "Standardized CAD Deliverables:",
        text: "We work strictly to your templates, layer standards, and local code requirements—no guesswork.",
      },
    ],
  },

  /* ================= BENEFITS ================= */
  // Live layout: left col → Boost / Ensure / Accelerate, right col → Control / Maintain / Simplify
  benefits: {
    title: "Benefits of Our Architectural CAD Drafting Services",
    text: "Outsource your drafting needs to Camellia Buildtech and gain a strategic advantage.",
    items: [
      {
        title: "Boost Project Capacity:",
        text: "Take on more projects without building an in-house drafting team. We absorb workload fluctuations so you can grow your pipeline.",
      },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Ensure Document Precision:", text: "Dimensionally checked, code-aware documents that reduce errors on site." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Accelerate Project Timelines:", text: "Dedicated drafters and parallel workflows shorten drawing turnaround." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Control Operational Costs:", text: "Reduce overheads on hiring, training and software while paying only for the drafting you need." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Maintain Design Consistency:", text: "Consistent templates, layers and standards across every drawing set." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Simplify Revision Management:", text: "Clear revision notes and tracked changes make every update easy to follow." },
    ],
  },

  /* ================= FAQ ================= */
  faq: {
    tag: "FAQ",
    title: "Frequently Asked Questions",
    text: "Got questions about our CAD drafting services? We've got answers.",
    items: [
      {
        q: "What types of architectural CAD drawings do you provide?",
        a: "We provide a full spectrum of services including floor plans, elevation views, section drawings, site plans, foundation plans, framing plans, interior details, and construction document sets.",
      },
      {
        q: "What CAD software and file formats do you support?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We work in AutoCAD, Revit and MicroStation, and deliver in DWG, DXF, PDF and Revit formats.",
      },
      {
        q: "How do you ensure drawing accuracy and quality?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Every drawing goes through a multi-step QA process that checks dimensions, documentation and code compliance before delivery.",
      },
      {
        q: "Can you work with our existing CAD standards and templates?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. We work strictly to your templates, layer standards and local code requirements from day one.",
      },
      {
        q: "What is your typical turnaround time for drafting projects?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Turnaround depends on project size and complexity. We share a clear schedule at the start of every project.",
      },
      {
        q: "Do you handle revisions after delivery?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. We provide post-delivery support and handle revisions according to the agreed scope of work.",
      },
    ],
  },

  /* ================= CTA ================= */
  cta: {
    title: "Ready to Get Your Construction\nDocuments Ready?",
    text: "Let's discuss your project. Share your scope, and we'll provide a fixed quote within 24 hours—no surprises.",
    button: { label: "Request a Quote", href: "/contact" },
  },

  /* ================= INSIGHTS ================= */
  insights: {
    tag: "Insights & Guides",
    title: "Related CAD Drafting Services\nArticles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for CAD Drafting Services.",
    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },
};