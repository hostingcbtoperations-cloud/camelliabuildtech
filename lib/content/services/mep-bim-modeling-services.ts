import type { DetailService } from "./types";
import { svcHref } from "./helpers";

// Images: live site /images folder. Copy them to public/images and change to "/images".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/mep-bim-modeling-services
export const mepBimModelingServices: DetailService = {
  template: "detail",
  // NOTE: live site URL is /services/mep-bim-modeling-services — kept your slug so routing doesn't break.
  slug: "mep-bim-modeling",
  seo: {
    title: "MEP BIM Modeling",
    description:
      "Intelligent, data-rich 3D MEP BIM models for HVAC, electrical, plumbing and fire protection systems — clash-free, coordinated and delivered up to LOD 500.",
  },
  hero: {
    title: "MEP BIM Modeling",
    image: `/1791216899290_unsv6o.webp`,
  },

  /* ── Intro ─────────────────────────────────────────── */
  intro: {
    title: "Build Smarter Buildings with Precision-Modeled MEP Systems.",
    paragraphs: [
      "MEP BIM Modeling is the process of creating intelligent, data-rich 3D models for Mechanical, Electrical, and Plumbing systems within a building. This goes beyond traditional 2D drafting by integrating all building services into a single, coordinated digital environment. Our services transform design intent into a constructible, clash-free virtual model that enhances collaboration, improves accuracy, and optimizes project outcomes for the AEC industry.",
    ],
    highlight: "40% faster project coordination, with fully coordinated and clash-free models from the start.",
    after: [
      "With the use of best-in-class software such as Autodesk Revit and Navisworks, we create models for HVAC, electrical, plumbing, and fire protection systems. This process ensures early identification of clashes, accurate takeoffs of quantities, and easy coordination with architecture and structure. The ultimate result of our MEP BIM solutions is the assurance needed to avoid costly rework and deliver your project on time and on budget.",
    ],
    features: [
      {
        title: "Clash-Free Coordination",
        text: "Proactive conflict detection to eliminate costly on-site rework.",
      },
      {
        title: "Construction-Ready Models",
        text: "Deliverables up to LOD 400, ready for fabrication and installation.",
      },
      {
        title: "Enhanced Collaboration",
        text: "A unified digital model for all stakeholders, from engineers to contractors.",
      },
      {
        title: "Cost & Time Efficiency",
        text: "Reduce project delays and material waste with precise planning.",
      },
    ],
    image: `/1791216921824_kvne9.webp`,
  },

  /* ── Workflow ──────────────────────────────────────── */
  approach: {
    title: "Our Workflow",
    text: "Our precise, step-by-step process ensures the delivery of high-quality, coordinated BIM models.",
    // TODO: step points follow the live page; verify exact wording (collapsed on live site)
    steps: [
      {
        title: "Design & Scope Confirmation",
        points: [
          "Confirm LOD requirements and BIM Execution Plan (BEP)",
          "Align on project standards, deliverables, and timeline",
        ],
      },
      {
        title: "System Modeling & Development",
        points: [
          "Develop HVAC, electrical, plumbing, and fire protection systems",
          "Integrate with architectural and structural models for holistic coordination",
        ],
      },
      {
        title: "Clash Detection & Quality Assurance",
        points: [
          "Perform federated model coordination using Navisworks",
          "Generate comprehensive clash reports and resolve interferences",
          "Rigorous quality control checks to ensure model accuracy and data integrity",
        ],
      },
      {
        title: "Model Delivery & Project Handover",
        points: [
          "Provide models in RVT, NWD, IFC, and other required formats",
          "Deliver shop drawings, fabrication spool drawings, and material schedules",
        ],
      },
    ],
    ctaBox: {
      title: "Have a project in mind?",
      button: { label: "Start Your Project", href: "/contact" },
    },
    image: `/1791216929373_rk1mg.webp`,
    moreServices: [
      { label: "Architectural BIM Modeling", href: svcHref("pdf-to-bim-conversion-services") },
      { label: "Structural BIM Modeling", href: svcHref("3d-structural-bim-modeling") },
      { label: "Scan to BIM Services", href: svcHref("scan-to-bim-services") },
      { label: "CAD Drafting & Conversion", href: svcHref("cad-to-bim-conversion-services") },
      { label: "Construction Documentation", href: svcHref("construction-drawings-services") },
      { label: "MEP BIM Modeling", href: svcHref("mep-bim-modeling") },
    ],
  },

  /* ── Why Camellia Buildtech? ───────────────────────── */
  whatSets: {
    title: "Why Camellia Buildtech?",
    text: "",
    items: [
      {
        title: "US-Trained Professionals with a Focus on Accuracy",
        text: "Our group of experts follows strict American guidelines, giving you highly accurate BIM models for critical projects.",
      },
      {
        title: "Scalable Teams for Large Volume Conversions",
        text: "Our firm has BIM specialists, enabling us to handle any size of project without fail and to meet any deadline.",
      },
      {
        title: "Intelligent BIM Models for Practical Applications",
        text: "These models are not only for visualization but are rich in data and can be used directly for construction.",
      },
      {
        title: "Fast Turnaround with Reliable Project Delivery",
        text: "We understand the importance of time in construction. Our optimized workflow ensures we deliver your project on schedule, every time.",
      },
      {
        title: "Dedicated Teams for Seamless Project Continuity",
        text: "Our teams work on your project to maintain consistency and communication throughout the entire life cycle of the project.",
      },
      {
        title: "Customized BIM Models to Match Your Standards",
        text: "We adjust our models to suit your particular BIM Execution Plan, Level of Detail requirements, and customer specifications.",
      },
      {
        title: "Rigorous Quality Control for Error-Free Deliverables",
        text: "Every model undergoes a comprehensive QA/QC process to guarantee accuracy and system integrity before delivery.",
      },
      {
        title: "Cost-Effective Offshore BIM Conversion Services",
        text: "Gain access to world-class talent and high-end BIM software at affordable prices.",
      },
    ],
  },

  /* ── Scope ─────────────────────────────────────────── */
  scope: {
    title: "Detailed Scope of MEP Construction Documentation",
    image: `/1791216936374_xy2pd.webp`,
    items: [
      "Mechanical (HVAC) Modeling",
      "Electrical & Lighting Modeling",
      "Plumbing & Piping Modeling",
      "Fire Protection Modeling",
      "LOD 100 to 500 Modeling",
      "MEP Coordination & Clash Detection",
      "Quantity Takeoffs & BOQ Extraction",
    ],
  },

  /* ── Benefits ──────────────────────────────────────── */
  benefits: {
    title: "Benefits of MEP Construction Documentation",
    items: [
      {
        title: "Reduce Construction Errors",
        text: "Eliminate on-site surprises by identifying clashes in the virtual model.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Improve Coordination",
        text: "Create a smooth interface between MEP systems, structure, and architecture.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Faster Project Execution",
        text: "Accurate information shortens overall project completion time.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Cost Optimization",
        text: "Careful planning avoids wasteful rework and excess material use.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Scalable Offshore Support",
        text: "On-demand expertise that flexes with your variable workloads.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Global Standards Compliance",
        text: "Models that meet international standards such as ISO 19650.",
      },
    ],
  },

  /* ── FAQ ───────────────────────────────────────────── */
  faq: {
    tag: "FAQ",
    title: "Popular Questions",
    text: "Have questions about our MEP BIM Modeling Services? Find answers to some of the most common inquiries below.",
    items: [
      {
        q: "What does MEP BIM Modeling include?",
        a: "MEP BIM Modeling includes the creation of detailed 3D digital models for a building's Mechanical (HVAC), Electrical (Power, Lighting, and Low-Voltage), and Plumbing (Water, Drainage, and Gas) systems. Our service covers modeling from LOD 100 to LOD 500, clash detection and coordination, quantity takeoffs, and the creation of construction documents and shop drawings.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "What are the benefits of MEP BIM?",
        a: "MEP BIM delivers better coordination, less rework, and significant cost savings. It also supports material quantity calculations, cost estimating, and clear communication among all project participants.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "What Level of Development (LOD) do I need?",
        a: "It depends on your project phase. LOD 350 or 400 is suitable for construction and fabrication, while LOD 500 provides an as-built model for facility management.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "What software do you use for MEP BIM?",
        a: "We use Autodesk Revit for modeling, Navisworks for clash detection, and AutoCAD for 2D documentation. Deliverables include RVT, NWD, IFC, and 2D PDF/DWG files.",
      },
    ],
  },

  /* ── Insights ──────────────────────────────────────── */
  insights: {
    tag: "Insights & Guides",
    title: "Related MEP BIM Modeling\nArticles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for MEP BIM Modeling.",
    articleSlugs: [],
  },

  /* ── CTA ───────────────────────────────────────────── */
  cta: {
    title: "Ready to build intelligent\nMEP BIM models?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};