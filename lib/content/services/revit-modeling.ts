import type { DetailService } from "./types";
import { svcHref } from "./helpers";

// Images: live site /images folder. Copy them to public/images and change to "/images".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/revit-modeling-services
export const revitModeling: DetailService = {
  template: "detail",
  slug: "revit-modeling-services",
  seo: {
    title: "Revit Modeling Services",
    description:
      "Intelligent, data-rich Revit models for architects, structural engineers and MEP teams — LOD 100–400, multi-discipline modeling, parametric families, clash detection and BOQ extraction.",
  },
  hero: {
    title: "Revit Modeling",
    image: `/1791216143518_2602y.webp`,
  },

  /* ── Intro ─────────────────────────────────────────── */
  intro: {
    title: "Transform Your Vision into Intelligent, Data-Driven Revit Models.",
    paragraphs: [
      "BIM has revolutionized the process of design, coordination, and delivery of the building - and at the core of BIM is Revit. Our Revit modeling services create intelligent, data-rich 3D models that serve as a single source of truth for your project, enabling architects, structural engineers, and MEP teams to work from a coordinated digital foundation.",
    ],
    highlight: "Reduce design revisions by up to 30% with integrated, multi-discipline Revit models.",
    after: [
      "Our Revit modeling exceeds basic 3D representation. Each and every wall, beam, duct, and fixture is provided with real-world reasoning in the form of geometry, material attributes, performance, and costing; hence, your model is ready for construction right from the start. If you are looking to shift to 3D from the 2D world, looking to start working on a brand-new project, or need accurate as-built models for your renovation work, our Revit experts will provide LOD 100-400 modeling.",
    ],
    features: [
      {
        title: "Multi-Discipline Revit Modeling",
        text: "Comprehensive architectural, structural, and MEP models built in a federated Revit ecosystem for true interdisciplinary coordination.",
      },
      {
        title: "Construction-Ready LOD",
        text: "Models developed at LOD 100–400 with real-world constructability logic—reducing clashes, RFIs, and rework before construction begins.",
      },
      {
        title: "Parametric Revit Families",
        text: "Custom, data-rich Revit families and components that enhance model consistency, reuse, and performance across your project portfolio.",
      },
      {
        title: "BIM Coordination & Clash Detection",
        text: "Interference checking and conflict resolution across disciplines using Revit and Navisworks, identifying issues before they reach the jobsite.",
      },
      {
        title: "Quantity Takeoffs & BOQ Extraction",
        text: "Model-driven quantities and Bills of Quantities extracted directly from your Revit model to support budgeting, procurement, and value engineering.",
      },
      {
        title: "Revit Automation",
        text: "Custom APIs, Dynamo scripts, and plugins that accelerate delivery, improve data quality, and reduce modeling time by up to 30-50%.",
      },
    ],
    image: `/1791216153843_iopbod.webp`,
  },

  /* ── Approach ──────────────────────────────────────── */
  approach: {
    title: "Our Service Approach",
    text: "We follow a structured, collaborative workflow to produce Revit models that are thorough.",
    steps: [
      {
        title: "Design & Model Setup",
        points: [
          "Project kickoff with clear file-sharing protocols and naming conventions",
          "Template configuration that is consistent with your standards and LOD needs",
          "Interdisciplinary collaborative work sharing is possible",
        ],
      },
      {
        title: "Intelligent Modeling",
        points: [
          "Architectural modeling — walls, doors, windows, finishes, and spatial planning",
          "Structural modeling — foundations, beams, columns, slabs, and reinforcement",
          "MEP modeling — HVAC, electrical, plumbing, and fire protection systems",
          "Custom family creation — parametric components that match your standards",
        ],
      },
      {
        title: "Coordination & Quality Control",
        points: [
          "Clash Detection for Model Architecture, Structure, and MEP Models",
          "Quality Control – Setups and Annotations",
          "Review by Client with Periodic Checks and Approval Process",
        ],
      },
      {
        title: "Project Delivery & Support",
        points: [
          "Construction-ready deliverables — drawings, schedules, and takeoffs",
          "Model handover with IFC and other interoperable formats",
          "Post-delivery support for model updates and revisions",
        ],
      },
    ],
    ctaBox: {
      title: "Have a project in mind?",
      button: { label: "Start Your Project", href: "/contact" },
    },
    image: `/1791216163296_cpkn3f.webp`,
    moreServices: [
      { label: "PDF to BIM Conversion", href: svcHref("pdf-to-bim-conversion-services") },
      { label: "Scan to BIM", href: svcHref("scan-to-bim-services") },
      { label: "Revit Family Creation", href: svcHref("bim-services") },
      { label: "BIM Clash Detection & Coordination", href: svcHref("bim-services") },
      { label: "CAD to BIM Conversion", href: svcHref("cad-to-bim-conversion-services") },
      { label: "Revit Modeling", href: svcHref("revit-modeling-services") },
    ],
  },

  /* ── Why Camellia Buildtech? ───────────────────────── */
  whatSets: {
    title: "Why Camellia Buildtech?",
    text: "",
    items: [
      {
        title: "US-Trained Professionals with a Focus on Accuracy",
        text: "In addition, we are experts in using Autodesk Revit. We guarantee precision in all our designs and make sure that nothing is compromised.",
      },
      {
        title: "Scalable Teams for Large-Volume Modeling Projects",
        text: "Whether you need a single model or an entire portfolio of buildings, our scalable teams ramp up to meet your project demands without sacrificing quality.",
      },
      {
        title: "Intelligent BIM Models for Practical Applications",
        text: "We build Revit models that are not just visually accurate but carry the data—material properties, performance parameters, and cost information—that make BIM valuable for real-world decision-making.",
      },
      {
        title: "Fast Turnaround with Reliable Project Delivery",
        text: "Streamlined work processes and automation facilitate faster completion, assisting you in meeting deadlines without compromising on quality.",
      },
      {
        title: "Dedicated Teams for Seamless Project Continuity",
        text: "We have our own modelers and project managers who know your company's standards and will ensure consistency in their work.",
      },
      {
        title: "Customized BIM Models to Match Your Standards",
        text: "Every client has unique requirements. We tailor our modeling approach to align with your LOD specifications, family libraries, view templates, and documentation standards.",
      },
      {
        title: "Rigorous Quality Control for Error-Free Deliverables",
        text: "By using our multi-level quality assurance process that includes automated checks, peer reviews, and client walk-throughs, you can be assured of a robust Revit model.",
      },
      {
        title: "Cost-Effective Offshore BIM Modeling Services",
        text: "We offer high-quality Revit modeling services at highly competitive prices, offering BIM services of the highest calibre at highly affordable costs.",
      },
    ],
  },

  /* ── Scope ─────────────────────────────────────────── */
  scope: {
    title: "Detailed Scope of Revit Modeling",
    image: `/1791216169517_l15clh.webp`,
    items: [
      "Architectural Modeling — Walls, Doors, Windows, Finishes, Spatial Planning, Façade Elements",
      "Structural Modeling — Foundations, Beams, Columns, Slabs, Reinforcement Details, Trusses",
      "MEP Modeling — HVAC (Ducts, Diffusers, Fans), Electrical (Lighting, Panels, Cables), Plumbing (Pipes, Valves, Fixtures), Fire Protection Systems",
      "Level of Detail — LOD 100 (Conceptual) through LOD 400 (Construction-Ready)",
      "BIM Coordination & Clash Detection — Interdisciplinary conflict resolution and issue tracking",
      "Quantity Takeoffs & BOQ Extraction — Model-driven quantities and bills for budgeting and procurement",
      "As-Built BIM Modeling — Models derived from laser scans or field verification for renovation and facilities management",
    ],
  },

  /* ── Benefits ──────────────────────────────────────── */
  benefits: {
    title: "Benefits of Revit Modeling Services",
    items: [
      {
        title: "Reduce Construction Errors",
        text: "Identify and resolve design conflicts before they reach the jobsite—catching clashes in the model saves costly rework, delays, and material waste.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Improve Coordination Across Disciplines",
        text: "Architects, engineers, and MEP designers work from one shared Revit model, keeping every discipline aligned throughout the project.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Faster Project Execution",
        text: "Parametric modeling and automation shorten design development, with firms reporting up to 76% savings in design hours.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Cost Optimization",
        text: "Accurate quantity takeoffs and BOQ extraction support budgeting, procurement, and value engineering decisions.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Scalable Offshore Support",
        text: "Expert Revit teams scale with your project needs at competitive rates.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Global Standards Compliance",
        text: "Models follow your BIM Execution Plan and regional standards, with full IFC interoperability.",
      },
    ],
  },

  /* ── FAQ ───────────────────────────────────────────── */
  faq: {
    tag: "FAQ",
    title: "Popular Questions",
    text: "Have questions about how our Revit Modeling Services can help your project? Find answers to some of the most common inquiries below.",
    items: [
      {
        q: "What is included in your Revit modeling services?",
        a: "Our Revit modeling services cover architectural, structural, and MEP modeling, custom Revit family creation, clash detection and coordination, quantity takeoffs and BOQ extraction, and as-built modeling. We develop models from 2D CAD drawings, laser scans, concept sketches, or project documentation. All models are built to your specified LOD (100-400) and delivered with construction-ready documentation.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "What LOD (Level of Development) do you deliver?",
        a: "We deliver models from LOD 100 through LOD 400. For detailed design, fabrication, and construction planning, LOD 300–400 is generally sufficient.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "How do you ensure quality and coordination across disciplines?",
        a: "Every model goes through multiple QA rounds — automated clash detection in Revit, federated clash checks in Navisworks, and peer review against your BIM execution plan and view templates.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "Can you work from 2D CAD drawings to create Revit models?",
        a: "Yes. We convert 2D CAD drawings into parametric 3D Revit models, so you don't have to start from scratch.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "Do you provide custom Revit family creation?",
        a: "Yes. We create parametric Revit families for architectural, structural, MEP, and manufacturer-specific content that match your standards.",
      },
    ],
  },

  /* ── Insights ──────────────────────────────────────── */
  insights: {
    tag: "Insights & Guides",
    title: "Related Revit Modeling\nArticles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for Revit Modeling.",
    articleSlugs: [
      "organizing-finish-schedules",
      "custom-retail-display-casework",
      "detailing-custom-reception-desks",
    ],
  },

  /* ── CTA ───────────────────────────────────────────── */
  cta: {
    title: "Ready to develop high-precision\nRevit models for your project?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};