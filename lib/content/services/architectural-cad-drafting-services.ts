import type { ProcessService } from "./types";
import { dummy } from "./helpers";

// NOTE: images abhi dummy hain — downloads ka screenshot bhejo to "/filename" paths laga denge.
// Content matched to the live page: camelliabuildtech.com/services/architectural-cad-drafting-services
// Original page sections: Intro (collage) → Banner → 5-step Process → Why Camellia → Benefits
// → FAQ → CTA → Insights
export const architecturalCadDraftingServices: ProcessService = {
  template: "process",
  slug: "architectural-cad-drafting-services",

  /* ================= SEO ================= */
  seo: {
    title: "Architectural CAD Drafting Services",
    description:
      "Architectural CAD drafting that transforms rough sketches into precision-perfect construction documents, permit drawings and design development drawings.",
  },

  /* ================= HERO ================= */
  hero: {
    title: "Architectural CAD Drafting Services",
    image: dummy("architectural-cad-drafting-hero", 1920, 750),
  },

  /* ================= INTRO ================= */
  // Original par highlight line nahi hai
  intro: {
    title: "Transform Rough Sketches into Precision-Perfect Construction Documents",
    highlight: "",
    paragraphs: [
      "Our company offers you a top-notch architectural CAD drafting solution for your needs in construction documents, permit drawings, and design development drawings. We can help you achieve better output levels, meet strict deadlines, and avoid mistakes during the drawing process.",
    ],
    button: { label: "Request a Quote", href: "/contact" },
    images: [
      dummy("architectural-cad-drafting-collage-1", 600, 420),
      dummy("architectural-cad-drafting-collage-2", 600, 420),
      dummy("architectural-cad-drafting-collage-3", 600, 420),
      dummy("architectural-cad-drafting-collage-4", 600, 420),
    ],
  },

  /* ================= BANNER ================= */
  banner: { image: dummy("architectural-cad-drafting-banner", 1520, 720) },

  /* ================= PROCESS ================= */
  // Original par title ke neeche subtext nahi hai
  process: {
    title: "The Vision of Your Dreams, Built Digitally",
    text: "",
    steps: [
      {
        number: "01",
        title: "Project Discovery and Requirement Review",
        text: "Your architectural drawings, design intentions, layering conventions, sheet sizes, title blocks, and deliverables are analyzed by us to suit the specific requirements of your project.",
        image: dummy("architectural-cad-drafting-step-1", 900, 600),
      },
      {
        number: "02",
        title: "Planning and Resource Allocation",
        text: "We allocate our skilled architectural draftsmen, set the production timeline, quality checkpoints, and resources as per your project's requirements and deadline.",
        image: dummy("architectural-cad-drafting-step-2", 900, 600),
      },
      {
        number: "03",
        title: "Drafting and Documentation Development",
        text: "We draw accurate two-dimensional CAD drawings such as floor plans, elevations, sections, and details according to your specific CAD standards and layers.",
        image: dummy("architectural-cad-drafting-step-3", 900, 600),
      },
      {
        number: "04",
        title: "Coordination and Quality Assurance",
        text: "Internal reviews are conducted by us, along with verification of accuracy in annotations and alignment to your specifications, in order to maintain error-free output.",
        image: dummy("architectural-cad-drafting-step-4", 900, 600),
      },
      {
        number: "05",
        title: "Final Delivery and Ongoing Support",
        text: "Your project file will be delivered to you in your chosen CAD format. We will always be here to help with any revisions or updates in the future.",
        image: dummy("architectural-cad-drafting-step-5", 900, 600),
      },
    ],
  },

  /* ================= WHY CAMELLIA ================= */
  why: {
    title: "Why Camellia Buildtech?",
    text: "Camellia Buildtech, combining expert architectural drafters, well-known CAD processes, and precision, assists AEC companies in providing excellent construction documentation in a timely manner.",
    items: [
      {
        icon: "drafting",
        title: "Architectural Drafting Specialists",
        text: "Professional draftsmen give accurate drawings of both domestic and non-domestic buildings.",
      },
      {
        icon: "shield",
        title: "Rigorous Quality Assurance",
        text: "Multilevel reviews help keep files accurate and well-coordinated before every delivery milestone to clients.",
      },
      {
        icon: "scale",
        title: "Scalable Project Capacity",
        text: "Rapidly scale your drafting capacity to manage large projects without permanent hiring.",
      },
      {
        icon: "layers",
        title: "Standardized CAD Deliverables",
        text: "All work follows your CAD standards, layer protocols, and project-specific documentation requirements.",
      },
    ],
  },

  /* ================= BENEFITS ================= */
  // Live layout: left col → Boost / Ensure / Accelerate, right col → Control / Maintain / Simplify
  benefits: {
    title: "Benefits of Our Architectural CAD Drafting Services",
    text: "Through our architectural CAD drafting services, you will be able to increase your workload, prevent coordination problems, complete your permit drawings on time, and do it all at lower overhead costs.",
    items: [
      {
        title: "Boost Project Capacity",
        text: "Effortlessly manage big projects and many deadlines without overwhelming your internal architecture team.",
      },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Ensure Document Precision", text: "Checked dimensions and annotations help reduce errors on site." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Accelerate Project Timelines", text: "Dedicated drafters help shorten drawing turnaround." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Control Operational Costs", text: "Keep drawing sets within a predictable budget without adding in-house overhead." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Maintain Design Consistency", text: "Apply the same templates, layers and standards across every drawing." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Simplify Revision Management", text: "Clear revision notes make every update easy to follow." },
    ],
  },

  /* ================= FAQ ================= */
  faq: {
    tag: "FAQ",
    title: "Frequently Asked Questions",
    text: "Questions and answers concerning the architectural drafting and design services that we provide will be answered in our FAQ.",
    items: [
      {
        q: "What types of architectural CAD drawings do you provide?",
        a: "We provide a full range of 2D CAD drawings including floor plans, elevations, sections, detail drawings, reflected ceiling plans, finish plans, and permit-ready construction document sets for residential, commercial, and institutional projects.",
      },
      {
        q: "What CAD software and file formats do you support?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We deliver your files in your chosen CAD format. Share your preferred software with us at the start of the project.",
      },
      {
        q: "How do you ensure drawing accuracy and quality?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Every deliverable is reviewed for dimensions, annotations and alignment with your specifications before delivery.",
      },
      {
        q: "Can you work with our existing CAD standards and templates?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. We follow your templates, layer conventions and CAD standards.",
      },
      {
        q: "What is your typical turnaround time for drafting projects?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Turnaround depends on project size and complexity. We agree on a schedule before work starts.",
      },
      {
        q: "Do you handle revisions after delivery?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. We support revisions after delivery according to the agreed scope of work.",
      },
    ],
  },

  /* ================= CTA ================= */
  // Original par CTA me subtext nahi hai
  cta: {
    title: "Get Your Construction\nDocuments Ready",
    text: "",
    button: { label: "Request a Quote", href: "/contact" },
  },

  /* ================= INSIGHTS ================= */
  insights: {
    tag: "Insights & Guides",
    title: "Related Architectural CAD\nDrafting Services Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for Architectural CAD Drafting Services.",
    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },
};