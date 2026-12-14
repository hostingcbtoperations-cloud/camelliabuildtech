import type { DetailService } from "./types";
import { svcHref } from "./helpers";

// Content purani live site (camelliabuildtech.com/services/architectural-drawing-documentation-services) se mila liya hai.
// Images bhi live site wali hi. Agar ye images apne project ke public/images me copy kar lo, to LIVE ko "/images" kar dena.
// "TODO" wali lines live site pe chhupi thi (animation / band accordion) — exact text check kar lena.
const LIVE = "https://www.camelliabuildtech.com/images";

export const architecturalDrawingDocumentation: DetailService = {
  template: "detail",
  slug: "architectural-drawing-documentation-services",
  seo: {
    title: "Architectural Drawing Documentation",
    description:
      "Architectural drawing documentation that turns your design into accurate, executable AutoCAD and Revit drawing sets — 40% more efficient, accurate and fully coordinated.",
  },
  hero: { title: "Architectural Drawing Documentation", image: `${LIVE}/hero-arch-1.jpg` },

  intro: {
    title: "Your Design, Our Documentation - Built to Last.",
    paragraphs: [
      "Construction documentation is at the heart of any well-executed project. Through all phases, from early concept drawings to fully permitted plans, our team turns your architectural vision into accurate, executable drawings for your builders and engineers.",
    ],
    highlight: "40% more efficient, accurate, and fully coordinated right from the start.",
    after: [
      "Drafting teams provide clear, hierarchical AutoCAD files and smart Revit models with structural and MEP integration. This saves time and money by avoiding field rework and expediting approvals, which helps your team work more efficiently. Outsourcing to our team will give you a trusted extension of your studio, rather than just a vendor.",
    ],
    features: [
      { title: "Cost Estimation", text: "Takeoffs for accurate quantities and material schedules for budgeting." },
      { title: "Value Engineering", text: "Optimized material usage and system coordination without sacrificing design intent." },
      { title: "Quality Assurance", text: "Triple review process guarantees error-free deliverables." },
      { title: "Communication", text: "Single point project coordination in different time zones." },
    ],
    image: `${LIVE}/services-parallax-bg.jpg`,
  },

  approach: {
    title: "Our 4-Step Documentation Workflow",
    text: "The whole architectural documentation process is planned to provide you with clarity at all times.",
    steps: [
      {
        title: "Design & Scope Definition",
        points: [
          "Examine all existing drawings, sketches, markings, and references.",
          "Determine LOD levels from 100 to 500 and establish documentation criteria.",
          "Develop the BIM implementation plan, schedule, and project template.",
        ],
      },
      {
        title: "Detailed Drawings & Modeling",
        points: [
          // TODO: exact text (live site pe chhupa tha)
          "Produce plans, elevations, sections, and details in AutoCAD or Revit.",
          "Build intelligent Revit models aligned with the drawing set.",
          "Apply your title blocks, layers, and naming conventions.",
        ],
      },
      {
        title: "Material & System Coordination",
        points: [
          // TODO: exact text (live site pe chhupa tha)
          "Assign materials, finishes, and specifications from project documents.",
          "Coordinate architectural drawings with structural and MEP systems.",
          "Resolve clashes and design conflicts before issue.",
        ],
      },
      {
        title: "Project Workflow & Delivery",
        points: [
          // TODO: exact text (live site pe chhupa tha)
          "Run multi-tier QA/QC checks on every sheet and model.",
          "Deliver permit-ready drawing sets in DWG, RVT, and PDF formats.",
          "Provide revisions and support through approvals and construction.",
        ],
      },
    ],
    ctaBox: {
      title: "Ready to Start Your Project?",
      button: { label: "Start Your Project", href: "/contact" },
    },
    image: `${LIVE}/services-intro-aerial.jpg`,
    // is page ka sidebar list alag hai (live site jaisa)
    moreServices: [
      { label: "Architectural Drawing Documentation", href: svcHref("architectural-drawing-documentation-services") },
      { label: "PDF to BIM Conversion", href: svcHref("pdf-to-bim-conversion-services") },
      { label: "2D CAD to BIM Conversion", href: svcHref("cad-to-bim-conversion-services") },
      { label: "Point Cloud to BIM", href: svcHref("point-cloud-to-bim-modeling-services") },
      { label: "3D Rendering & Visualization", href: svcHref("3d-rendering-services") },
      { label: "MEP Shop Drawings", href: svcHref("mep-clash-detection-services") },
    ],
  },

  whatSets: {
    title: "What Sets Our Documentation Services Apart",
    text: "",
    items: [
      {
        title: "US-Trained Project Managers with a Focus on Accuracy",
        text: "Our team operates with US project management protocols, ensuring clear communication, precise documentation, and strict adherence to your QA/QC standards. We mirror your workflows so we feel like part of your in-house team—only more efficient.",
      },
      {
        title: "Scalable Teams for Large Volume Conversions",
        text: "Be it a drawing set for a single-family home or drawings for a cluster of 50+ high-rises, we can quickly scale up our team sizes to meet your deadlines without losing out on any details.",
      },
      {
        title: "Intelligent Revit Models for Practical Applications",
        text: "They are more than geometries; they are valuable assets. We include information on the materials used, fire ratings, and the manufacturer of each component within our models, making them an operational asset to be used by facilities managers.",
      },
      {
        title: "Fast Turnaround with Reliable Project Delivery",
        text: "We work across time zones and understand the urgency of fast-track projects. Count on us for on-time delivery—even when the timeline is tight.",
      },
      {
        title: "Dedicated Teams for Seamless Project Continuity",
        text: "Each project is assigned a dedicated modeling team that stays with you from kickoff to closeout. This ensures consistency, reduces the learning curve, and protects your intellectual continuity.",
      },
      {
        title: "Customized BIM Models to Match Your Standards",
        text: "We don't force our standards on you. We adapt to your company templates, title blocks, view templates, and naming conventions for a plug-and-play experience.",
      },
      {
        title: "Rigorous Quality Control for Error-Free Deliverables",
        text: "Every drawing and model passes through a multi-tier QA/QC review to catch geometry errors, annotation inconsistencies, and data gaps before delivery.",
      },
      {
        title: "Cost-Effective Offshore Documentation Solutions",
        text: "We deliver 40% to 50% cost savings compared to in-house drafting and local outsourcing teams—without sacrificing quality or speed.",
      },
    ],
  },

  scope: {
    title: "What We Document",
    image: `${LIVE}/cd-sets-blueprint.jpg`,
    items: [
      "Architectural Modeling",
      "Structural Modeling",
      "MEP Coordination",
      "Level of Detail",
      "BIM Coordination & Clash Detection",
      "Quantity Takeoffs & BOQ Extraction",
      "As-Built Documentation",
    ],
  },

  benefits: {
    title: "Why Accurate Documentation Matters",
    items: [
      { title: "Reduce Construction Errors", text: "Avoid expensive on-site errors through highly accurate and well-coordinated document sets." },
      // TODO: neeche ke descriptions live site pe band the — exact text check kar lena
      { title: "Improve Cross-Discipline Coordination", text: "Keep architectural, structural, and MEP drawings aligned across every sheet." },
      { title: "Faster Project Execution", text: "Clear, complete drawing sets speed up approvals, bidding, and construction." },
      { title: "Cost Optimization", text: "Accurate quantities and fewer RFIs keep budgets under control." },
      { title: "Scalable Offshore Support", text: "Our offshore teams scale up to deliver large drawing sets on time." },
      { title: "Global Standards Compliance", text: "Drawings prepared to your local codes, CAD standards, and templates." },
    ],
  },

  faq: {
    tag: "FAQ",
    title: "Popular Questions",
    items: [
      {
        q: "What is the difference between architectural drawings and construction documentation?",
        a: "Design drawings are concerned with the concept and presentation of design, whereas construction documents are the complete set of coordinated and detailed drawings needed for permitting, bidding, and actual on-site construction. Construction documents contain information about size, materials, coordination of systems, and notations to tell the contractors precisely how to build the project.",
      },
      // TODO: neeche ke answers live site pe band the — exact text check kar lena
      {
        q: "What formats do you accept for creating documentation?",
        a: "We work from sketches, PDFs, scanned drawings, AutoCAD (DWG/DXF) files, Revit models, and point cloud data.",
      },
      {
        q: "Can you work with our existing Revit templates and standards?",
        a: "Yes. We adapt to your company templates, title blocks, view templates, and naming conventions.",
      },
      {
        q: "What is the typical turnaround time for a full drawing set?",
        a: "It depends on project size and complexity. We share a clear schedule once the scope is confirmed and can scale our team for fast-track projects.",
      },
    ],
  },

  insights: {
    tag: "Insights & Guides",
    title: "Related Architectural Drawing\nDocumentation Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for Architectural Drawing Documentation.",
    articleSlugs: ["organizing-finish-schedules", "custom-retail-display-casework", "detailing-custom-reception-desks"],
  },

  cta: {
    title: "Ready to elevate your\narchitectural\ndrawing documentation?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};