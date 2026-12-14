import type { DetailService } from "./types";
import { svcHref } from "./helpers";

// Content purani live site (camelliabuildtech.com/services/pdf-to-bim-conversion-services) se mila liya hai.
// Images bhi live site wali hi. Agar ye images apne project ke public/images me copy kar lo, to LIVE ko "/images" kar dena.
// "TODO" wali lines live site pe chhupi thi (animation / band accordion) — exact text check kar lena.
const LIVE = "https://www.camelliabuildtech.com/images";

export const pdfToBimConversion: DetailService = {
  template: "detail",
  slug: "pdf-to-bim-conversion-services",
  seo: {
    title: "PDF to BIM Conversion Services",
    description:
      "PDF to BIM conversion services that turn 2D architectural, structural and MEP PDF drawings into advanced 3D Revit models — 40% faster, accurate and fully coordinated.",
  },
  hero: { title: "PDF to BIM Conversion Services", image: `/1791215867361_xejgag.webp` },

  intro: {
    title: "Precise PDF to BIM Conversion for Smarter Construction Projects",
    paragraphs: [
      "Your drawings stored in PDF format are valuable sources of information about your project, but their immobile nature hinders cooperation, clash detection, and digitalization processes. Our PDF to BIM conversion services convert 2D architectural, structural and MEP drawings into advanced 3D Revit models – unlocking all the capabilities of your project information.",
    ],
    highlight: "40% faster, accurate and fully coordinated right away.",
    after: [
      "Converting scans of blueprints, multiple pages PDFs and hand-drawn designs into valuable BIM models helps you get rid of all manual bottlenecks and avoid any version problems. It gives you a unique single source of information for each party involved in the project process.",
    ],
    features: [
      {
        title: "Cost Estimation",
        text: "Use precise amounts and measurements taken straight from the model for accurate cost estimation ready for the site.",
      },
      {
        title: "Value Engineering",
        text: "Find out about the alternatives to designs early on using an integrated model which enables better decision making and budgeting.",
      },
      {
        title: "Quality Assurance",
        text: "All models are always validated by comparing them to the source drawings to ensure accuracy of geometry and data.",
      },
      {
        title: "Communication",
        text: "3D model helps fill the communication gap between the technical team and other parties.",
      },
    ],
    image: `/1791215877857_tvb77.webp`,
  },

  approach: {
    title: "Our Approach",
    text: "With our structured PDF to BIM conversion service, we make sure that every single model will meet.",
    steps: [
      {
        title: "Design Workflow",
        points: [
          "Review of each PDF manually for gaps in information or geometric conflicts before modeling.",
          "Level of Detail goals set at LOD 100 to 500 according to your project phase and deliverables.",
          "Architectural, Structural, and MEP systems modeled in native Revit format with parametric intelligence.",
        ],
      },
      {
        title: "Planning Workflow",
        points: [
          // TODO: exact text (live site pe chhupa tha)
          "Models organized with levels, grids, and view templates that match your company standards.",
          "Missing dimensions and unclear details identified early and clarified with your team.",
          "Scope and coordination flow defined at the outset to avoid changes later in the project.",
        ],
      },
      {
        title: "Material Workflow",
        points: [
          // TODO: exact text (live site pe chhupa tha)
          "Materials, finishes, and specifications assigned to elements based on project documents.",
          "Data added to legacy drawing information so models are ready for takeoffs and scheduling.",
          "Custom Revit families created where standard elements don't meet project needs.",
        ],
      },
      {
        title: "Project Workflow",
        points: [
          // TODO: exact text (live site pe chhupa tha)
          "Interference checks and geometric verification against the source PDFs before delivery.",
          "Delivery in RVT, IFC, NWC, or 3D DWG formats with 2D drawings and schedules.",
        ],
      },
    ],
    ctaBox: {
      title: "Ready to Start Your Project?",
      button: { label: "Start Your Project", href: "/contact" },
    },
    image: `/1791215889057_mt8t8.webp`,
    // is page ka sidebar list alag hai (live site jaisa)
    moreServices: [
      { label: "CAD to BIM Conversion", href: svcHref("cad-to-bim-conversion-services") },
      { label: "Architectural Documentation", href: svcHref("architectural-drawing-documentation-services") },
      { label: "Construction Drawings", href: svcHref("construction-drawings-services") },
      { label: "Revit Modeling Services", href: svcHref("revit-modeling-services") },
      { label: "PDF to BIM Conversion", href: svcHref("pdf-to-bim-conversion-services") },
      { label: "Structural BIM Modeling", href: svcHref("3d-structural-bim-modeling-services") },
    ],
  },

  whatSets: {
    title: "What sets our work apart",
    text: "Our BIM experience is coupled with an organized conversion process, producing models that are not only exact copies of the building but can actually be used.",
    items: [
      { title: "Consultations", text: "The project goal, LOD, and documentation requirements are understood by us even before modeling begins." },
      { title: "Concept Drawings", text: "PDF files in the early phase are converted to create mass models for feasibility studies and presentations to stakeholders." },
      { title: "Design Development", text: "Full-scale models are created in stages starting from SD to DD and CD." },
      { title: "Material and Color Schemes", text: "Material and finish types and colors are assigned based on project documentation in your model." },
      { title: "Modeling for Builders", text: "Models are prepared keeping in mind the contractor's workflow." },
    ],
  },

  scope: {
    title: "Detailed Scope of PDF to BIM",
    text: "We convert complex 2D PDF drawing packages into fully parametric, intelligent 3D BIM models complying with your exact project standards.",
    image: `/1791215896659_jygmc8.webp`,
    items: [
      "Architectural Modeling (Walls, Doors, Windows, Finishes)",
      "Structural Modeling (Beams, Columns, Slabs)",
      "MEP Modeling (HVAC, Electrical, Plumbing)",
      "Level of Detail (LOD 100-400)",
      "BIM Coordination & Clash Detection",
      "Quantity Takeoffs & BOQ Extraction",
      "As-Built BIM Modeling",
    ],
  },

  benefits: {
    title: "Benefits of PDF to BIM Conversion Services",
    items: [
      { title: "Enhanced Visualization", text: "Convert flat drawings into 3D models for better understanding." },
      // TODO: neeche ke descriptions live site pe band the — exact text check kar lena
      { title: "Improved Coordination", text: "Detect and resolve clashes between disciplines before construction begins." },
      { title: "Accurate Quantity Takeoffs", text: "Extract reliable material quantities directly from the BIM model." },
      { title: "Reduced Errors & Rework", text: "Verified, coordinated models cut design inconsistencies and costly rework." },
      { title: "Faster Project Execution", text: "Streamlined documentation shortens the path from design to construction." },
      { title: "Scalable Offshore Support", text: "Our offshore team handles large volumes of PDF drawings efficiently." },
    ],
  },

  faq: {
    tag: "FAQ",
    title: "Popular questions",
    text: "The structured conversion process that we follow guarantees that all models derived from PDFs will conform to your requirements, LOD criteria, and documentation guidelines.",
    items: [
      {
        q: "What file formats can you convert to BIM?",
        a: "We provide translation services for vector PDF files, drawings scanned manually, multiple-page blueprints, and even manually drawn sketches. The dimensions are checked during translation, and any issues identified are brought to the notice of your team before completing the translation process.",
      },
      // TODO: neeche ke answers live site pe band the — exact text check kar lena
      {
        q: "What is the timeline for a typical PDF to BIM conversion project?",
        a: "It depends on the number of drawings, project complexity, and the required LOD. We share a clear schedule once the scope is confirmed.",
      },
      {
        q: "What Level of Development (LOD) do you deliver?",
        a: "We deliver from LOD 100 to LOD 500, based on your project phase and how the model will be used.",
      },
      {
        q: "How do you ensure model accuracy?",
        a: "Every model is checked against the source PDFs through interference checks and geometric verification, and any issues are resolved with your team before delivery.",
      },
    ],
  },

  insights: {
    tag: "Insights & Guides",
    title: "Related PDF to BIM Conversion\nServices Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for PDF to BIM Conversion Services.",
    articleSlugs: ["organizing-finish-schedules", "custom-retail-display-casework", "detailing-custom-reception-desks"],
  },

  cta: {
    title: "Ready to convert your PDF\ndrawings into\nintelligent BIM models?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};