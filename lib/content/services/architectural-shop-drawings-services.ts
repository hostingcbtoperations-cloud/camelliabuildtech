import type { DetailService } from "./types";
import { svcHref } from "./helpers";

// Images: live site /images folder. Copy them to public/images and change to "/images".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/architectural-shop-drawings-services
export const architecturalShopDrawingsServices: DetailService = {
  template: "detail",
  slug: "architectural-shop-drawings-services",
  seo: {
    title: "Architectural Shop Drawings & Details",
    description:
      "Fabrication-ready architectural shop drawings for facades, roofing, millwork, wall panels and more — prepared in Revit, clash-free and fully coordinated.",
  },
  hero: {
    title: "Architectural Shop Drawings & Details",
    image: `/1791216183431_9mcyzh.webp`,
  },

  /* ── Intro ─────────────────────────────────────────── */
  intro: {
    title: "From Concept to Construction - Precision in Every Detail.",
    paragraphs: [
      "The shop drawings are very important in bridging the gap between design and construction site realities since they turn the designer's vision into accurate and fabrication-ready information for the contractor and the fabricator to use at various stages during construction. We offer comprehensive services for making architectural shop drawings of all components, including facades, roofing, millwork, wall panels, and others.",
    ],
    highlight: "Fabrication-ready and fully coordinated right away.",
    after: [
      "All our shop drawings for our architectural designs are prepared using Revit software in the most recent version. This way, all the components will be clash-free. We address all problems beforehand, thus saving you time and money.",
    ],
    features: [
      {
        title: "Cost Estimation",
        text: "Get precise quantity take-offs and materials schedule for perfect budgeting control.",
      },
      {
        title: "Value Engineering",
        text: "Optimize materials and design details for fabrication efficiency and cost savings.",
      },
      {
        title: "Quality Assurance",
        text: "Enjoy the benefit of thorough dimensional verification and constructability.",
      },
      {
        title: "Seamless Communication",
        text: "Ensure clarity and alignment between architects, engineers, and contractors.",
      },
    ],
    image: `/1791216192080_cdnvd.webp`,
  },

  /* ── Approach ──────────────────────────────────────── */
  approach: {
    title: "Our Service Approach",
    text: "We go through a systematic and quality-based process to ensure that the shop drawings we provide.",
    steps: [
      {
        title: "Design & Data Collection",
        points: [
          "Collecting drawings in the following formats: CAD, PDF, Sketch",
          "Definition of material standards",
          "Defining the scope of work and LOD (200-500)",
        ],
      },
      {
        title: "Modeling & Layout Planning",
        points: [
          "Creating accurate floor plans, elevations, and sections",
          "Developing fabrication-ready shop drawings",
          "Adding dimensions, sections, fixings, and connection callouts",
        ],
      },
      {
        title: "Quality & Project Coordination",
        points: [
          "Running clash detection in Navisworks",
          "Validating dimensions and checking for errors",
          "Coordinating with structural and MEP systems",
        ],
      },
      {
        title: "Review & Final Delivery",
        points: [
          "Delivering in RVT, DWG, PDF, and IFC formats",
          "Including sequencing",
          "Delivering material schedules and fabrication sheets",
        ],
      },
    ],
    ctaBox: {
      title: "Have a project in mind?",
      button: { label: "Start Your Project", href: "/contact" },
    },
    image: `/1791216233709_pm8i5v.webp`,
    moreServices: [
      { label: "3D BIM Modeling", href: svcHref("bim-services") },
      { label: "As-Built Drawings", href: svcHref("bim-services") },
      { label: "MEP Shop Drawings", href: svcHref("bim-services") },
      { label: "Structural Shop Drawings", href: svcHref("bim-services") },
      { label: "Scan to BIM", href: svcHref("scan-to-bim-services") },
      { label: "Shop Drawings & Details", href: svcHref("architectural-shop-drawings-services") },
    ],
  },

  /* ── Why Camellia Buildtech? ───────────────────────── */
  whatSets: {
    title: "Why Camellia Buildtech?",
    text: "",
    items: [
      {
        title: "US-Trained Professionals with a Focus on Accuracy",
        text: "Our team is trained to US standards, ensuring your shop drawings adhere to international building codes and best practices for unmatched precision.",
      },
      {
        title: "Scalable Teams for Large Volume PDF Conversions",
        text: "We have the capacity to handle projects of any size, efficiently converting large volumes of 2D design files into detailed 3D Revit models.",
      },
      {
        title: "Intelligent BIM Models for Practical Applications",
        text: "As the shop drawings are made using the intelligent Revit model, this enables good visualization and data gathering.",
      },
      {
        title: "Fast Turnaround with Reliable Project Delivery",
        text: "We understand the importance of time in construction and are committed to delivering your shop drawings on schedule without compromising quality.",
      },
      {
        title: "Dedicated Teams for Seamless Project Continuity",
        text: "It takes a committed team to ensure continuous communication, complete understanding of the project, and smooth continuity throughout.",
      },
      {
        title: "Customized BIM Models to Match Your Standards",
        text: "All projects are different. We customize our BIM models and shop drawings according to your specifications and project needs.",
      },
      {
        title: "Rigorous Quality Control for Error-Free Deliverables",
        text: "Our multi-step quality assurance process ensures dimensional checks and constructability reviews for error-free documentation.",
      },
      {
        title: "Cost-Effective Offshore BIM Conversion Services",
        text: "Our services offer the best quality at an affordable price that will help you manage your finances efficiently.",
      },
    ],
  },

  /* ── Scope ─────────────────────────────────────────── */
  scope: {
    title: "Detailed Scope of Our Shop Drawings",
    image: `/1791216239521_es8s1.webp`,
    items: [
      "Architectural Modeling (Plans, Elevations, Sections)",
      "Interior & Exterior Detailing",
      "Millwork & Custom Fabrication",
      "Façade & Roofing Systems",
      "Installation & Sequencing Details",
      "Material & Dimension Identification",
      "LOD 200-500 Documentation",
    ],
  },

  /* ── Benefits ──────────────────────────────────────── */
  benefits: {
    title: "Key Benefits",
    items: [
      {
        title: "Reduce Construction Errors",
        text: "Reduce the chances of errors and confusion by having dimensional drawings.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Improve Project Coordination",
        text: "Keep all trades working from a single, shared source of truth.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Faster Project Execution",
        text: "Faster approvals and fabrication help keep your project on schedule.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Optimize Budget & Cost",
        text: "Optimized materials and processes help deliver significant cost savings.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Scalable Offshore Support",
        text: "Dedicated teams that scale up to meet your project demand.",
      },
      {
        // TODO: verify exact text on live site (collapsed)
        title: "Ensure Global Compliance",
        text: "Drawings that meet building standards help approvals move faster.",
      },
    ],
  },

  /* ── FAQ ───────────────────────────────────────────── */
  faq: {
    tag: "FAQ",
    title: "FAQs",
    text: "Have questions about our Architectural Shop Drawings & Details? Find answers to the most common inquiries below.",
    items: [
      {
        q: "What are Architectural Shop Drawings?",
        a: "Shop drawings for architectural projects are highly detailed and fabrication-level drawings made for the purpose of assembling and installing building assemblies such as facade, millwork, and roof. These drawings turn the design concept of an architect into practical instructions.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "What is included in your shop drawing deliverables?",
        a: "Our deliverables include detailed 2D and 3D drawings — plans, sections, elevations, material schedules, and installation sheets — typically provided in RVT, DWG, and PDF formats.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "What types of projects do you handle?",
        a: "We handle commercial, residential, and institutional projects, including facades, roofing, wall paneling, and millwork.",
      },
      {
        // TODO: verify exact answer on live site (collapsed)
        q: "How long does it take to get shop drawings?",
        a: "Timelines depend on the project, but our flexible teams are organized to offer quick turnarounds.",
      },
    ],
  },

  /* ── Insights ──────────────────────────────────────── */
  insights: {
    tag: "Insights & Guides",
    title: "Related Architectural Shop\nDrawings & Details Articles &\nCase Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for Architectural Shop Drawings & Details.",
    articleSlugs: [
      "organizing-finish-schedules",
      "custom-retail-display-casework",
      "detailing-custom-reception-desks",
    ],
  },

  /* ── CTA ───────────────────────────────────────────── */
  cta: {
    title: "Ready to generate fabrication-ready\narchitectural shop drawings?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};