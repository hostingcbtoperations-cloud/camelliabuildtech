import type { DetailService } from "./types";
import { svcHref } from "./helpers";

// Content purani live site (camelliabuildtech.com/services/construction-drawings-services) se mila liya hai.
// Images bhi live site wali hi. Agar ye images apne project ke public/images me copy kar lo, to LIVE ko "/images" kar dena.
// "TODO" wali lines live site pe chhupi thi (animation / band accordion) — exact text check kar lena.
const LIVE = "https://www.camelliabuildtech.com/images";

export const constructionDrawings: DetailService = {
  template: "detail",
  slug: "construction-drawings-services",
  seo: {
    title: "Construction Drawings",
    description:
      "Construction drawing services that turn design concepts into coordinated, construction-ready blueprints — floor plans, elevations, sections and shop drawings. 40% faster and fully coordinated.",
  },
  hero: { title: "Construction Drawings", image: `/1791216085348_gfqra.webp` },

  intro: {
    title: "Turn Design Concepts into Construction-Ready Blueprints.",
    paragraphs: [
      "The success of any construction work depends on construction drawings, since they provide all necessary instructions based on the design concept. Our construction drawing service provides you with highly coordinated and well-organized sets of documents to make sure that your project moves smoothly.",
    ],
    highlight: "40% faster, accurate, and fully coordinated right away",
    after: [
      "We will produce your drawing set to suit any of your requirements – floor plan drawings, elevation drawings, section drawings, shop drawings, etc. Whether you are going to build a new structure or renovate an old one, we will help you in both cases. Whatever you choose, our drawings will be the only guides for you and your team. All drawings will be verified for their accuracy and clarity. You can be sure of a problem-free construction process.",
    ],
    features: [
      { title: "Clarity & Precision", text: "Remove all ambiguity with scale plans that allow no misunderstanding." },
      { title: "Code Compliance", text: "Work through local building laws and zoning restrictions by creating drawings that satisfy all requirements." },
      { title: "Construction-Ready Detailing", text: "Change the design concepts into tangible elements that the contractor can implement without delay." },
      { title: "Seamless Coordination", text: "Make sure the architecture, structures, and MEP systems are perfectly aligned prior to groundbreaking." },
    ],
    image: `/1791216097991_y3p1h.webp`,
  },

  approach: {
    title: "Our Construction Drawing Process",
    text: "We follow a structured, collaborative workflow to produce construction drawings that are thorough.",
    steps: [
      {
        title: "Concept & Schematic Design",
        points: [
          "Create layouts and massing schemes",
          // TODO: baaki 2 points live site pe chhupe the
          "Review design intent, site constraints, and project requirements",
          "Establish drawing scope, standards, and sheet set structure",
        ],
      },
      {
        title: "Design Development & Detailing",
        points: [
          // TODO: exact text (live site pe chhupa tha)
          "Develop floor plans, elevations, and sections in detail",
          "Coordinate architectural drawings with structural and MEP systems",
          "Add materials, assemblies, and key construction details",
        ],
      },
      {
        title: "Construction Documentation",
        points: [
          // TODO: exact text (live site pe chhupa tha)
          "Produce complete, annotated construction drawing sets",
          "Prepare schedules, wall sections, and enlarged details",
          "Run multi-step QA/QC checks for accuracy and clarity",
        ],
      },
      {
        title: "Bid & Permit Set",
        points: [
          // TODO: exact text (live site pe chhupa tha)
          "Prepare permit-ready sets to meet local codes and zoning",
          "Issue bid sets for contractor pricing",
          "Respond to plan review comments and RFIs",
        ],
      },
    ],
    ctaBox: {
      title: "Ready to Start Your Project?",
      button: { label: "Start Your Project", href: "/contact" },
    },
    image: `/1791216107641_0362e.webp`,
    // is page ka sidebar list alag hai (live site jaisa — live site pe 3, 4, 5 sab bim-services pe jaate hain)
    moreServices: [
      { label: "PDF to BIM Conversion", href: svcHref("pdf-to-bim-conversion-services") },
      { label: "3D Visualization", href: svcHref("3d-rendering-services") },
      { label: "As-Built Drawings", href: svcHref("bim-services") },
      { label: "Shop Drawings", href: svcHref("bim-services") },
      { label: "MEP Coordination Drawings", href: svcHref("bim-services") },
      { label: "Construction Drawings", href: svcHref("construction-drawings-services") },
    ],
  },

  whatSets: {
    title: "Why Camellia Buildtech?",
    text: "",
    items: [
      {
        title: "US-Trained Professionals with a Focus on Accuracy",
        text: "Our design team is aware of US drafting standards, and your drawings will comply with local requirements for clarity, layering, and annotations.",
      },
      {
        title: "Scalable Teams for Large-Scale Projects",
        text: "We ramp up dedicated teams to handle multi-building campuses or high-rise developments without compromising quality or speed.",
      },
      {
        title: "Intelligent Drawings for Practical Applications",
        text: "Not only are we builders, but we also consider constructability. We analyze everything for feasibility, making sure there is no wastage.",
      },
      {
        title: "Fast Turnaround with Reliable Delivery",
        text: "Meet tight deadlines with our streamlined workflow that prioritizes on-time delivery without cutting corners.",
      },
      {
        title: "Dedicated Teams for Seamless Continuity",
        text: "Work with an experienced team that knows your project background to ensure continuity from inception to completion.",
      },
      {
        title: "Customized Drawings to Match Your Standards",
        text: "We adapt to your company's layering, title block, and drawing organization standards, delivering files that drop right into your existing workflow.",
      },
      {
        title: "Rigorous Quality Control for Error-Free Sets",
        text: "All drawings are subject to a point-based Quality Assurance / Quality Control process to check for dimensional mistakes, missed references, or lack of annotations.",
      },
      {
        title: "Cost-Effective Offshore Drafting Services",
        text: "Get high-quality construction documentation at a competitive price point, leveraging our experienced offshore teams to maximize your budget.",
      },
    ],
  },

  scope: {
    title: "Scope of Our Construction Drawings",
    image: `/1791216114547_y6zy22.webp`,
    items: [
      "Architectural Plans (Floor Plans, Roof Plans, Reflected Ceiling Plans)",
      "Building Elevations (Exterior & Interior)",
      "Building Sections & Wall Sections",
      "Structural Framing Plans & Foundation Plans",
      "MEP Plans (HVAC, Electrical, Plumbing)",
      "Interior Details & Millwork Drawings",
      "Site Plans & Grading Plans",
    ],
  },

  benefits: {
    title: "Why Quality Construction Drawings Matter",
    items: [
      { title: "Reduce RFIs & Change Orders", text: "Well-detailed sketches significantly reduce any inquiries from contractors and changes at the last minute." },
      // TODO: neeche ke descriptions live site pe band the — exact text check kar lena
      { title: "Improve Field Coordination", text: "Clear, coordinated drawings keep every trade aligned on site." },
      { title: "Accelerate Permit Approvals", text: "Code-compliant, complete sets move through plan review faster." },
      { title: "Optimize Material Quantities", text: "Accurate drawings support precise takeoffs and less material waste." },
      { title: "Scalable Offshore Capacity", text: "Our offshore teams scale up to deliver large drawing sets on schedule." },
      { title: "Meet Global Standards", text: "Drawings prepared to local codes and international drafting standards." },
    ],
  },

  faq: {
    tag: "FAQ",
    title: "Popular Questions",
    text: "Get quick answers to the most common questions about our construction drawing services.",
    items: [
      {
        q: "What is included in a standard construction drawing set?",
        a: "The usual components of a set include the cover page, notes, site plan, floor plans, exterior elevations, sections of the building, wall sections, structure/structural framing plans, and MEP plans.",
      },
      // TODO: neeche ke answers live site pe band the — exact text check kar lena
      {
        q: "Do you handle permit and code compliance reviews?",
        a: "Yes. We prepare drawings to meet local building codes and zoning requirements, and help respond to plan review comments.",
      },
      {
        q: "Can you convert our sketches or CAD files into full construction drawings?",
        a: "Yes. We turn hand sketches, PDFs, and CAD files into complete, coordinated construction drawing sets.",
      },
      {
        q: "What file formats do you deliver?",
        a: "We deliver DWG, RVT, and PDF files, along with any other formats your team needs.",
      },
    ],
  },

  insights: {
    tag: "Insights & Guides",
    title: "Related Construction Drawings\nArticles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for Construction Drawings.",
    articleSlugs: ["organizing-finish-schedules", "custom-retail-display-casework", "detailing-custom-reception-desks"],
  },

  cta: {
    title: "Ready to produce flawless\nconstruction documentation\nsets?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};