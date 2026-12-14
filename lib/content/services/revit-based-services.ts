import type { DetailService } from "./types";

// Images: live site /images folder. Copy them to public/images and change to "/images".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/revit-based-services
// Original page sections: Intro → Seamless Conversion → Accurate Scan to Modeling → Benefits
// → Scan Data Formats → Industries → FAQ → CTA → Insights (no Approach / What Sets / Scope)
export const revitBasedServices: DetailService = {
  template: "detail",
  slug: "revit-based-services",

  /* ================= SEO ================= */
  seo: {
    title: "Revit-Based Services",
    description:
      "Scan to Revit services that convert 3D laser scans into intelligent, parametric as-built Revit models — native RVT files, LOD 100–500, Navisworks-ready.",
  },

  /* ================= HERO ================= */
  // live subtitle: "Leveraging Scan to Revit Workflows for Intelligent, Parametric As-Built Models."
  hero: {
    title: "Revit-Based Services",
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= INTRO ================= */
  intro: {
    title: "Revit Based Services convert 3d laser scan to intelligent revit models",
    paragraphs: [
      "We bridge the gap between physical reality and digital design, utilizing Autodesk Revit to create a centralized source of truth for your facility.",
    ],
    highlight: "Streamline coordination with native RVT files - reducing modeling time by up to 40%.",
    after: [
      "Our team utilizes Revit and complementary tools like ReCap and Navisworks to deliver models ranging from LOD 100 to 500. We ensure your Scan to Revit deliverables are fully compatible with your existing BIM environment.",
    ],
    features: [
      { title: "Native RVT Output", text: "Direct integration into Autodesk workflows." },
      { title: "Parametric Families", text: "Smart, editable components, not static geometry." },
      { title: "Scan-to-Revit Precision", text: "High-fidelity alignment with laser scan data." },
      { title: "Clash-Free Coordination", text: "Federated models ready for Navisworks." },
    ],
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= SEAMLESS CONVERSION (BeforeAfterSection) ================= */
  conversion: {
    title: "Seamless Conversion: Scan Data to Revit Model",
    paragraphs: [
      "The Scan to Revit process begins with the registration of raw point clouds, which are then imported into Revit as reference planes. Our modelers trace architectural, structural and MEP elements, converting the \"noise\" of the scan into clean, intelligent BIM objects.",
      "Our priority is native Revit families so that walls, pipes, and ducts have metadata for later facility management. This makes it a live model and not just a 3D model.",
    ],
    points: [
      "Point Cloud Registration & Cleaning",
      "Parametric Family Creation in Revit",
      "Model Validation against Scan Data",
    ],
    before: { image: `${LIVE}/cd-sets-blueprint.jpg`, label: "Concept / Legacy Input" },
    after: { image: `${LIVE}/hero-bim-architecture.jpg`, label: "Construction-Ready BIM" },
  },

  /* ================= ACCURATE SCAN TO MODELING (ImageTextSection) ================= */
  modeling: {
    title: "Accurate Scan to Modeling in Revit",
    paragraphs: [
      "We are specialized in the creation of \"As-Built\" Revit models depicting your current facility condition with all deviations and undocumented modifications. It is necessary for renovation projects where old drawings are outdated or unavailable at all.",
      "Our federated Scan-to-BIM approach allows multiple disciplines (Architecture, Structure, MEP) to coexist in a single Revit environment, enabling accurate existing-condition documentation and verification.",
    ],
    image: `${LIVE}/cd-sets-blueprint.jpg`,
    button: { label: "Start Your Revit Project", href: "/contact" },
  },

  /* ================= BENEFITS ================= */
  benefits: {
    title: "Benefits of Revit Based Services",
    items: [
      { title: "Autodesk Ecosystem", text: "Seamless integration with AutoCAD and Navisworks." },
      { title: "Smart Families", text: "Editable components with embedded data." },
      { title: "Better Collaboration", text: "Centralized model for all stakeholders." },
      { title: "Accurate Scheduling", text: "Extract quantities directly from the model." },
      { title: "Lifecycle Management", text: "Ideal for FM and asset tracking." },
      { title: "Design Readiness", text: "Perfect base for retrofit and renovation." },
    ],
  },

  /* ================= SCAN DATA FORMATS (DataFormatsTable) ================= */
  dataFormats: {
    title: "Scan Data Formats We Import into Revit",
    text: "We process all major point cloud formats for seamless integration into your Revit projects.",
    columns: ["Format", "Source", "Compatible Scanners", "Accepted"],
    rows: [
      { format: "E57", source: "Universal", tools: "Leica, Faro, Trimble", accepted: true },
      { format: "RCP/RCS", source: "Autodesk ReCap", tools: "Leica, Faro, Matterport", accepted: true },
      { format: "LAS/LAZ", source: "LiDAR", tools: "Leica, Trimble, DJI", accepted: true },
      { format: "PTX", source: "Leica Cyclone", tools: "Leica", accepted: true },
      { format: "XYZ", source: "Generic ASCII", tools: "Faro, Leica", accepted: true },
      { format: "PTS", source: "Leica Cyclone", tools: "Leica", accepted: true },
      { format: "FLS", source: "Faro Scene", tools: "Faro", accepted: true },
    ],
  },

  /* ================= INDUSTRIES (IndustriesGrid) ================= */
  industries: {
    title: "Industries We Serve",
    text: "We deliver Scan to Revit solutions across diverse sectors.",
    items: [
      { title: "Commercial & Office", image: "/service-1.jpg" },
      { title: "Industrial & Manufacturing", image: `${LIVE}/service-4.jpg` },
      { title: "Heritage & Historic", image: "/service-3.jpg" },
      { title: "Healthcare & Hospitals", image: "/service-3.jpg" },
      { title: "Infrastructure & Transportation", image: "/service-5.jpg" },
      { title: "Education & Institutional", image: `${LIVE}/arch-rendering-hero.jpg` },
    ],
  },

  /* ================= FAQ ================= */
  faq: {
    tag: "FAQ",
    title: "Popular Questions",
    items: [
      {
        q: "What is Scan to Revit?",
        a: "Scan to Revit is the process of converting 3D laser scan data (point clouds) into a native Autodesk Revit model. This allows architects and engineers to work with intelligent, parametric BIM objects rather than static meshes.",
      },
      {
        q: "Can you model custom Revit families from scans?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. When standard family libraries don't fit, we build custom parametric Revit families based on the exact dimensions captured in the point cloud.",
      },
      {
        q: "How do you handle large point clouds in Revit?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We use ReCap to organize and optimize the dataset for smooth navigation, and use section boxes and visibility settings to keep Revit performing well during modeling.",
      },
      {
        q: "Is the Revit model compatible with Navisworks?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. Our Revit files export directly to Navisworks for clash detection and construction simulation.",
      },
    ],
  },

  /* ================= CTA ================= */
  cta: {
    title: "Ready to Convert Your Scans into\nIntelligent Revit Models?",
    text: "Let our experts deliver precise, native RVT files for your next project.",
    button: { label: "Start Your Project", href: "/contact" },
  },

  /* ================= INSIGHTS ================= */
  insights: {
    tag: "Insights & Guides",
    title: "Related Revit-Based Services\nArticles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for Revit-Based Services.",
    articleSlugs: [],
  },
};