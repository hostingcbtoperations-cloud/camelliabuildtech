import type { DetailService } from "./types";
import { svcHref } from "./helpers";

// Images: live site /images folder. Copy them to public/images and change to "/images".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/3d-structural-bim-modeling-services
export const structuralBimModelingServices: DetailService = {
  template: "detail",
  // NOTE: live site URL is /services/3d-structural-bim-modeling-services — kept your slug so routing doesn't break.
  slug: "3d-structural-bim-modeling",
  seo: {
    title: "3D Structural BIM Modeling",
    description:
      "Intelligent, data-rich 3D structural BIM models of foundations, columns, beams, floors and roofs — built to your LOD, fully coordinated and ready for construction.",
  },
  hero: {
    title: "3D Structural BIM Modeling",
    image: `/1791216625205_nsw8b4.webp`,
  },

  /* ── Intro ─────────────────────────────────────────── */
  intro: {
    title: "Transform Structural Blueprints into Intelligent 3D BIM Models.",
    paragraphs: [
      "3D Structural BIM Modeling is our service where we transform your intent for structural design into a data-filled digital form. We provide intelligent 3D models of your structural components like foundations, columns, beams, floors, and roofs that become the one-stop source for all stakeholders of the project. Our service is not just about drafting; it involves putting all the important information in the model.",
    ],
    highlight:
      "\"Achieve up to 40% faster project coordination with our accurate and fully coordinated 3D structural models.\"",
    after: [
      "Our models are designed according to your specified Level of Development (LOD), meaning that your models will have the appropriate level of detail based on your phase of project development. Be it conceptual design models or construction document-ready models, our approach is accurate and reliable. We don't model buildings; we build the digital foundation of your projects.",
    ],
    features: [
      {
        title: "Cost Estimation",
        text: "Extract correct quantities of materials and estimate cost accurately from the model.",
      },
      {
        title: "Value Engineering",
        text: "Analyze structural systems and materials to identify cost-saving opportunities without sacrificing performance.",
      },
      {
        title: "Quality Assurance",
        text: "Internal checks and collision detection help deliver error-free and accurate modeling.",
      },
      {
        title: "Seamless Communication",
        text: "Provide a clear, centralized digital platform for collaboration between architects, engineers, and contractors.",
      },
    ],
    image: `/1791216639209_zdr1wn.webp`,
  },

  /* ── Workflow ──────────────────────────────────────── */
  approach: {
    title: "Our Workflow",
    text: "With our simplified and efficient four-stage process, we guarantee that your 3D Structural BIM.",
    // TODO: step points below follow the live page; verify exact wording (collapsed on live site)
    steps: [
      {
        title: "Design & Data Collection",
        points: [
          "Review of existing design documents such as CAD drawings, sketches, and architectural or MEP models.",
          "Definition of the scope of work and LOD, followed by project-specific templates.",
        ],
      },
      {
        title: "Model Planning & Coordination",
        points: [
          "Alignment of the structural grid, levels, and reference geometry with the architectural and MEP models.",
          "Identification of key structural systems to model, such as the steel frame, concrete slabs, and foundations.",
        ],
      },
      {
        title: "Material & Component Modeling",
        points: [
          "A detailed Revit model is built with all structural components, including reinforcement.",
          "Material properties and structural loads are added so the model is ready for analysis.",
        ],
      },
      {
        title: "Project Review & Final Delivery",
        points: [
          "Internal quality control and clash detection against other building systems.",
          "The model and documentation are put through final review and delivered in your required format (e.g., RVT, DWG, IFC).",
        ],
      },
    ],
    ctaBox: {
      title: "Have a project in mind?",
      button: { label: "Start Your Project", href: "/contact" },
    },
    image: `/1791216651722_2zrai.webp`,
    moreServices: [
      { label: "Architectural BIM Modeling", href: svcHref("pdf-to-bim-conversion-services") },
      { label: "MEP BIM Modeling", href: svcHref("bim-services") },
      { label: "3D Structural BIM Modeling", href: svcHref("3d-structural-bim-modeling") },
      { label: "Scan to BIM Services", href: svcHref("scan-to-bim-services") },
      { label: "BIM Coordination & Clash Detection", href: svcHref("bim-services") },
      { label: "Construction Documentation", href: svcHref("construction-drawings-services") },
    ],
  },

  /* ── Why Camellia Buildtech? ───────────────────────── */
  whatSets: {
    title: "Why Camellia Buildtech?",
    text: "",
    items: [
      {
        title: "US-Trained Professionals with a Focus on Accuracy",
        text: "Our group of engineers and modelers works in a US-style fashion, focused on precision and following the best standards within our industry. We provide models that you can rely on.",
      },
      {
        title: "Scalable Teams for Large Volume Projects",
        text: "Our team of BIM experts can be scaled up quickly to cope with projects of any level of complexity and volume. This enables us to complete projects on time and perform large conversions.",
      },
      {
        title: "Intelligent BIM Models for Practical Applications",
        text: "We create \"intelligent\" models that contain actionable data, not just 3D geometry. This makes our models ideal for analysis, quantity takeoffs, and direct use in the field.",
      },
      {
        title: "Fast Turnaround with Reliable Project Delivery",
        text: "We appreciate the significance of being quick. Through our enhanced workflow process, we can provide you with an accurate structural model in record time.",
      },
      {
        title: "Dedicated Teams for Seamless Project Continuity",
        text: "We allocate specific teams for your project, making sure that there is consistency, full comprehension of your needs, and continuity throughout the whole process.",
      },
      {
        title: "Customized BIM Models to Match Your Standards",
        text: "We don't force a one-size-fits-all approach. Our models are built to match your specific company standards, templates, and naming conventions.",
      },
      {
        title: "Rigorous Quality Control for Error-Free Deliverables",
        text: "Our multi-stage quality assurance and control process, including automated clash detection, guarantees that your deliverables are accurate, coordinated, and error-free.",
      },
      {
        title: "Cost-Effective Offshore BIM Conversion Services",
        text: "As a premier global provider, we offer significant cost advantages without sacrificing quality, making us a strategic technical partner for AEC firms worldwide.",
      },
    ],
  },

  /* ── Scope ─────────────────────────────────────────── */
  scope: {
    title: "Detailed Scope of Structural BIM",
    image: `/1791216657820_o7ei6.webp`,
    items: [
      "Structural Framing (Beams, Columns, Slabs)",
      "Foundations (Footings, Piles, Grade Beams)",
      "Core & Shell (Walls, Roofs, Stairs)",
      "Reinforcement Detailing (Rebar Layout & Scheduling)",
      "BIM Coordination & Clash Detection",
      "Quantity Takeoffs & BOQ Extraction",
    ],
  },

  /* ── Benefits ──────────────────────────────────────── */
  benefits: {
    title: "Benefits of Structural BIM Modeling",
    items: [
      {
        title: "Reduce Construction Errors",
        text: "Create accurate models that minimize costly on-site rework and change orders.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Improve Design Coordination",
        text: "Keep structural, architectural, and MEP systems aligned throughout the project.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Faster Project Execution",
        text: "Clear, coordinated models help speed up approvals, fabrication, and construction.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Cost Optimization",
        text: "Accurate material quantities support smarter purchasing decisions.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Scalable Offshore Support",
        text: "A flexible team that absorbs workload spikes and tight deadlines.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Global Standards Compliance",
        text: "Deliverables designed to meet international standards.",
      },
    ],
  },

  /* ── FAQ ───────────────────────────────────────────── */
  faq: {
    tag: "FAQ",
    title: "Popular questions",
    text: "Have questions about how our 3D Structural BIM Modeling service can help your project? Find answers to some of the most common inquiries below.",
    items: [
      {
        q: "What is the typical Level of Development (LOD) for your structural models?",
        a: "Structural BIM models can be created for all phases of the project, usually starting from LOD 100 during the conceptual phase and going up to LOD 400 for the fabrication/construction phase. We will help you determine the LOD that is right for your project requirements, ensuring that the model has the right amount of detail for whatever purpose it was intended for.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "What software do you use for structural BIM modeling?",
        a: "Autodesk Revit is our primary tool. We also use other software for analysis and coordination, and deliver files in RVT, DWG, or IFC formats.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "Can you coordinate the structural model with existing architectural and MEP models?",
        a: "Yes. We use your architectural and MEP models as the basis for grids, levels, and openings, then run clash detection to keep every system coordinated.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "What deliverables can I expect from your service?",
        a: "A typical package includes a data-rich Revit model, construction documents, shop drawings, clash reports, and material takeoffs — all in your agreed formats and standards.",
      },
    ],
  },

  /* ── Insights ──────────────────────────────────────── */
  insights: {
    tag: "Insights & Guides",
    title: "Related 3D Structural BIM\nModeling Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for 3D Structural BIM Modeling.",
    articleSlugs: [],
  },

  /* ── CTA ───────────────────────────────────────────── */
  cta: {
    title: "Ready to build clash-free\n3D structural BIM models?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};