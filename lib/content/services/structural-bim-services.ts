import type { DetailService } from "./types";
import { bimMoreServices, dummy } from "./helpers";

// NOTE: images dummy hain (picsum) — asli image URLs yahan daalo.
// "TODO" wali lines screenshot me animation ki wajah se dikh nahi rahi thi — live site se exact text check kar lena.
export const structuralBimServices: DetailService = {
  template: "detail",
  slug: "structural-bim-services",
  seo: {
    title: "Structural BIM Services",
    description:
      "Structural BIM services that convert 2D drawings, PDFs and sketches into intelligent Revit models for safe, buildable designs.",
  },
  hero: {
    title: "Structural BIM Services",
    image:"/1791216270317_recv1v.webp",
  },

  intro: {
    title: "Intelligent Structural BIM Solutions for Safe & Buildable Designs",
    paragraphs: [
      "A well-structured building does not just begin with the laying of beams; it involves smart design and effective coordination. The Structural BIM services offered by us will allow you to convert structural drawings into smart 3D models, which in turn will ensure that you can avoid rework and costly mistakes while achieving unprecedented construction efficiency.",
    ],
    highlight:
      "40% fewer on-site clashes and accurate structural documentation from day one.",
    after: [
      "By converting 2D structural drawings, PDFs, and hand-drawn sketches into intelligent Revit models, we provide a single source of truth for all project stakeholders. From foundations and beams to columns and reinforcements, our models are rich with geometry and data—supporting everything from clash detection to quantity takeoffs.",
    ],
    features: [
      {
        title: "Structural Integrity",
        text: "Validate design using thorough 3D modeling and loading to ensure safety and compliance with codes before the start of construction.",
      },
      {
        title: "Accurate Quantity Takeoffs",
        text: "Extract reliable material quantities and Bar Bending Schedules (BBS) directly from the model for precise cost estimation and procurement planning.",
      },
      {
        title: "Clash-Free Coordination",
        text: "Resolve any conflicts that arise between structural, architectural, and mechanical, electrical, and plumbing (MEP) systems using virtual design.",
      },
      {
        title: "Fabrication-Ready Output",
        text: "Create thorough shop and erection drawings for steel, reinforcement, and precast works to help with proper fabrication and erection without any errors.",
      },
    ],
    image: "/1791218203672_e4ejgl.webp",
  },

  approach: {
    title: "Our approach to Structural BIM Services",
    text: "A structured workflow ensuring accurate models from conceptual design to construction documents.",
    steps: [
      {
        title: "Design Workflow",
        points: [
          "Review each structural drawing manually to identify gaps, missing dimensions, or geometric inconsistencies before modeling begins.",
          // TODO: exact text
          "Define Level of Development goals from LOD 100 to LOD 500 based on the project phase.",
          "Model the complete structural system—foundations, beams, columns, slabs, trusses, and reinforcement—in native Revit parametric form.",
        ],
      },
      {
        title: "Planning Workflow",
        points: [
          // TODO: exact text
          "Organize models with levels, grids, and view templates that match your company standards.",
          "Identify dimension gaps and ambiguities early and clarify them with your team before modeling.",
          "Establish scope and coordination flow at the outset to avoid changes later in the project.",
        ],
      },
      {
        title: "Material Workflow",
        points: [
          // TODO: exact text
          "Assign properties such as fire ratings, manufacturer specifications, and code classifications to each element.",
          "Add data intelligence to legacy material information so it is ready for takeoffs and scheduling.",
          "Create custom Revit families where standard elements don't meet project needs.",
        ],
      },
      {
        title: "Project Workflow",
        points: [
          // TODO: pehle 3 points ka exact text
          "Run interference checks and geometric verification against source drawings before model submission.",
          "Deliver files in RVT, IFC, NWC, and 3D DWG formats, along with 2D drawings and schedules.",
          "Issue revision markups with change logs for every design update or RFI response during the project lifecycle.",
          "Coordinate final handover documentation including as-built models, material schedules, and BIM Execution Plan compliance reports.",
        ],
      },
    ],
    ctaBox: {
      title: "Ready to Start Your Project?",
      button: { label: "Start Your Project", href: "/contact" },
    },
    image: "/1791218212051_nf4ccn.webp",
    moreServices: bimMoreServices,
  },

  whatSets: {
    title: "What Sets Our Structural BIM Services Apart",
    text: "BIM expertise in structural models goes hand in hand with an effective process of converting them into models that are geometrically precise and usable. It's about more than copying; it's about modeling to make better decisions.",
    items: [
      {
        title: "Consultations First",
        text: "We have a clear understanding of your project objectives, LOD levels, and documentation needs prior to initiating the modeling process.",
      },
      {
        title: "Concept to Reality",
        text: "Convert early-stage PDFs into mass models for feasibility studies and stakeholder presentations.",
      },
      {
        title: "Design Development Support",
        text: "Create phased models from Schematic Design (SD) through Design Development (DD) to Construction Documents (CD).",
      },
      {
        title: "Material & Specification Mapping",
        text: "Assign reinforcement grades, steel sections, concrete strengths, and connection details based on project documentation.",
      },
      {
        title: "Builder-Ready Models",
        text: "Prepare models with contractor workflows in mind—supporting fabrication, erection sequencing, and on-site installation.",
      },
    ],
  },

  scope: {
    title: "Detailed Scope of Structural BIM Services",
    image: "/1791301208459_t6ked0t.webp",
    items: [
      "Foundation Modeling",
      "Concrete Framing",
      "Structural Steel Modeling",
      "Precast & Modular Structures",
      "Reinforcement Detailing",
      "Level of Detail (LOD 100–500)",
      "Clash Detection & Coordination",
      "Quantity Takeoffs & BOQ Extraction",
      "Structural As-Built Modeling",
    ],
  },

  benefits: {
    title: "Benefits of Structural BIM Services",
    items: [
      {
        title: "Enhanced Visualization",
        text: "Transform two-dimensional structural diagrams into three-dimensional models, which will help in enhancing design validation and visualization.",
      },
      // TODO: neeche ke descriptions live site se exact text se replace karo
      {
        title: "Improved Coordination",
        text: "Detect clashes early and resolve conflicts with architectural and MEP systems before construction begins.",
      },
      {
        title: "Accurate Material Takeoffs",
        text: "Pull Bills of Quantities and bar bending schedules straight from the model for better cost management.",
      },
      {
        title: "Reduced Errors & Rework",
        text: "Clash-free, verified models simplify the workflow from design through construction and cut costly rework.",
      },
      {
        title: "Faster Project Delivery",
        text: "Automated documentation and coordinated models streamline the path from design to construction.",
      },
      {
        title: "Code Compliance & Safety",
        text: "Models are built to meet ACI, AISC, BS, IS, and other international structural standards.",
      },
    ],
  },

  faq: {
    tag: "FAQ",
    title: "Popular Questions About Structural BIM Services",
    text: "Our structured conversion process ensures that all structural models derived from drawings and PDFs conform to your requirements, LOD criteria, and documentation guidelines.",
    items: [
      {
        q: "What file formats can you convert to structural BIM?",
        a: "We offer translation services for vector PDF files, drawings that have been scanned, multi-page blueprints, and even hand-drawn sketches. Any dimension inaccuracies that may be found during the translation process are brought to your attention.",
      },
      // TODO: neeche ke answers live site se exact text se replace karo
      {
        q: "What is the timeline for a typical structural BIM conversion project?",
        a: "It depends on the number of drawings, structural complexity, and the level of detail required. We share a schedule once the scope is defined—our AI-assisted workflows can be up to 40% faster than traditional methods.",
      },
      {
        q: "What Level of Development (LOD) do you deliver?",
        a: "We deliver from LOD 100 (conceptual / massing) to LOD 500 (as-built), based on your project stage and an assessment of your files and requirements.",
      },
      {
        q: "How do you ensure model accuracy?",
        a: "Every model goes through interference checks and geometric verification against the source drawings. Any issues are resolved together with your team before delivery.",
      },
    ],
  },

  insights: {
    tag: "Structural BIM Insights",
    title: "Structural BIM Engineering & Analysis Articles",
    text: "Explore rebar detailing, steel framing BIM, seismic coordination, and structural fabrication workflows.",
    articleSlugs: [
      "custom-retail-display-casework",
      "detailing-australian-joinery-sets",
      "how-scan-to-bim-supports-smart-building-operations",
    ],
  },

  cta: {
    title: "Ready to engineer precision\nstructural BIM models?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};