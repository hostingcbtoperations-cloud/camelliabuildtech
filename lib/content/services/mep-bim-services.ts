import type { DetailService } from "./types";
import { bimMoreServices, dummy } from "./helpers";

// NOTE: images dummy hain (picsum) — asli image URLs yahan daalo.
// Content purani live site se mila liya hai. "TODO" wali lines live site pe chhupi thi — exact text check kar lena.
export const mepBimServices: DetailService = {
  template: "detail",
  slug: "mep-bim-services",
  seo: {
    title: "MEP BIM Services",
    description: "MEP BIM modeling and coordination for mechanical, electrical, plumbing and fire protection systems — clash-free, fabrication-ready Revit models.",
  },
  hero: { title: "MEP BIM Services", image: "/1791216784441_srhire.webp" },

  intro: {
    title: "Intelligent MEP BIM Modeling for Complex Building Systems",
    paragraphs: [
      "The MEP BIM services we offer take the disparate mechanical, electrical, plumbing, and fire protection systems and coordinate them to create a comprehensive 3D Revit model. Our team ensures that all the systems of your building are in one place to enable clash detection, optimum routing of systems, and constructible models.",
    ],
    highlight: "Up to 40% faster coordination, clash-free designs, and fabrication-ready models.",
    after: [
      "From concept design through shop drawings and installation, our MEP BIM solutions provide a single source of truth for all stakeholders. Whether you're an MEP consultant, general contractor, or developer, we help you visualize, validate, and deliver projects with greater certainty and fewer surprises.",
    ],
    features: [
      {
        title: "Clash-Free Coordination",
        text: "Identify and resolve hard and soft clashes between MEP systems early in design—before they become expensive field problems.",
      },
      {
        title: "Fabrication-Level Detailing",
        text: "Create models with LOD 350-400, taking into account pipe spools, ductwork detailing, location of hangers, and bill of materials for fabrication straight from the models.",
      },
      {
        title: "Accurate Quantity Takeoffs",
        text: "Provide accurate information about material takeoffs and bills of quantities right from the BIM models.",
      },
      {
        title: "Seamless Collaboration",
        text: "Create an integrated digital space where everyone can collaborate based on common data to avoid misunderstandings.",
      },
    ],
    image:"/1791218291711_blr41.webp",
  },

  approach: {
    title: "Our Approach to MEP BIM",
    text: "Every MEP project presents unique coordination challenges. Our structured approach ensures that.",
    steps: [
      {
        title: "Design Workflow",
        points: [
          "Review of existing MEP drawings, specifications, and project requirements before modeling begins.",
          "Establish LOD goals from LOD 100 (conceptual) to LOD 400 (fabrication-ready) based on project phase and deliverables.",
          "Model mechanical systems (HVAC, ductwork, AHUs), electrical systems (lighting, power, conduits, cable trays), plumbing, and fire protection natively in Revit.", // TODO: exact end
          "Build custom Revit families for components missing from standard libraries.", // TODO: exact text
        ],
      },
      {
        title: "Planning Workflow",
        points: [
          // TODO: exact text
          "Set up exchange schedules and coordination workflows aligned with your BIM Execution Plan.",
          "Configure levels, grids, view templates, and worksets to your naming standards.",
          "Flag dimensional gaps and missing data early and confirm them with your team.",
          "Establish a clash detection and resolution process to limit mid-project changes.",
        ],
      },
      {
        title: "Material Workflow",
        points: [
          // TODO: exact text
          "Attach specifications, fire ratings, manufacturers, and model numbers to every component.",
          "Add data to legacy MEP drawings so models are ready for takeoff, scheduling, and facility management.",
          "Create custom parametric families for unusual equipment.",
        ],
      },
      {
        title: "Project Workflow",
        points: [
          // TODO: exact text
          "Run full interference checks and geometry verification against source documents before delivery.",
          "Resolve all clashes and discrepancies with your team so models are fully coordinated.",
          "Deliver RVT, IFC, NWC, or 3D DWG files with 2D drawings, schedules, and clash reports.",
        ],
      },
    ],
    ctaBox: {
      title: "Ready to Start Your Project?",
      button: { label: "Start Your Project", href: "/contact" },
    },
    image:"/1791218299190_mmuyyn.webp",
    moreServices: bimMoreServices,
  },

  whatSets: {
    title: "What Sets Our MEP BIM Work Apart",
    text: "MEP BIM expertise at our organization is rooted in an engineering background, together with a well-defined conversion approach. We develop models that are not only geometrically sound but entirely functional in terms of coordination, fabrication, and erection.",
    items: [
      {
        title: "Fabrication-Ready Modeling",
        text: "We design with constructability in mind, which involves spooling, hanger location, and joint detail to facilitate prefabrication and easy installation.",
      },
      {
        title: "Multi-Discipline Integration",
        text: "We coordinate mechanical, electrical, plumbing, and fire protection systems with architectural and structural components, ensuring seamless integration across all trades.",
      },
      {
        title: "Code-Compliant Designs",
        text: "All systems are modeled in alignment with NEC, IPC, NFPA, ASHRAE, and local jurisdictional codes, ensuring safety and regulatory compliance.",
      },
      {
        title: "Tailored to Your Workflow",
        text: "We work within your Revit templates, standards, and collaboration platforms (including BIM 360 and Autodesk Construction Cloud), integrating directly into your existing processes.",
      },
      {
        title: "Proactive Problem-Solving",
        text: "We identify conflicts and coordination issues early, providing practical adjustment recommendations that keep projects on budget and schedule.",
      },
    ],
  },

  scope: {
    title: "Detailed Scope of MEP BIM Services",
    image:"/1791216831035_wowg7j.webp",
    items: [
      "Mechanical Modeling (HVAC)",
      "Plumbing & Fire Protection Modeling",
      "Electrical Modeling",
      "Clash Detection & Coordination",
      "Shop Drawing & IFC Drawings",
      "MEP Spool Drawings",
      "Quantity Takeoffs & BOM Extraction",
    ],
  },

  benefits: {
    title: "Benefits of MEP BIM Services",
    items: [
      { title: "Enhanced Visualization", text: "Convert flat 2D drawings into detailed 3D models for better understanding of complex MEP routing." },
      // TODO: neeche ke descriptions live site se exact text se replace karo
      { title: "Improved Coordination", text: "Find and fix clashes between MEP and structural or architectural elements before construction." },
      { title: "Accurate Quantity Takeoffs", text: "Get reliable material quantities and bills of quantities straight from coordinated models." },
      { title: "Reduced Rework & Errors", text: "Clash-free, coordinated designs help you avoid costly on-site changes." },
      { title: "Faster Project Delivery", text: "Coordination runs smoothly from design through fabrication to installation." },
      { title: "Scalable Offshore Support", text: "Experienced BIM staff handle large volumes of MEP drawings efficiently." },
    ],
  },

  faq: {
    tag: "FAQ",
    title: "Popular Questions About MEP BIM Services",
    text: "Our structured MEP BIM process ensures that all models conform to your project requirements, LOD criteria, and documentation standards. Here are answers to the most common questions we receive.",
    items: [
      {
        q: "What MEP disciplines do you model?",
        a: "Our modeling includes all major MEP disciplines such as Mechanical (heating, ventilation, and air conditioning, ductwork, AHU, FCU, Plant Room), Electrical (lighting, power, cable trays, conduits, switchgear, fire alarm system), Plumbing (water piping, sanitary piping, rainwater piping, fixtures), and Fire Protection (sprinklers, hydrants, fire dampers).",
      },
      // TODO: neeche ke answers live site se exact text se replace karo
      {
        q: "What Level of Development (LOD) do you deliver?",
        a: "We offer LOD 100 through LOD 400, matched to your project stage. For fabrication and shop production we typically work at LOD 350 to 400.",
      },
      {
        q: "How do you ensure clash-free coordination?",
        a: "We federate MEP models with architectural and structural models in Navisworks or Solibri, and resolve hard, soft, and workflow clashes with you before completion.",
      },
      {
        q: "What software and file formats do you work with?",
        a: "We model in Autodesk Revit and coordinate in Navisworks or Solibri. Deliverables include RVT, IFC, NWC, or 3D DWG files, plus 2D shop drawings, schedules, and clash reports.",
      },
    ],
  },

  insights: {
    tag: "MEP Engineering Insights",
    title: "MEP BIM & Clash Coordination Articles",
    text: "Explore HVAC routing, spool drawings, clash detection protocols, and multi-trade engineering coordination.",
    articleSlugs: ["understanding-mep-drafting-standards", "types-of-mep-shop-drawings", "mep-bim-coordination-checklist"],
  },

  cta: {
    title: "Ready to coordinate seamless\nMEP BIM engineering?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};