import type { DetailService } from "./types";
import { svcHref } from "./helpers";

// Content purani live site (camelliabuildtech.com/services/cad-to-bim-conversion-services) se mila liya hai.
// Images bhi live site wali hi. Agar ye images apne project ke public/images me copy kar lo, to LIVE ko "/images" kar dena.
// "TODO" wali lines live site pe chhupi thi (animation / band accordion) — exact text check kar lena.
const LIVE = "https://www.camelliabuildtech.com/images";

export const cadToBimConversion: DetailService = {
  template: "detail",
  slug: "cad-to-bim-conversion-services",
  seo: {
    title: "CAD to BIM Conversion Services",
    description:
      "Expert CAD to BIM conversion services — 2D AutoCAD drawings converted into data-filled, accurate 3D Revit BIM models. 40% faster, accurate and fully coordinated.",
  },
  hero: { title: "CAD to BIM Conversion Services", image: `/1791215922166_lfgb0s.webp` },

  intro: {
    title: "Transform 2D CAD Drawings into Intelligent BIM Models.",
    paragraphs: [
      "Camellia Buildtech offers expert CAD to BIM Conversion services, which involve the conversion of 2D CAD drawings into data-filled and accurate BIM models. We assist architectural, engineering, and construction professionals in upgrading legacy CAD data into smart 3D BIM models.",
    ],
    highlight: "40% faster, accurate, and fully coordinated right away",
    after: [
      "Our experienced offshore BIM professionals convert drawings created in AutoCAD to BIM models using Revit. Every model is ensured to be in line with international standards and suitable for further processes such as clash detection.",
      "From 2D CAD drawings to coordinated BIM models, we assist AEC organizations in scaling up fast.",
    ],
    features: [
      {
        title: "Cost Estimation",
        text: "Extract accurate quantities and generate reliable Bills of Quantities directly from the intelligent model.",
      },
      {
        title: "Value Engineering",
        text: "Analyze the model to identify cost-saving opportunities without compromising on design or quality.",
      },
      {
        title: "Quality Assurance",
        text: "Rigorous QA/QC checks and human interpretation ensure the highest level of accuracy in every model.",
      },
      {
        title: "Communication",
        text: "We work as a seamless extension of your team with clear, proactive communication throughout the project.",
      },
    ],
    image: `/1791215932800_avutke.webp`,
  },

  approach: {
    title: "Our Approach to CAD to BIM",
    text: "We follow a structured, transparent workflow to ensure your CAD files are converted into accurate.",
    steps: [
      {
        title: "Design & Discovery",
        points: [
          "We begin by thoroughly analyzing your existing CAD drawings, understanding your project goals, and defining the required Level of Development (LOD).",
          "Reviewing all incoming CAD files and project specifications.",
          "Establishing BIM standards, templates, and naming conventions.",
          // TODO: teesra point live site pe chhupa tha
        ],
      },
      {
        title: "Modeling & Conversion",
        points: [
          // TODO: exact text (live site pe chhupa tha)
          "Converting 2D CAD geometry into intelligent Revit elements.",
          "Modeling architectural, structural, and MEP systems at the agreed LOD.",
          "Creating custom Revit families where required.",
        ],
      },
      {
        title: "Quality & Coordination",
        points: [
          // TODO: exact text (live site pe chhupa tha)
          "Multi-step QA/QC checks against the source CAD drawings.",
          "Clash detection and coordination across disciplines.",
          "Resolving discrepancies and queries with your team.",
        ],
      },
      {
        title: "Delivery & Refinement",
        points: [
          // TODO: exact text (live site pe chhupa tha)
          "Delivering native RVT files along with IFC, NWC, or 3D DWG as needed.",
          "Extracting drawings, schedules, and quantities from the model.",
          "Incorporating feedback and revisions after delivery.",
        ],
      },
    ],
    ctaBox: {
      title: "Ready to Start Your Project?",
      button: { label: "Start Your Project", href: "/contact" },
    },
    image: `/1791215944718_1q85sb.webp`,
    // is page ka sidebar list alag hai (live site jaisa)
    moreServices: [
      { label: "Architectural Solutions", href: svcHref("architectural-drawing-documentation-services") },
      { label: "MEP Solutions", href: svcHref("mep-clash-detection-services") },
      { label: "Structural Solutions", href: svcHref("3d-structural-bim-modeling-services") },
      { label: "Scan to BIM", href: svcHref("point-cloud-to-bim-modeling-services") },
      { label: "PDF to BIM", href: svcHref("pdf-to-bim-conversion-services") },
      { label: "CAD to BIM", href: svcHref("cad-to-bim-conversion-services") },
    ],
  },

  whatSets: {
    title: "Why Camellia Buildtech?",
    text: "",
    items: [
      { title: "End-to-End BIM Modeling Solutions", text: "We offer all-round services from CAD drawings to conversion into BIM models to architectural, structural, and MEP modeling." },
      {
        title: "Client-Focused Collaboration",
        text: "We operate as an integral extension of your own in-house team. Our effective communication and knowledge of your requirements help us develop models that exactly fit your specifications.",
      },
      {
        title: "Flexible Engagement Support",
        text: "Thanks to our adaptable systems, you can increase or decrease your support according to your project needs. You can choose between getting help for one particular project or working together on an ongoing basis.",
      },
      {
        title: "US-Trained Professionals with a Focus on Accuracy",
        text: "We are a team of experts who can provide all your models with meticulous attention to detail. Our expertise and knowledge of AEC processes help us provide you with reliable services.",
      },
      {
        title: "Scalable Teams for Large Volume Conversions",
        text: "We have the ability to manage any-sized project. We have scalable teams that can process a large number of drawings without compromising quality and meeting deadlines for even the largest portfolio.",
      },
      {
        title: "Intelligent BIM Models for Practical Applications",
        text: "Our models are not only three-dimensional but are also smart assets. We have models that are data-heavy and fully capable of being used for practical applications such as collision detection, coordination, takeoffs, and facilities management.",
      },
      {
        title: "Rigorous Quality Control for Error-Free Deliverables",
        text: "Through our QA/QC process, which is comprised of several steps, every aspect of the model, ranging from dimensions to the accuracy of the data itself, will be validated and confirmed.",
      },
      {
        title: "Cost-Effective Offshore BIM Conversion Services",
        text: "With the help of our professional offshore teams, you can get exceptional BIM services at substantial savings. This is a great way to add value to your project.",
      },
    ],
  },

  scope: {
    title: "Detailed Scope of CAD to BIM Conversion",
    text: "We convert legacy 2D CAD drawings into data-rich 3D BIM models ready for clash detection, quantity takeoffs, and coordination.",
    image: `/cd-sets-blueprint.jpg`,
    items: [
      "Architectural Modeling (Walls, Doors, Windows, Finishes)",
      "Structural Modeling (Columns, Beams, Slabs)",
      "MEP Modeling (HVAC, Electrical, Plumbing)",
      "LOD 100-400 BIM Models",
      "BIM Coordination & Clash Detection",
      "Quantity Takeoffs & BOQ Extraction",
      "As-Built BIM Conversion",
    ],
  },

  benefits: {
    // live site pe isi page pe yahi heading hai
    title: "Benefits of Construction Documentation Services",
    items: [
      {
        title: "Improved Visualization",
        text: "Develop 3D models from 2D drawings to make the design clear for everyone, improving decision-making and communication.",
      },
      // TODO: neeche ke descriptions live site pe band the — exact text check kar lena
      { title: "Clash-Free Coordination", text: "Detect and resolve clashes between disciplines before they reach the site." },
      { title: "Accurate Quantity Takeoffs", text: "Generate reliable quantities and BOQs directly from the BIM model." },
      { title: "Reduced Errors and Rework", text: "Validated, coordinated models cut design inconsistencies and costly rework." },
      { title: "Faster Project Delivery", text: "Automated documentation shortens the path from design to construction." },
      { title: "Scalable Offshore Execution", text: "Offshore teams scale with your workload to convert large drawing sets on time." },
    ],
  },

  faq: {
    tag: "FAQ",
    title: "Popular Questions",
    text: "Have questions about how our CAD to BIM Conversion service can help your project? Find answers to some of the most common inquiries below.",
    items: [
      {
        q: "Which type of CAD drawings can be converted?",
        a: "We are capable of converting a wide range of CAD drawings, including AutoCAD (DWG, DXF) and other 2D formats. Our team also has the expertise to work with scanned drawings and PDFs as part of the conversion process.",
      },
      // TODO: neeche ke answers live site pe band the — exact text check kar lena
      {
        q: "What LOD can you provide?",
        a: "We deliver BIM models from LOD 100 to LOD 400, based on your project phase and how the model will be used.",
      },
      {
        q: "Do you also offer clash detection services?",
        a: "Yes. We coordinate architectural, structural, and MEP models and run clash detection, resolving issues with your team before delivery.",
      },
      {
        q: "Can you handle large-scale CAD to BIM conversion projects?",
        a: "Yes. Our scalable offshore teams can process large drawing sets and multi-building portfolios without compromising quality or deadlines.",
      },
    ],
  },

  insights: {
    tag: "Insights & Guides",
    title: "Related CAD to BIM Conversion\nServices Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for CAD to BIM Conversion Services.",
    articleSlugs: ["organizing-finish-schedules", "custom-retail-display-casework", "detailing-custom-reception-desks"],
  },

  cta: {
    title: "Ready to upgrade your 2D CAD\nfiles into\nrich 3D BIM models?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};