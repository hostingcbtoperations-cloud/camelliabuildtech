import type { ProcessService } from "./types";

const IMG = "/images/services/cad-conversion-services";

export const cadConversionServices: ProcessService = {
  template: "process",

  slug: "cad-conversion-services",

  /* ================= SEO ================= */

  seo: {
    title: "CAD Conversion Services",
    description:
      "Professional CAD conversion services for transforming paper drawings, scanned blueprints, PDFs and legacy documents into accurate, editable DWG and DXF files.",
  },

  /* ================= HERO ================= */

  hero: {
    title: "CAD Conversion Services",
    image: `${IMG}/hero.webp`,
  },

  /* ================= INTRODUCTION ================= */

  intro: {
    title: "Turn Your Paper Drawings into Editable Digital Files",

    highlight: "Transform legacy drawings into digital precision.",

    paragraphs: [
      "Convert traditional blueprints, scanned documents and PDF drawings into precise, editable CAD files with our professional CAD conversion services.",

      "We help architects, engineers and contractors digitize existing drawing archives, improve collaboration and simplify design modifications throughout the project lifecycle.",
    ],

    button: {
      label: "Request a Quote",
      href: "/contact",
    },

    images: [
      `${IMG}/collage-1.webp`,
      `${IMG}/collage-2.webp`,
      `${IMG}/collage-3.webp`,
      `${IMG}/collage-4.webp`,
    ],
  },

  /* ================= BANNER ================= */

  banner: {
    image: `${IMG}/banner.webp`,
  },

  /* ================= PROCESS ================= */

  process: {
    title: "Our CAD Conversion Process",

    text: "Our structured five-step workflow transforms your existing drawings into accurate and editable digital CAD documents.",

    steps: [
      {
        number: "01",

        title: "Project Discovery and Requirement Review",

        text: "We review your original drawings, scanned documents and PDF files to understand the project requirements. Our team evaluates drawing complexity, document quality and required output formats before establishing the conversion scope.",

        image: `${IMG}/step-1.webp`,
      },

      {
        number: "02",

        title: "Planning and Resource Allocation",

        text: "We assign experienced CAD professionals based on your project requirements. For large conversion projects, we organize drawing priorities, delivery schedules and resource allocation to maintain an efficient workflow.",

        image: `${IMG}/step-2.webp`,
      },

      {
        number: "03",

        title: "Drafting and Documentation Development",

        text: "Our CAD technicians recreate the original drawings using professional drafting software. Every line, geometric element, annotation and dimension is digitally reconstructed to produce accurate and editable CAD documentation.",

        image: `${IMG}/step-3.webp`,
      },

      {
        number: "04",

        title: "Coordination and Quality Assurance",

        text: "Our quality assurance team compares converted drawings with the original source documents. We verify dimensions, geometry, annotations and CAD standards to identify and resolve inconsistencies before final delivery.",

        image: `${IMG}/step-4.webp`,
      },

      {
        number: "05",

        title: "Final Delivery and Ongoing Support",

        text: "We provide completed CAD drawings in your requested file formats. Our team also offers revision assistance and post-delivery support according to the agreed project requirements.",

        image: `${IMG}/step-5.webp`,
      },
    ],
  },

  /* ================= WHY CAMELLIA ================= */

  why: {
    title: "Why Camellia Buildtech?",

    text: "Our expertise across architectural, structural, mechanical and electrical drafting enables us to deliver reliable digital conversion solutions that improve documentation workflows.",

    items: [
      {
        icon: "drafting",

        title: "CAD Conversion Specialists",

        text: "Experienced CAD professionals specializing in the digital reconstruction of paper drawings, scanned documents and PDF files.",
      },

      {
        icon: "shield",

        title: "Rigorous Quality Assurance",

        text: "Structured verification processes help maintain drawing accuracy, consistency and professional documentation quality.",
      },

      {
        icon: "scale",

        title: "Scalable Project Capacity",

        text: "Flexible resources to support individual drawing conversions and large-scale archive digitization projects.",
      },

      {
        icon: "layers",

        title: "Standardized CAD Deliverables",

        text: "Drawings prepared according to your preferred CAD layers, line weights, annotation styles and documentation standards.",
      },
    ],
  },

  /* ================= BENEFITS ================= */

  benefits: {
    title: "Benefits of Our CAD Conversion Services",

    text: "Modernize your drawing archives and improve project efficiency with professionally converted digital CAD documentation.",

    items: [
      {
        title: "Boost Project Capacity",

        text: "Expand your drafting capabilities without increasing permanent staffing or investing in additional in-house resources.",
      },

      {
        title: "Ensure Document Precision",

        text: "Preserve important dimensions, geometry and technical details from original drawings through careful digital reconstruction.",
      },

      {
        title: "Accelerate Project Timelines",

        text: "Digitize existing documentation efficiently while allowing your internal teams to focus on design and engineering activities.",
      },

      {
        title: "Control Operational Costs",

        text: "Reduce the operational expenses associated with manual drawing conversion, software infrastructure and additional drafting resources.",
      },

      {
        title: "Maintain Design Consistency",

        text: "Maintain uniform drawing presentation through consistent CAD templates, layer structures and annotation standards.",
      },

      {
        title: "Simplify Revision Management",

        text: "Editable digital drawings make future modifications, design updates and stakeholder collaboration easier to manage.",
      },
    ],
  },

  /* ================= FAQ ================= */

  faq: {
    tag: "FAQ",

    title: "Frequently Asked Questions",

    text: "Find answers to common questions about our CAD conversion services.",

    items: [
      {
        q: "What types of drawings can you convert?",

        a: "We convert paper blueprints, hand-drawn sketches, PDF documents, scanned TIFF and JPEG images, and legacy technical drawings into editable CAD files.",
      },

      {
        q: "What CAD software and file formats do you support?",

        a: "We work with AutoCAD, Revit and MicroStation. Supported output formats include DWG, DXF, DGN and SVG, depending on project requirements.",
      },

      {
        q: "How do you ensure drawing accuracy and quality?",

        a: "Our quality assurance team reviews converted drawings against the original documents and verifies dimensions, geometry, annotations and drafting consistency.",
      },

      {
        q: "Can you work with our existing CAD standards and templates?",

        a: "Yes. We can follow your existing templates, layer naming conventions, color codes, line weights and text styles.",
      },

      {
        q: "What is your typical turnaround time for conversion projects?",

        a: "Delivery schedules depend on the number, condition and complexity of the drawings. We establish an estimated timeline after reviewing your project requirements.",
      },

      {
        q: "Do you handle revisions after delivery?",

        a: "Yes. We offer post-delivery assistance and drawing revisions according to the agreed project scope.",
      },
    ],
  },

  /* ================= RELATED ARTICLES ================= */

  insights: {
    tag: "Insights & Guides",

    title: "Related CAD Conversion Services Articles & Case Studies",

    text: "Discover industry insights, technical resources and professional workflows related to CAD conversion and digital documentation.",

    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },

  /* ================= CTA ================= */

  cta: {
    title: "Ready to Digitize Your\nDrawing Archive?",

    text: "Get in touch with our CAD specialists to discuss your conversion requirements and request a quote.",

    button: {
      label: "Request a Quote",
      href: "/contact",
    },
  },
};