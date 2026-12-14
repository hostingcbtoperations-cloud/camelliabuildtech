import type { DetailService } from "./types";

// Images: live site /images folder. Copy them to public/ and change paths to "/filename".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/point-cloud-to-bim-modeling
// Original page sections: Intro → Seamless Conversion → Intelligent As-Built Modeling → Benefits
// → Scan Data Formats → Industries → FAQ → CTA → Insights (no Approach / What Sets / Scope)
export const pointCloudToBimModeling: DetailService = {
  template: "detail",
  slug: "point-cloud-to-bim-modeling",

  /* ================= SEO ================= */
  seo: {
    title: "Point Cloud to BIM Modeling",
    description:
      "Convert 3D laser scan data into intelligent, parametric BIM models — LOD 100 to 500, multi-discipline, clash-free and ready for renovation, retrofit and facility management.",
  },

  /* ================= HERO ================= */
  hero: {
    title: "Point Cloud to BIM Modeling",
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= INTRO ================= */
  intro: {
    title: "Transform 3D Laser Scans into High-Precision, Data-Rich BIM Models.",
    paragraphs: [
      "Point Cloud to BIM Modeling is the process of converting 3D laser scan data-captured as millions of measurable points-into intelligent, parametric Building Information Models. This service provides a reliable digital foundation for renovation, retrofitting, and facility management projects by translating real-world conditions into actionable design data.",
    ],
    highlight: "Up to 50% faster as-built modeling with 99.9% dimensional accuracy.",
    after: [
      "Using industry-leading software such as Autodesk Revit, ReCap Pro, and Navisworks, our team delivers models across LOD 100 to 500. Whether you require a conceptual massing model or a construction-ready, clash-free representation, we tailor the level of detail to your project's specific needs.",
    ],
    features: [
      { title: "Millimeter Accuracy", text: "Laser-precise models true to the scanned site." },
      { title: "Clash Elimination", text: "Detect and resolve conflicts before construction." },
      { title: "Multi-Discipline", text: "Integrated architecture, structure, and MEP systems." },
      { title: "LOD 100 to 500", text: "Scalable detail from concept to fabrication." },
    ],
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= SEAMLESS CONVERSION (BeforeAfterSection) ================= */
  conversion: {
    title: "Seamless Conversion: Point Cloud to 3D Model",
    paragraphs: [
      "Our conversion process begins with the registration and cleaning of raw scan data to create a unified, high-density point cloud. Advanced algorithms and manual modeling techniques are then applied to interpret this geometric data, transforming millions of points into precise, parametric Revit families and systems. This method ensures that every beam, pipe, and wall is not just visually represented but is an intelligent object embedded with vital data.",
    ],
    points: [
      "High-Density Point Cloud Processing",
      "Parametric Element Modeling",
      "Deviation Analysis & Verification",
    ],
    before: { image: `${LIVE}/hero-bim-architecture.jpg`, label: "Point Cloud (Scan Data)" },
    after: { image: `${LIVE}/cd-sets-blueprint.jpg`, label: "3D BIM Model (Revit)" },
  },

  /* ================= INTELLIGENT AS-BUILT MODELING (ImageTextSection) ================= */
  // Original par is section me button nahi hai
  modeling: {
    title: "Intelligent As-Built Modeling for Complex Assets",
    paragraphs: [
      "Beyond visualization itself, we seek an intelligent federated BIM modeling method. By analyzing the point cloud, we determine the spatial connections and thus create a model in which each component behaves properly in relation to the rest of the elements. This technique is very suitable for complex objects, such as industrial plants or historical buildings, where conventional measuring would be problematic.",
      "By combining data from different fields in one unified model, we increase cooperation and have one source of information for everyone. It will not only decrease the number of mistakes but also allow better decision-making.",
    ],
    image: `${LIVE}/cd-sets-blueprint.jpg`,
  },

  /* ================= BENEFITS ================= */
  benefits: {
    title: "Benefits of Point Cloud to BIM Modeling Services",
    items: [
      { title: "Reduce Construction Errors", text: "Eliminate guesswork with an accurate digital twin." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Improve Coordination", text: "Keep architecture, structure and MEP teams aligned in one model." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Faster Project Execution", text: "Reliable as-built data speeds up design and planning." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Cost Optimization", text: "Reduce site revisits and avoidable rework." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Scalable Offshore Support", text: "Match delivery capacity to your project scope." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Global Standards Compliance", text: "Models follow applicable BIM and project standards." },
    ],
  },

  /* ================= SCAN DATA FORMATS (DataFormatsTable) ================= */
  dataFormats: {
    title: "Scan Data Formats We Accept",
    text: "We support the most common point cloud file formats to ensure compatibility with your scanning equipment.",
    columns: ["Format", "Source / Description", "Compatible Scanners / Software", "Accepted"],
    rows: [
      { format: "E57", source: "Open, vendor-neutral file format (ASTM E2807 standard).", tools: "Leica, Faro, Riegl, Trimble X7, Z+F.", accepted: true },
      { format: "RCP/RCS", source: "Native Autodesk ReCap project and scan files.", tools: "Autodesk ReCap Pro, Revit, Navisworks.", accepted: true },
      { format: "LAS/LAZ", source: "Public LAS (open) and LAZ (compressed) format for LiDAR data.", tools: "Airborne, mobile, and terrestrial LiDAR systems.", accepted: true },
      { format: "PTX", source: "ASCII-based format exported by Leica Cyclone.", tools: "Leica Cyclone and other Leica software.", accepted: true },
      { format: "XYZ", source: "Generic ASCII text format listing X, Y, Z coordinates.", tools: "Common export option for many scanners.", accepted: true },
      { format: "PTS", source: "ASCII format often used with Leica software.", tools: "Leica Geosystems software.", accepted: true },
      { format: "FLS", source: "Native format for Faro Laser Scanners.", tools: "Faro Scene, Faro Arms, and Focus scanners.", accepted: true },
    ],
  },

  /* ================= INDUSTRIES (IndustriesGrid) ================= */
  industries: {
    title: "Industries We Serve",
    text: "From modern commercial spaces to historically significant landmarks, our services provide the data-driven insights needed for success across various sectors.",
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
        q: "What is the Point Cloud to BIM process?",
        a: "Point Cloud to BIM is the process of converting 3D laser scan data into an accurate, intelligent 3D model using BIM software like Autodesk Revit. The raw scan data serves as a digital \"trace\" for architects and engineers to model real-world conditions with precision.",
      },
      {
        q: "What level of accuracy can I expect?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Accuracy depends on scan quality and the agreed LOD, but our models typically achieve millimeter-level precision with up to 99.9% dimensional accuracy.",
      },
      {
        q: "What file formats do you accept?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We accept all major point cloud formats including E57, RCP/RCS, LAS/LAZ, PTX, XYZ, PTS and FLS.",
      },
      {
        q: "How do you handle large, complex projects?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We divide large datasets into manageable zones or disciplines, model them in a federated workflow and run quality checks before delivery.",
      },
    ],
  },

  /* ================= CTA ================= */
  cta: {
    title: "Ready to Transform Your 3D Laser\nScans into Intelligent BIM Models?",
    text: "Get accurate, data-rich models that eliminate guesswork and drive project success.",
    button: { label: "Start Your Project", href: "/contact" },
  },

  /* ================= INSIGHTS ================= */
  // Live cards: "Keep Your CAD System Fast: A Guide to Handling Huge Point...",
  // "From Raw Scan Data to Structured Revit Models: A Practical...",
  // "Preprocessing Point Clouds: Cleaning Noise and Redundant..."
  insights: {
    tag: "Insights & Guides",
    title: "Related Point Cloud to BIM\nModeling Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for Point Cloud to BIM Modeling.",
    // TODO: baaki 2 articles ke actual slugs add karo
    articleSlugs: ["from-raw-scan-data-to-structured-revit-models-a-practical-walkthrough"],
  },
};