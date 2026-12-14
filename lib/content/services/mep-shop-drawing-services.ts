import type { DetailService } from "./types";
import { svcHref } from "./helpers";

// Images: live site /images folder. Copy them to public/images and change to "/images".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/mep-shop-drawing-services
export const mepShopDrawingServices: DetailService = {
  template: "detail",
  slug: "mep-shop-drawing-services",
  seo: {
    title: "MEP Shop Drawing Services",
    description:
      "Precise, clash-free MEP shop drawings for HVAC, plumbing, electrical and fire protection — fabrication-ready, coordinated in BIM and built for faster installation.",
  },
  hero: {
    title: "MEP Shop Drawing Services",
    image: `/1791217340586_3f36z2.webp`,
  },

  /* ── Intro ─────────────────────────────────────────── */
  intro: {
    title: "Precision MEP Drawings. Zero Clashes. Faster Installation.",
    paragraphs: [
      "The MEP shop drawings serve as a bridge between design and construction. MEP shop drawings convert the designs into exact information for fabricating mechanical, electrical, and plumbing systems. The experts at Camellia Buildtech will help you create accurate shop drawings using coordinated BIM models, ensuring that all the necessary dimensions, routing, and elevations are available for you.",
    ],
    highlight: "40% faster, accurate, and fully coordinated right away.",
    after: [
      "Our MEP drawings bridge the critical gap between design and construction, helping to resolve potential conflicts with structural elements or other building services before they become costly site problems. By visualizing complex systems in a coordinated 3D environment, we support seamless prefabrication, reduce RFIs, and ensure your project stays on schedule. Our precision-driven approach guarantees that every drawing is accurate, coordinated, and ready for immediate use.",
    ],
    features: [
      {
        title: "Cost Estimation",
        text: "Design the system with efficiency in mind while ensuring high quality.",
      },
      {
        title: "Value Engineering",
        text: "Optimize system design for cost and performance without sacrificing quality.",
      },
      {
        title: "Quality Assurance",
        text: "Rigorous ISO-certified reviews to ensure every drawing is error-free and reliable.",
      },
      {
        title: "Communication",
        text: "Clarity in drawings where all parties agree and make things simple for implementation.",
      },
    ],
    image: `/1791217348373_js9m3k.webp`,
  },

  /* ── Workflow ──────────────────────────────────────── */
  approach: {
    title: "Our MEP Shop Drawing Workflow",
    text: "Our system is meant to convert your project's needs into practical documentation. We have a.",
    steps: [
      {
        title: "Design & Data Review",
        points: [
          "We begin by thoroughly reviewing project specifications, design documents, and the coordinated BIM model.",
          "Our team identifies the scope for all MEP trades, ensuring alignment with architectural and structural plans.",
        ],
      },
      {
        // TODO: verify end of first point on live site (truncated in source)
        title: "Model Creation & Detailing",
        points: [
          "Skilled BIM professionals use Autodesk Revit to develop detailed, data-rich 3D models for HVAC, plumbing, electrical, and fire protection systems.",
          "We generate fabrication-ready drawings complete with hanger details, pipe spools, and equipment clearances.",
        ],
      },
      {
        // TODO: verify end of first point on live site (truncated in source)
        title: "Coordination & Clash Resolution",
        points: [
          "We perform advanced clash detection to identify and resolve conflicts between MEP systems and other building elements in the virtual environment.",
          "Our multi-discipline coordination ensures a fully integrated, clash-free design before any work begins on site.",
        ],
      },
      {
        // TODO: verify end of first point on live site (truncated in source)
        title: "QA & Final Delivery",
        points: [
          "Each drawing set is subjected to a separate quality control process to check conformity to our standards and your project's needs.",
          "The final construction-ready drawings and as-built drawings will be provided by us.",
        ],
      },
    ],
    ctaBox: {
      title: "Have a project in mind?",
      button: { label: "Start Your Project", href: "/contact" },
    },
    image: `/1791217356477_v95wl.webp`,
    moreServices: [
      { label: "Architectural BIM Services", href: svcHref("pdf-to-bim-conversion-services") },
      { label: "Structural BIM Services", href: svcHref("3d-structural-bim-modeling") },
      { label: "MEP Shop Drawings", href: svcHref("mep-shop-drawing-services") },
      { label: "Scan to BIM Services", href: svcHref("scan-to-bim-services") },
      { label: "Construction Documentation", href: svcHref("construction-drawings-services") },
      { label: "3D Rendering & Visualization", href: svcHref("3d-rendering-services") },
    ],
  },

  /* ── Why Camellia Buildtech? ───────────────────────── */
  whatSets: {
    title: "Why Camellia Buildtech?",
    text: "",
    items: [
      {
        title: "US-Trained Professionals with a Focus on Accuracy",
        text: "The combination of our highly knowledgeable team and their dedication to accuracy guarantees that the drawings produced will always meet the highest possible standards of quality.",
      },
      {
        title: "Scalable Teams for Large Volume MEP Conversions",
        text: "We can rapidly scale our dedicated workforce to handle projects of any size, from individual buildings to large-scale developments, without compromising on quality.",
      },
      {
        title: "Intelligent BIM Models for Practical Applications",
        text: "Not only do we produce drawings, but we also generate smart, information-loaded BIM models that act as the sole source of information for fabrication, installation, and future building management.",
      },
      {
        title: "Fast Turnaround with Reliable Project Delivery",
        text: "With our efficient workflow and process, we are able to provide drawing packages that are both accurate and timely.",
      },
      {
        title: "Dedicated Teams for Seamless Project Continuity",
        text: "We assign a dedicated team to your project, ensuring consistent communication, deep understanding of your standards, and seamless continuity from start to finish.",
      },
      {
        title: "Customized BIM Models to Match Your Standards",
        text: "Our drawings and models are customized according to your own standards, LOD needs, and fabrication processes so that what you get can be readily used by you.",
      },
      {
        title: "Rigorous Quality Control for Error-Free Deliverables",
        text: "Our ISO-certified quality process includes multiple review stages to guarantee that every drawing is clash-free, coordinated, and error-free.",
      },
      {
        title: "Cost-Effective Offshore BIM Conversion Services",
        text: "Partner with us to access top-tier BIM and CAD expertise at a competitive cost, maximizing your project's value and efficiency.",
      },
    ],
  },

  /* ── Scope ─────────────────────────────────────────── */
  scope: {
    title: "Detailed Scope of MEP Shop Drawing",
    image: `/1791217366741_hss8cg.webp`,
    items: [
      "HVAC Duct & Piping Shop Drawings",
      "Plumbing & Process Piping Drawings",
      "Electrical & Fire Protection Drawings",
      "Fabrication-Ready Spool Drawings",
      "Sleeve, Insert, & Penetration Drawings",
      "MEP BIM Coordination & Clash Detection",
      "As-Built & Field Revision Drawings",
    ],
  },

  /* ── Benefits ──────────────────────────────────────── */
  benefits: {
    title: "Benefits of MEP Shop Drawing Services",
    items: [
      {
        title: "Reduce Construction Errors",
        text: "Drawings with more details reduce errors on site.",
      },
      {
        title: "Improve On-Site Coordination",
        text: "Clash-free designs guarantee seamless cooperation among all trades.",
      },
      {
        title: "Faster Project Execution",
        text: "Detailed prefabrication and clear instructions speed up installation.",
      },
      {
        title: "Cost Optimization",
        text: "Accurate material takeoffs and clash prevention keep your project on budget.",
      },
      {
        title: "Scalable Offshore Support",
        text: "Access a flexible, expert team to match your project's changing needs.",
      },
      {
        title: "Global Standards Compliance",
        text: "All drawings meet international building codes and project requirements.",
      },
    ],
  },

  /* ── FAQ ───────────────────────────────────────────── */
  faq: {
    tag: "FAQ",
    title: "Popular Questions",
    text: "Have questions about our MEP Shop Drawing Services? Find answers to some of the most common inquiries below.",
    items: [
      {
        q: "What are MEP shop drawings?",
        a: "MEP shop drawings are detailed and specific trade diagrams prepared from the design drawings and models in BIM. They offer the exact size information, routing, elevations, and connection information required for efficient fabrication and installation of mechanical, electrical, and plumbing systems on site.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "How do MEP shop drawings prevent construction delays?",
        a: "Our shop drawings help resolve conflicts between MEP systems and other elements of the building in the virtual model, so problems are found and fixed before they reach the site.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "What is included in a typical set of MEP shop drawings?",
        a: "The usual contents will involve the HVAC ductwork layout, piping layout, plumbing, electrical conduit, and fire protection layouts, along with sizes, elevations, hanger locations, spool drawings, and equipment layouts.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "Can you work with our existing BIM standards and templates?",
        a: "Yes. We customize our models and drawings to match your standards, LOD (Level of Development) requirements, and project specifications.",
      },
    ],
  },

  /* ── Insights ──────────────────────────────────────── */
  insights: {
    tag: "Insights & Guides",
    title: "Related MEP Shop Drawing\nServices Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for MEP Shop Drawing Services.",
    articleSlugs: [],
  },

  /* ── CTA ───────────────────────────────────────────── */
  cta: {
    title: "Ready to produce installation-ready\nMEP shop drawings?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};