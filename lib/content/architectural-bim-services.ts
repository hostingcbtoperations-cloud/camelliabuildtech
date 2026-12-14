import type { DetailService } from "./types";
import { dummy, svcHref } from "./helpers";

// NOTE: images dummy hain (picsum) — asli image URLs yahan daalo.
// "TODO" wali lines screenshot me animation ki wajah se dikh nahi rahi thi — live site ka exact text daal dena.
export const architecturalBimServices: DetailService = {
  template: "detail",
  slug: "architectural-bim-services",
  seo: {
    title: "Architectural BIM Services",
    description: "Architectural BIM services that convert sketches, CAD drawings and PDFs into intelligent 3D Revit models for every project stage.",
  },
  hero: { title: "Architectural BIM Services", image: dummy("arch-bim-hero", 1920, 750) },

  intro: {
    title: "Intelligent Architectural BIM for Every Project Stage", // TODO: exact heading
    paragraphs: [
      "Building Information Modeling (BIM) has transformed the way architects design, document, and deliver projects. Our Architectural BIM services convert design concepts—whether from sketches, CAD drawings, or PDFs—into intelligent 3D Revit models that support every stage of your project.",
    ],
    highlight: "45% faster design-to-construction transition with coordinated BIM deliverables.",
    after: [
      "Our architectural BIM services go beyond simple 3D modeling. We create information-rich models that serve as a single source of truth—enabling better visualization, seamless coordination, and data-driven decision-making from concept through construction and facility management.",
    ],
    features: [
      {
        title: "Enhanced Visualization",
        text: "Take your design concepts and turn them into photorealistic renderings, walkthroughs, and 3D models that will make your vision a reality.",
      },
      {
        title: "Clash-Free Coordination",
        text: "Identify and sort out any conflicts that may exist between architectural, structural, and MEP systems before construction.",
      },
      {
        title: "Accurate Quantity Takeoffs",
        text: "Extract precise material quantities and cost estimates directly from the BIM model for reliable budgeting and procurement planning.",
      },
      {
        title: "Seamless Collaboration",
        text: "Enable multidisciplinary teams to work from a single, coordinated model - improving communication and streamlining project workflows.",
      },
    ],
    image: dummy("arch-bim-towers", 1780, 1080),
  },

  approach: {
    title: "Our approach to Architectural BIM",
    text: "The systematic process we follow guarantees that each architectural BIM model satisfies your needs.",
    steps: [
      {
        title: "Concept & Design Workflow",
        points: [
          "Develop conceptual mass models from sketches or design briefs",
          "Build detailed architectural models including walls, floors, roofs, doors, windows, curtain walls, and finishes",
          "Support every phase from Schematic Design through Construction Documents", // TODO: exact text
        ],
      },
      {
        title: "Documentation & Coordination Workflow", // TODO: exact text
        points: [
          "Produce construction drawings and permit-ready drawing sets",
          "Run constructability reviews against the architectural model",
          "Detect and resolve clashes with structural and MEP models",
        ],
      },
      {
        title: "Material & Family Workflow", // TODO: exact text
        points: [
          "Assign material and finish specifications from project documents",
          "Create custom Revit families with manufacturer data",
          "Set up standard templates for consistent model output",
        ],
      },
      {
        title: "Delivery & Validation Workflow", // TODO: exact text
        points: [
          "Verify the model against source documents before delivery",
          "Deliver in multiple file formats with 2D drawings and schedules",
          "Update to as-built models at project close-out",
        ],
      },
    ],
    ctaBox: { title: "Ready to turn your drawings into an intelligent Revit model?", button: { label: "Start Your Project", href: "/contact" } }, // TODO: exact heading
    image: dummy("arch-bim-approach", 1520, 720),
    moreServices: [
      { label: "PDF to BIM Conversion Services", href: svcHref("pdf-to-bim-conversion-services") },
      { label: "Architectural BIM Services", href: svcHref("architectural-bim-services") },
      { label: "Structural BIM Services", href: svcHref("structural-bim-services") },
      { label: "MEP BIM Services", href: svcHref("mep-bim-services") },
      { label: "Scan to BIM Services", href: svcHref("scan-to-bim-services") },
      { label: "BIM Coordination & Clash Detection", href: svcHref("bim-coordination-and-clash-detection") },
    ],
  },

  whatSets: {
    title: "What Sets Our Work Apart",
    text: "Our architectural BIM skills are a blend of technical knowledge and design knowledge to produce accurate and usable models in construction.",
    items: [
      { title: "Consultations", text: "We begin by understanding your project goals, LOD requirements, and documentation standards before modeling starts." },
      { title: "Concept to As-Built Support", text: "From early feasibility studies and massing models to final as-built documentation—we support every project phase." },
      { title: "Design Development Excellence", text: "Stage-by-stage modeling from Schematic Design (SD) through Design Development (DD) to Construction Documents (CD)." },
      { title: "Material & Finish Intelligence", text: "Assign accurate materials, finishes, and colors based on project documentation for comprehensive model data." },
      {
        title: "Builder-Ready Models",
        text: "Models prepared with contractor workflows in mind—including shop drawings, coordination views, and constructibility details.",
      },
    ],
  },

  scope: {
    title: "Detailed Scope of Architectural BIM Services",
    image: dummy("arch-bim-scope", 1300, 760),
    items: [
      "Walls, floors, roofs, and ceilings",
      "Doors, windows, and openings",
      "Curtain wall systems and facades",
      "Staircases, railings, and custom architectural elements",
      "Interior spaces with furniture, fixtures, and equipment (FFE)",
      "Exterior building envelope and landscape elements",
      "Signage and wayfinding",
      "Photorealistic renderings and animations",
      "Virtual and augmented reality (VR/AR) experiences",
      "Construction drawings (plans, sections, elevations)",
      "Permit and approval drawing sets",
      "Level of Development (LOD 100–500)",
      "Clash detection and coordination",
      "Quantity takeoff and BOQ extraction",
      "Custom Revit family creation",
      "BIM Execution Plan (BEP) development",
      "As-built BIM modeling",
    ],
  },

  benefits: {
    title: "Benefits of Architectural BIM Services",
    items: [
      { title: "Enhanced Visualization", text: "Turn design concepts into immersive 3D models and renderings for better client understanding." },
      // TODO: neeche ke descriptions live site se exact text se replace karo
      { title: "Improved Design Quality", text: "Coordinated, data-rich models catch design issues early and keep every discipline aligned." },
      { title: "Accurate Quantity Takeoffs", text: "Pull reliable material quantities straight from the model for budgeting and procurement." },
      { title: "Reduced Errors & Rework", text: "Clash detection before construction prevents costly changes and delays on site." },
      { title: "Faster Project Delivery", text: "Streamlined documentation and coordination shorten the path from design to construction." },
      { title: "Scalable Expertise", text: "Dedicated offshore BIM teams scale with your workload without compromising quality." },
    ],
  },

  faq: {
    tag: "FAQ",
    title: "Popular Questions",
    text: "Our structured architectural BIM process ensures every model meets your requirements, LOD specifications, and project standards.",
    items: [
      {
        q: "What input formats can you use for architectural BIM modeling?",
        a: "We can create architectural BIM models from various inputs—including conceptual sketches, CAD drawings, PDFs, scanned blueprints, hand-drawn designs, and point cloud data from laser scanning. Our team reviews all inputs for gaps or inconsistencies before modeling begins.",
      },
      // TODO: neeche ke answers live site se exact text se replace karo
      {
        q: "What Level of Development (LOD) do you provide?",
        a: "We deliver models from LOD 100 to LOD 500. The required LOD is defined at the start of the project based on how the model will be used.",
      },
      {
        q: "What is the typical timeline for an architectural BIM project?",
        a: "It depends on drawing complexity and the required LOD. Once the scope is set we share a detailed schedule—coordinated BIM delivery can be up to 45% faster.",
      },
      {
        q: "How do you ensure model accuracy?",
        a: "Every model is checked geometrically against the source documents and run through interference checks. Any discrepancies are resolved with you before delivery.",
      },
    ],
  },

  insights: {
    tag: "Architectural BIM Insights",
    title: "Architectural BIM Articles & Technical Guides",
    text: "Explore parametric modeling workflows, CD package preparation, and architectural coordination case studies.",
    articleSlugs: ["organizing-finish-schedules", "custom-retail-display-casework", "detailing-custom-reception-desks"],
  },

  cta: {
    title: "Ready to bring your architectural\nBIM vision to life?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};
