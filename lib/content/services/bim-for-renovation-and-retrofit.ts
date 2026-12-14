import type { DetailService } from "./types";

// Images: live site /images folder. Copy them to public/ and change paths to "/filename".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/bim-for-renovation-and-retrofit
// Original page sections: Intro → Seamless Conversion → Intelligent As-Built Modeling → Benefits
// → Scan Data Formats → Industries → FAQ → CTA → Insights (no Approach / What Sets / Scope)
export const bimForRenovationAndRetrofit: DetailService = {
  template: "detail",
  slug: "bim-for-renovation-and-retrofit",

  /* ================= SEO ================= */
  seo: {
    title: "BIM for Renovation & Retrofit",
    description:
      "Scan-to-BIM for renovation and retrofit projects — accurate, data-rich Revit models of existing conditions (LOD 100–500) that eliminate guesswork and clashes before construction.",
  },

  /* ================= HERO ================= */
  hero: {
    title: "BIM for Renovation & Retrofit",
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= INTRO ================= */
  intro: {
    title: "Transform Existing Structures into Intelligent, Data-Driven Models for Smarter Renovations.",
    paragraphs: [
      "Renovation and retrofit projects are uniquely challenging due to unknowns hidden behind walls, above ceilings, and within decades of undocumented modifications. Our BIM for Renovation & Retrofit services use high-definition laser scanning to capture every detail of existing conditions, converting raw point cloud data into accurate, data-rich BIM models. This eliminates guesswork and provides a verified baseline for confident design and construction planning.",
    ],
    highlight:
      "Achieve up to 99.9% dimensional accuracy and reduce project rework by identifying clashes before construction begins.",
    after: [
      "We deliver models in Autodesk Revit at Levels of Development (LOD) ranging from LOD 100 to LOD 500, tailored to your project's specific needs—whether for conceptual space planning, MEP coordination, or facility management. Our process ensures that every beam, duct, and pipe reflects reality, not assumptions.",
    ],
    features: [
      { title: "Millimeter Accuracy", text: "Capture existing conditions at ±1/16 inch (±2mm) precision." },
      { title: "Clash Elimination", text: "Detect and resolve conflicts in the virtual model before construction." },
      { title: "Multi-Discipline", text: "Architectural, structural, and MEP modeling from a single source of truth." },
      { title: "LOD 100 to 500", text: "Flexible Levels of Development for any project phase." },
    ],
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= SEAMLESS CONVERSION (BeforeAfterSection) ================= */
  conversion: {
    title: "Seamless Conversion: Point Cloud to 3D Model",
    paragraphs: [
      "Our conversion process begins with the 3D laser scan that produces a dense point cloud of millions of measurements. This raw data is then imported into Revit, where our modelers trace the geometry and create a parametric, intelligent BIM.",
      "This leads to a smooth transformation of the messy point cloud into a well-defined digital twin. The model acts as a solid base for designing renovation work, clash detection, and construction scheduling, making sure that the new design matches the existing building.",
    ],
    points: [
      "High-Density Point Cloud Processing",
      "Parametric Element Modeling",
      "Deviation Analysis & Verification",
    ],
    before: { image: `${LIVE}/hero-bim-architecture.jpg`, label: "Point Cloud Data" },
    after: { image: `${LIVE}/cd-sets-blueprint.jpg`, label: "As-Built Revit Model" },
  },

  /* ================= INTELLIGENT AS-BUILT MODELING (ImageTextSection) ================= */
  modeling: {
    title: "Intelligent As-Built Modeling for Complex Assets",
    paragraphs: [
      "Our intelligent modeling approach goes beyond simple geometry. We create \"smart\" BIM elements that carry data about their real-world counterparts. By federating architectural, structural, and MEP models, we provide a comprehensive view that highlights spatial relationships and potential conflicts.",
      "This method is particularly beneficial for handling complex structures like hospitals and factories where there are certain restrictions that make detailed planning prior to the construction process essential. Using the federated approach, all involved parties, from the designers to the facility managers, have access to one source of information.",
    ],
    image: `${LIVE}/arch-rendering-hero.jpg`,
    button: { label: "Start Your Project", href: "/contact" },
  },

  /* ================= BENEFITS ================= */
  benefits: {
    title: "Benefits of BIM for Renovation & Retrofit Services",
    items: [
      { title: "Reduce Construction Errors", text: "Find conflicts in the theory, not in reality." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Improve Coordination", text: "Keep architecture, structure and MEP teams aligned in one model." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Faster Project Execution", text: "A verified baseline speeds up renovation design and planning." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Cost Optimization", text: "Reduce site revisits, change orders and avoidable rework." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Scalable Offshore Support", text: "Match delivery capacity to your project scope." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Global Standards Compliance", text: "Models follow applicable BIM and project standards." },
    ],
  },

  /* ================= SCAN DATA FORMATS (DataFormatsTable) ================= */
  // NOTE: screenshot me table PTX ke baad cut ho gayi thi (hero overlap) — baaki rows live site se check karo
  dataFormats: {
    title: "Scan Data Formats We Accept",
    text: "We work with all major point cloud file formats to ensure compatibility with your data source.",
    columns: ["Format", "Source", "Compatible Scanners", "Accepted?"],
    rows: [
      { format: "E57", source: "Industry Standard", tools: "Leica, FARO, Riegl", accepted: true },
      { format: "RCP/RCS", source: "Autodesk ReCap", tools: "Leica, FARO, Trimble", accepted: true },
      { format: "LAS/LAZ", source: "Aerial/Terrestrial LiDAR", tools: "Various", accepted: true },
      { format: "PTX", source: "Leica Scanners", tools: "Leica", accepted: true },
    ],
  },

  /* ================= INDUSTRIES (IndustriesGrid) ================= */
  industries: {
    title: "Industries We Serve",
    text: "From historic landmarks to modern infrastructure, our renovation BIM services adapt to the unique challenges of your sector.",
    items: [
      { title: "Commercial & Office", image: "/service-1.jpg" },
      { title: "Industrial & Manufacturing", image: `${LIVE}/service-4.jpg` },
      { title: "Heritage & Historic Restoration", image: "/service-3.jpg" },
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
        q: "What is BIM for Renovation and Retrofit?",
        a: "This involves the creation of an accurate Building Information Model of the existing structure through the use of 3D laser scanning (Scan-to-BIM). This model acts as the one true source of information for the design, coordination, and construction teams, instead of out-of-date drawings.",
      },
      {
        q: "What level of accuracy can I expect?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Our models capture existing conditions at ±1/16 inch (±2mm) precision, with up to 99.9% dimensional accuracy depending on scan quality.",
      },
      {
        q: "What file formats do you accept for the scan data?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We accept all major point cloud formats including E57, RCP/RCS, LAS/LAZ and PTX.",
      },
      {
        q: "How do you handle large or complex building datasets?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We divide large datasets into manageable zones or disciplines, model them in a federated workflow and run quality checks before delivery.",
      },
    ],
  },

  /* ================= CTA ================= */
  cta: {
    title: "Ready to De-Risk Your\nRenovation & Retrofit Projects?",
    text: "Secure your project's success with an accurate, scan-verified, data-rich BIM foundation.",
    button: { label: "Start Your Project", href: "/contact" },
  },

  /* ================= INSIGHTS ================= */
  // Live cards (Architectural CAD Drafting Services articles):
  // "How to Evaluate an Architectural CAD Drafting Service Provider: 1..."
  // "Architectural CAD Drafting Services Pricing: A 2026 Market..."
  // "What Should Architectural CAD Drafting Services Deliver? A..."
  insights: {
    tag: "Insights & Guides",
    title: "Related BIM for Renovation &\nRetrofit Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for BIM for Renovation & Retrofit.",
    // TODO: upar ke 3 articles ke actual slugs add karo
    articleSlugs: [],
  },
};