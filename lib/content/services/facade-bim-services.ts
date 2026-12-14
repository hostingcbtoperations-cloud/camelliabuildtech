import type { DetailService } from "./types";
import { svcHref } from "./helpers";

// Images: purani live site wali hi (camelliabuildtech.com/images/...).
// Agar ye images apne project ke public/images me copy kar lo, to LIVE ko "/images" kar dena.
// "TODO" wali lines live site pe chhupi thi — exact text check kar lena.
const LIVE = "https://www.camelliabuildtech.com/images";
export const facadeBimServices: DetailService = {
  template: "detail",
  slug: "facade-bim-services",
  seo: {
    title: "Facade BIM Services",
    description: "Facade BIM modeling for curtain walls, cladding and glazing systems — coordinated, fabrication-ready models for high-performance building envelopes.",
  },
  hero: { title: "Facade BIM Services", image: `/168-1920x750.jpg` },

  intro: {
    title: "Intelligent Facade BIM for High-Performance Building Envelopes",
    paragraphs: [
      "Facade systems are critical to a building's aesthetics, energy performance, and structural integrity. However, managing their complexity—with intricate geometries, specific material constraints, and tight tolerances—often leads to coordination issues and costly rework. Our Facade BIM Modeling services transform design concepts into data-rich, parametric 3D models, unlocking precision and efficiency for every stage of your project.",
    ],
    highlight: "Eliminate clashes, optimize material usage, and achieve fabrication-ready accuracy from day one.",
    after: [
      // TODO: exact text (screenshot me aadha hi dikh raha tha)
      "By creating a single, centralized digital representation of your facade system, we connect design intent with construction reality. Our models facilitate early clash detection, seamless collaboration between architects, engineers, and fabricators, and accurate quantity takeoffs—ensuring your facade is buildable, coordinated, and delivered on time and within budget.",
    ],
    features: [
      {
        title: "Design Coordination",
        text: "Make sure the facade aligns seamlessly with the structure, architecture, and MEP systems.",
      },
      {
        title: "Fabrication Readiness",
        text: "The models that we produce are created with the production workflow of the contractor in mind and thus provide a means for creating accurate shop drawings and instructions for fabrication.",
      },
      {
        title: "Quality Assurance",
        text: "All models are thoroughly checked against source drawings and the design intent to make sure that geometry and material properties are correct.",
      },
      {
        title: "Cost & Material Optimization",
        text: "Drive value engineering by exploring design alternatives. Our models allow for accurate quantity take-offs (QTO) of materials like glass, cladding, and framing for precise cost estimation.",
      },
    ],
    image: `/facade-highrise-installation.jpg`,
  },

  approach: {
    title: "Our Approach",
    text: "Our Facade BIM service is built on a structured, collaborative process that ensures every model is.",
    steps: [
      {
        title: "Design Workflow",
        points: [
          "Checking the design packages, structural grid, and MEP requirements to find any clash and/or missing information before modeling.",
          // TODO: exact text
          "Set LOD objectives from LOD 100 to LOD 400 based on project stage and deliverables.",
          "Use native Revit parametric families for curtain walls, panels, louvers, and glazing.",
        ],
      },
      {
        title: "Planning Workflow",
        points: [
          // TODO: exact text
          "Set up project standards, view templates, and a coordinate system for integration with the whole building model.",
          "Work with your team to clarify missing or ambiguous material specifications.",
          "Define scope and interfaces up front to prevent scope creep.",
        ],
      },
      {
        title: "Material Workflow",
        points: [
          // TODO: exact text
          "Embed fire ratings, manufacturer information, and physical specifications into every facade object.",
          "Enrich model data to support takeoffs, scheduling, and future facility management.",
          "Create custom Revit families for unique or proprietary components.",
        ],
      },
      {
        title: "Project Workflow",
        points: [
          // TODO: exact text
          "Run interference checks and verify geometry against the source files.",
          "Deliver outputs in RVT, IFC, NWC, or 3D DWG with 2D shop drawings and material schedules.",
        ],
      },
    ],
    ctaBox: {
      title: "Ready to Start Your Project?",
      button: { label: "Start Your Project", href: "/contact" },
    },
    image: `/facade-worker-inspection.jpg`,
    // Facade page ka sidebar list alag hai (PDF to BIM nahi, Facade hai)
    moreServices: [
      { label: "Architectural BIM Services", href: svcHref("architectural-bim-services") },
      { label: "Structural BIM Services", href: svcHref("structural-bim-services") },
      { label: "MEP BIM Services", href: svcHref("mep-bim-services") },
      { label: "Facade BIM Services", href: svcHref("facade-bim-services") },
      { label: "Scan to BIM Services", href: svcHref("scan-to-bim-services") },
      { label: "Clash Detection & Coordination", href: svcHref("bim-coordination-and-clash-detection") },
    ],
  },

  whatSets: {
    title: "What Sets Our Work Apart",
    text: "Our expertise is more than just 3D visualization. Our understanding of building envelope systems is coupled with our methodical digital engineering process to create models that are precise, coordinated, and actually usable for construction and fabrication.",
    items: [
      {
        title: "Project Consultations",
        text: "We begin by knowing exactly what your project's objectives, facade performance needs, and LOD are so that we can offer our services in perfect harmony with them.",
      },
      { title: "Concept & Feasibility", text: "We take early concept drawings and turn them into massing models for feasibility studies and presentations." },
      {
        title: "Design Development",
        text: "We develop detailed, full-scale facade models in stages (SD to DD and CD), ensuring the design evolves accurately from concept to detailed design.",
      },
      {
        title: "Material & Color Schemes",
        text: "We assign precise material, finish types, and color schemes to the model based on project documentation, creating a realistic digital representation.",
      },
      {
        title: "Modeling for Builders",
        text: "Our models are prepared with the contractor and fabricator in mind, making them ideal for creating fabrication tickets, installation plans, and shop drawings.",
      },
    ],
  },

  scope: {
    title: "Detailed Scope of Façade BIM Services",
    text: "Our comprehensive service covers the full spectrum of facade elements, providing a complete digital solution for your project.",
    image: `/cd-sets-blueprint.jpg`,
    items: [
      "Curtain Wall Modeling (Stick, Unitized, Point-Supported)",
      "Cladding & Panel Systems (Metal, Stone, Terracotta, Composite)",
      "Glazing & Window Systems (Fixed, Operable, Skylights)",
      "Complex & Freeform Geometry Modeling",
      "Level of Detail (LOD 100–400)",
      "BIM Coordination & Clash Detection",
      "Fabrication & Shop Drawing Production",
      "Quantity Takeoffs & BOQ Extraction",
    ],
  },

  benefits: {
    title: "Benefits of Facade BIM Services",
    items: [
      { title: "Enhanced Visualization", text: "Move beyond flat drawings to experience the facade in 3D, providing clear visual understanding for all stakeholders." },
      // TODO: neeche ke descriptions live site se exact text se replace karo
      { title: "Improved Coordination", text: "Find and resolve clashes with structure and MEP systems early, avoiding problems on site." },
      { title: "Accurate Quantity Takeoffs", text: "Get reliable quantities for glass, framing, sealants, and fasteners directly from the model." },
      { title: "Reduced Errors & Rework", text: "A coordinated, verified model reduces design inconsistencies and fabrication errors." },
      { title: "Faster Project Execution", text: "Streamlined workflows from design through installation shorten delivery time." },
      { title: "Scalable Offshore Support", text: "Our offshore team handles high-volume modeling on large, complex facade projects." },
    ],
  },

  faq: {
    tag: "FAQ",
    title: "Popular Questions",
    text: "Using our well-structured process, you are guaranteed to receive a facade BIM model that conforms to all the requirements of your project.",
    items: [
      {
        q: "What types of facade systems do you model?",
        a: "We model a wide range of facade systems including complex curtain walls (stick and unitized), cladding panels, glazing systems, louvers, and intricate custom geometries. We can handle projects of any scale, from small commercial buildings to large-scale, landmark skyscrapers.",
      },
      // TODO: neeche ke answers live site se exact text se replace karo
      {
        q: "What Level of Development (LOD) do you deliver for facades?",
        a: "We deliver from LOD 100 to LOD 400, and LOD 500 for as-built models. LOD 350 supports coordination, while LOD 400 covers fabrication and assembly detail.",
      },
      {
        q: "How do you ensure the facade model is coordinated with the rest of the building?",
        a: "We run clash detection in Navisworks or similar software against the architectural, structural, and MEP models, and resolve every clash before delivery.",
      },
      {
        q: "Can you produce fabrication drawings from the BIM model?",
        a: "Yes. Our models contain the geometry and parametric data needed to produce shop drawing details and fabrication tickets.",
      },
    ],
  },

  insights: {
    tag: "Façade Engineering Insights",
    title: "Façade Detailing & BIM Modeling Articles",
    text: "Explore curtain wall fabrication, panelization, parametric glazing, and thermal envelope coordination.",
    articleSlugs: ["custom-retail-display-casework", "how-scan-to-bim-supports-smart-building-operations", "difference-between-cad-to-bim-and-scan-to-bim"],
  },

  cta: {
    title: "Ready to engineer complex\nfaçade BIM geometry?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};