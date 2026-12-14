import type { DetailService } from "./types";
import { svcHref } from "./helpers";

// Images: live site /images folder. Copy them to public/images and change to "/images".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/structural-shop-drawings-services
export const structuralShopDrawingsServices: DetailService = {
  template: "detail",
  // NOTE: live site URL is /services/structural-shop-drawings-services — kept your slug so routing doesn't break.
  slug: "structural-shop-drawings-and-details",
  seo: {
    title: "Structural Shop Drawings & Details",
    description:
      "Precise 2D and 3D structural shop drawings, erection drawings and connection details for steel, concrete and composite structures — fabrication-ready and fully coordinated.",
  },
  hero: {
    title: "Structural Shop Drawings & Details",
    image: `/1791216784441_srhire.webp`,
  },

  /* ── Intro ─────────────────────────────────────────── */
  intro: {
    title: "Your Structural Vision, Drawn to Perfection.",
    paragraphs: [
      "Structural shop drawings form the foundation of any successful construction project, enabling the translation of engineering drawings into practical and fabrication-ready drawings. The services of Structural Shop Drawings & Details guarantee accurate design of all structural elements including beams, columns, and connections.",
    ],
    highlight: "40% faster fabrication process, zero errors, and totally coordinated structural system.",
    after: [
      "We make precise 2D and 3D Structural Drawings in different materials like steel, concrete, and composite materials. Based on the data that you have given us in the form of architectural drawings and structural calculations, we create accurate shop drawings, erection drawings, and connection details.",
    ],
    features: [
      {
        title: "Cost Estimation",
        text: "Gain accurate material and labor costs before fabrication begins.",
      },
      {
        title: "Value Engineering",
        text: "Optimize steel and concrete usage without compromising structural integrity.",
      },
      {
        title: "Quality Assurance",
        text: "Cross-checked details ensure error-free shop tickets and erection plans.",
      },
      {
        title: "Communication",
        text: "Clear annotations and tagging bridge the gap between engineers and shop floor.",
      },
    ],
    image: `/1791216736391_63uqi6.webp`,
  },

  /* ── Approach ──────────────────────────────────────── */
  approach: {
    title: "Our Approach",
    text: "We follow a structured, four-stage process to transform your structural design documents into.",
    steps: [
      {
        title: "Design & Detailing",
        points: [
          "Check structural drawing, loading, and architectural information.",
          "Create rough shop drawings along with critical connections and size of members.",
          "Identify any possible clashes with MEP and architectural drawings.",
        ],
      },
      {
        // TODO: verify exact wording on live site (collapsed)
        title: "Planning & Coordination",
        points: [
          "Work with engineers and manufacturers to resolve design uncertainties.",
          "Finalize bolt sizes, weld types, and erection sequence.",
          "Use BIM coordination to prevent clashes between structural and other elements.",
        ],
      },
      {
        // TODO: verify exact wording on live site (collapsed)
        title: "Material & Fabrication Data",
        points: [
          "Produce accurate cut sheets, takeoff lists, and bills of quantities.",
          "Specify material grades, finishes, and AISC/ASTM standards.",
          "Provide anchor bolt drawings and camber drawings when needed.",
        ],
      },
      {
        // TODO: verify exact wording on live site (collapsed)
        title: "Project Workflow & Approval",
        points: [
          "Submit drawings for client review and engineering sign-off.",
          "Revise based on feedback and issue finalized stamped drawings.",
          "Deliver in PDF, DWG, and Revit formats.",
        ],
      },
    ],
    ctaBox: {
      title: "Have a project in mind?",
      button: { label: "Start Your Project", href: "/contact" },
    },
    image: `/1791216729797_obruks.webp`,
    moreServices: [
      { label: "Steel Detailing Services", href: svcHref("bim-services") },
      { label: "Rebar Detailing & Bending Schedules", href: svcHref("bim-services") },
      { label: "Precast Concrete Shop Drawings", href: svcHref("bim-services") },
      { label: "Connection Design & Calculations", href: svcHref("bim-services") },
      { label: "Structural BIM Modeling", href: svcHref("3d-structural-bim-modeling") },
      { label: "Structural Shop Drawings", href: svcHref("structural-shop-drawings-and-details") },
    ],
  },

  /* ── Why Camellia Buildtech? ───────────────────────── */
  whatSets: {
    title: "Why Camellia Buildtech?",
    text: "",
    items: [
      {
        title: "US-Trained Professionals with a Focus on Accuracy",
        text: "Our team is trained in American construction practices, ensuring your shop drawings adhere to US codes and fabrication standards.",
      },
      {
        title: "Scalable Teams for High-Volume Structural Detailing",
        text: "We easily scale up to handle large-scale industrial and commercial projects, delivering hundreds of shop tickets on time.",
      },
      {
        title: "Intelligent BIM Models for Practical Applications",
        text: "We go beyond 2D by creating intelligent 3D models that aid in clash detection and erection planning.",
      },
      {
        title: "Fast Turnaround with Reliable Project Delivery",
        text: "We have an optimized workflow process that ensures we always beat deadlines while still providing quality structural details.",
      },
      {
        title: "Dedicated Teams for Seamless Project Continuity",
        text: "Every project will be handled by a team that is familiar with your unique detailing requirements.",
      },
      {
        title: "Customized Drawings to Match Your Standards",
        text: "Whether you use AISC, Eurocode, or local standards, we tailor our outputs to your specific shop drawing formats.",
      },
      {
        title: "Rigorous Quality Control for Error-Free Deliverables",
        text: "Every drawing undergoes multi-stage review-covering dimensions, mark numbers, and weld symbols-guaranteeing shop-ready plans.",
      },
      {
        title: "Cost-Effective Offshore Structural Detailing",
        text: "Get premium-quality shop drawings at competitive rates, maximizing your project's ROI.",
      },
    ],
  },

  /* ── Scope ─────────────────────────────────────────── */
  scope: {
    title: "Detailed Scope of Structural Drawings",
    image: `/1791216745188_tq1x8n.webp`,
    items: [
      "Steel Shop Drawings (Columns, Beams, Trusses)",
      "Rebar Placement & Bending Schedules",
      "Precast Concrete Panel Drawings",
      "Connection Details (Bolted & Welded)",
      "Erection Plans & Sequence Drawings",
      "Anchor Bolt & Foundation Plans",
      "As-Built Structural Detailing",
    ],
  },

  /* ── Benefits ──────────────────────────────────────── */
  benefits: {
    title: "Benefits of Structural Shop Drawings",
    items: [
      {
        title: "Reduce Fabrication Errors",
        text: "Eliminate guesswork on the shop floor with dimensionally accurate plans.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Improve Site Coordination",
        text: "Ensure structural, MEP, and architectural components integrate smoothly on site.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Faster Project Execution",
        text: "Pre-fabrication planning speeds up on-site assembly.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Cost Optimization",
        text: "Precise detailing reduces material waste and costly rework.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Scalable Offshore Support",
        text: "Handle large shop drawing volumes without straining your in-house team.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Global Standards Compliance",
        text: "Deliverables follow AISC, ASTM, BS, or client-specific codes.",
      },
    ],
  },

  /* ── FAQ ───────────────────────────────────────────── */
  faq: {
    tag: "FAQ",
    title: "Popular questions",
    text: "Have questions about our Structural Shop Drawings & Details service? Find answers to some of the most common inquiries below.",
    items: [
      {
        q: "What do your structural shop drawings include?",
        a: "Our shop drawings contain all the fabrication and erection details for structural steel and concrete construction projects. This includes member sizes and locations, connection details, such as bolts, welds, and stiffeners, along with material types and other notes. Our shop drawings include anchor bolt layouts, elevations, and isometrics to reduce any confusion at the construction site.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "Can you work with our in-house BIM standards?",
        a: "Yes. We adapt to your BIM execution plan, templates, and output format, working across software such as Revit, Tekla, and AutoCAD.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "How do you handle revisions and RFIs?",
        a: "All revisions are tracked with revision clouds and a change log, and we respond to RFIs within 24 to 48 hours.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "What file formats do you deliver in?",
        a: "We deliver high-resolution PDF, native DWG, Revit and Tekla models, IFC, and Excel cut lists or schedules. Other formats are available on request.",
      },
    ],
  },

  /* ── Insights ──────────────────────────────────────── */
  insights: {
    tag: "Insights & Guides",
    title: "Related Structural Shop Drawings\n& Details Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for Structural Shop Drawings & Details.",
    articleSlugs: [],
  },

  /* ── CTA ───────────────────────────────────────────── */
  cta: {
    title: "Ready to streamline your structural\nshop drawings & detailing?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};