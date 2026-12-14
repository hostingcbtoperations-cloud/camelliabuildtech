import type { DetailService } from "./types";
import { svcHref } from "./helpers";

// Images: live site /images folder. Copy them to public/images and change to "/images".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/spool-drawing-services
export const spoolDrawingServices: DetailService = {
  template: "detail",
  slug: "spool-drawing-services",
  seo: {
    title: "Spool Drawing Services",
    description:
      "Shop-ready isometric and orthographic pipe spool drawings extracted from intelligent BIM models — with BOMs, weld maps and unique spool numbering for faster prefabrication.",
  },
  hero: {
    title: "Spool Drawing Services",
    image: `/1791217399530_hc5a1.webp`,
  },

  /* ── Intro ─────────────────────────────────────────── */
  intro: {
    title: "Turn Complex Piping Systems into Shop-Ready Spool Drawings.",
    paragraphs: [
      "At Camellia Buildtech, our Spool Drawing Services offer a solution for complicated piping arrangements by providing fabrication drawings that help increase efficiency and accuracy in the process. We produce spool drawings, which can be both isometric and orthographic, based on the intelligent 3D model of BIM. This method guarantees that all the components and welds in the drawing will represent the installed ones precisely.",
    ],
    highlight: "BIM-driven spooling reduces material waste by 30-35%.",
    after: [
      "As your top choice for a BIM and CAD services outsourcing company, we make sure that you get the maximum advantages of the current BIM spooling technology, allowing your projects to have easy access to decreased rework, minimized costs, and project certainty. Our service is fully compatible with your processes and provides you with accurate and coordinated spools.",
    ],
    features: [
      {
        title: "Cost Estimation",
        text: "Generate accurate bills of materials and quantity takeoffs directly from your spool drawings for precise cost control.",
      },
      {
        title: "Value Engineering",
        text: "Optimize spool segmentation and material usage to enhance fabrication efficiency and maximize project value.",
      },
      {
        title: "Quality Assurance",
        text: "Ensure error-free deliverables through a rigorous quality control process where every drawing is checked against the 3D model and industry standards.",
      },
      {
        title: "Communication",
        text: "Enhance collaboration across design, shop, and field teams with clear, standardized spool packages that serve as a single source of truth.",
      },
    ],
    image: `/1791217414692_jvf1yh.webp`,
  },

  /* ── Approach ──────────────────────────────────────── */
  approach: {
    title: "Our Approach to Spool Drawing Services",
    text: "Our service methodology is an organized and thorough process aimed at providing you with quality.",
    // TODO: steps 1–3 + first point of step 4 — verify exact wording (collapsed on live site)
    steps: [
      {
        title: "Design",
        points: [
          "BIM Model Reception & Review: We receive and review your coordinated 3D model along with project standards and specifications.",
          "Model Validation: We validate that the model has the level of detail required for accurate spool extraction.",
          "Standards Alignment: We tailor the drawing format and tagging to match your project requirements.",
        ],
      },
      {
        title: "Planning",
        points: [
          "Spool Definition & Numbering: We define spool boundaries based on fabrication, transport, and installation needs.",
          "Project Workflow Development: We provide fixed-price scheduling and estimates before work starts.",
          "Standardization: We finalize numbering, tagging conventions, and drawing templates.",
        ],
      },
      {
        title: "Material",
        points: [
          "Bill of Materials (BOM) Creation: We generate an accurate BOM directly from the model.",
          "Material Mapping: Every component is mapped to its specification for smooth procurement.",
          "Weld Map Development: We define all weld joints and inspection hold points.",
        ],
      },
      {
        title: "Project Workflow",
        points: [
          "Automated Spool Sheet Generation: Spool sheets are generated with plans, elevations, isometric views, and auto-dimensions.",
          "Rigorous Quality Control: Every single drawing undergoes an independent check by a second engineer to catch errors before they reach the shop floor.",
          "Project Tracking & Delivery: We maintain version control and provide a complete handover package, including all drawings, BOMs, and data files, to support your fabrication and construction teams.",
        ],
      },
    ],
    ctaBox: {
      title: "Have a project in mind?",
      button: { label: "Start Your Project", href: "/contact" },
    },
    image: `/1791217421212_mxg3tj.webp`,
    moreServices: [
      { label: "Architectural BIM Services", href: svcHref("pdf-to-bim-conversion-services") },
      { label: "Structural BIM Services", href: svcHref("3d-structural-bim-modeling") },
      { label: "MEP Shop Drawings", href: svcHref("mep-shop-drawing-services") },
      { label: "Scan to BIM Services", href: svcHref("scan-to-bim-services") },
      { label: "Spool Drawing Services", href: svcHref("spool-drawing-services") },
    ],
  },

  /* ── Why Camellia Buildtech? ───────────────────────── */
  whatSets: {
    title: "Why Camellia Buildtech?",
    text: "",
    items: [
      {
        title: "US-Trained Professionals with a Focus on Accuracy",
        text: "Our team of experienced engineers and detailers brings US-trained expertise to every project, ensuring a meticulous focus on accuracy and adherence to international codes like ASME B31.3 and AWS standards.",
      },
      {
        title: "Scalable Teams for Large Volume Spool Projects",
        text: "We can scale our dedicated team of BIM professionals to handle projects of any size, from complex industrial plants to large-scale MEP systems, ensuring we meet your deadlines without compromising quality.",
      },
      {
        title: "Intelligent BIM Models for Practical Applications",
        text: "We do not simply produce drawings; we produce spools through intelligent, coordinated BIM models. This guarantees that each dimension, weld, and part is both practical and clash-free, ensuring smooth production in the shop.",
      },
      {
        title: "Fast Turnaround with Reliable Project Delivery",
        text: "Our automated, process-driven workflows enable rapid spool generation—keeping projects on schedule. We provide transparent, real-time communication and accountability across all time zones.",
      },
      {
        title: "Dedicated Teams for Seamless Project Continuity",
        text: "We assign a dedicated team to your project to ensure seamless continuity, deep understanding of your specific requirements, and consistent quality from start to finish.",
      },
      {
        title: "Customized BIM Models to Match Your Standards",
        text: "We adapt our deliverables to match your specific EPC drawing format, title block, and project standards, ensuring our documentation integrates flawlessly with your existing systems.",
      },
      {
        title: "Rigorous Quality Control for Error-Free Deliverables",
        text: "Our ISO 9001-certified quality process includes a second-engineer check on every drawing, guaranteeing an error-free package that minimizes costly rework.",
      },
      {
        title: "Cost-Effective Offshore BIM Conversion Services",
        text: "By leveraging our global delivery model, we provide premium spool drawing services at highly competitive rates, giving you the best value for your project budget.",
      },
    ],
  },

  /* ── Scope ─────────────────────────────────────────── */
  scope: {
    title: "Scope of Spool Drawing Services",
    image: `/1791217427035_pxxcds.webp`,
    items: [
      "Spool Extraction from 3D BIM Models (Revit, Plant 3D)",
      "Isometric & Orthographic Drawing Production",
      "Detailed Fabrication & Assembly Drawings",
      "Bill of Materials (BOM) & Material Takeoff Lists",
      "Weld Map & Inspection Drawing Preparation",
      "Component Tagging & Unique Spool Numbering",
      "As-Built Spool Drawing Updates",
    ],
  },

  /* ── Benefits ──────────────────────────────────────── */
  benefits: {
    title: "Benefits of Spool Drawing Services",
    items: [
      {
        title: "Accelerated Project Delivery",
        text: "Prefabrication-ready spools speed up on-site installation and compress overall construction schedules.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Improved Quality & Safety",
        text: "Shop-based fabrication under controlled conditions reduces mistakes and improves site safety.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Reduced Waste & Cost",
        text: "Accurate drawings cut material surplus and costly rework.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Cost Optimization",
        text: "Precise takeoffs and efficient fabrication planning deliver real savings.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Global Standards Compliance",
        text: "Deliverables follow international standards (ASME, AWS) and your client specifications.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Scalable Offshore Support",
        text: "A large, skilled workforce that scales to your project demand.",
      },
    ],
  },

  /* ── FAQ ───────────────────────────────────────────── */
  faq: {
    tag: "FAQ",
    title: "Popular Questions",
    text: "Have questions about our Spool Drawing Services? Find answers to some of the most common inquiries below.",
    items: [
      {
        q: "What is a spool drawing and why is it important?",
        a: "A spool drawing (also called a fabrication isometric) is a detailed technical fabrication document that shows an individual pipe spool ready for shop fabrication. It contains all dimensions, weld locations, material specifications, cut lengths, and fabrication notes needed to cut, fit, and weld a pipe assembly before it is transported to the field for installation. Spool drawings are important because they shift complex fabrication work from the construction site to a controlled shop environment, dramatically improving quality, safety, and speed while reducing material waste and rework.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "What are the key features included in your spool drawings?",
        a: "Our spool packages include spool numbers linked to parent isometrics, pipe lengths, shop and field weld numbers, a full BOM with material grades, end preparations, PWHT and NDE requirements, fabrication weight, and a north arrow.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "Which industries benefit most from professional spool drawing services?",
        a: "Oil and gas, petrochemical and refinery, power, chemical, pharmaceutical, food and beverage, and industrial facilities with complex MEP systems. Modular construction and offshore platforms also benefit greatly.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "How do spool drawings help reduce construction time and cost?",
        a: "They move welding into the shop, where work is faster and better controlled. Accurate drawings and material lists also reduce errors, rework, material waste, and budgeting mistakes.",
      },
    ],
  },

  /* ── Insights ──────────────────────────────────────── */
  insights: {
    tag: "Insights & Guides",
    title: "Related Spool Drawing Services\nArticles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for Spool Drawing Services.",
    articleSlugs: [],
  },

  /* ── CTA ───────────────────────────────────────────── */
  cta: {
    title: "Ready to accelerate\nprefabrication with\naccurate spool drawings?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};