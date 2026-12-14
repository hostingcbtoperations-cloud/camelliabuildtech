import type { DetailService } from "./types";

// Images: live site /images folder. Copy them to public/ and change paths to "/filename".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/as-built-bim-modeling
// Original page sections: Intro → Seamless Conversion → Intelligent As-Built Modeling → Benefits
// → Scan Data Formats → Industries → FAQ → CTA → Insights (no Approach / What Sets / Scope)
export const asBuiltBimModeling: DetailService = {
  template: "detail",
  slug: "as-built-bim-modeling",

  /* ================= SEO ================= */
  seo: {
    title: "As-Built BIM Modeling",
    description:
      "As-built BIM modeling (Scan-to-BIM) that turns point clouds of existing buildings into accurate, intelligent Revit models — LOD 100 to 500 for renovation, retrofit and facility management.",
  },

  /* ================= HERO ================= */
  hero: {
    title: "As-Built BIM Modeling",
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= INTRO ================= */
  intro: {
    title: "Turn Reality into Intelligence: Precision As-Built BIM from Every Scan.",
    paragraphs: [
      "The process of creating as-built 3D models using point clouds of your existing built structure is called as-built BIM modeling or Scan-to-BIM. As-built BIM modeling services are crucial for any renovation, retrofitting, and facility management projects to ensure that the model you generate is accurate and mirrors reality. With the help of advanced software and proven methods, we can help get your project started on a good footing.",
    ],
    highlight:
      "Reduce modeling time by up to 70% and achieve 95%+ dimensional accuracy with our automated workflows.",
    after: [
      "Our team uses state-of-the-art software solutions such as Autodesk Revit, Navisworks, and sophisticated deep learning algorithms for accurate object detection and modeling. Our team provides models of different Levels of Development (LOD). The LOD starts with LOD 100 (concepts) and can go up to LOD 500 (facilities management).",
    ],
    features: [
      { title: "Millimeter Accuracy", text: "High-resolution LiDAR data leads to precise models." },
      { title: "Clash Elimination", text: "Proactively detect and resolve conflicts between systems." },
      { title: "Multi-Discipline", text: "Models for architecture, structure, and MEP systems in one." },
      { title: "LOD 100 to 500", text: "Detail levels are flexible for all project phases or needs." },
    ],
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= SEAMLESS CONVERSION (BeforeAfterSection) ================= */
  conversion: {
    title: "Seamless Conversion: Point Cloud to Intelligent 3D Model",
    paragraphs: [
      "Our conversion process begins with importing and registering raw point cloud data from formats like E57, RCP, and LAS. Advanced algorithms then process the high-density point cloud, classifying individual points into meaningful building elements such as walls, floors, and MEP systems.",
      "Then, the data obtained above is used to create parametric and intelligent BIM objects. The last stage is the deviation analysis, where the new model is compared with the initial scan data in order to make sure that the dimensional accuracy is achieved.",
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
  modeling: {
    title: "Intelligent As-Built Modeling for Complex Assets",
    paragraphs: [
      "Our methodology combines automated feature extraction with expert modeling to create information-rich BIMs, even for complex MEP systems and industrial facilities. We use a federated modeling approach, creating coordinated, discipline-specific models that integrate seamlessly into a single, unified project environment.",
      "The intelligent way assists you in recording the complexities of your site, giving you a solid base on which to do clash detection, spatial planning, and asset management. We save time on your projects through automation and high precision.",
    ],
    image: `${LIVE}/arch-rendering-hero.jpg`,
    button: { label: "Start Your Project", href: "/contact" },
  },

  /* ================= BENEFITS ================= */
  benefits: {
    title: "Benefits of As-Built BIM Modeling Services",
    items: [
      { title: "Reduce Construction Errors", text: "Identify discrepancies between design and reality before groundbreaking." },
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
    text: "We work with a wide range of industry-standard point cloud formats to ensure seamless integration with your existing workflow, regardless of the scanner used.",
    columns: ["Format", "Source", "Compatible Scanners", "Accepted"],
    rows: [
      { format: "E57", source: "Laser Scanners, Drones", tools: "Leica, FARO, Z+F", accepted: true },
      { format: "RCP/RCS", source: "Autodesk ReCap", tools: "Leica, FARO, Trimble", accepted: true },
      { format: "LAS/LAZ", source: "LiDAR, Drones", tools: "Aerial, Mobile, Terrestrial", accepted: true },
      { format: "PTX", source: "Laser Scanners", tools: "Leica", accepted: true },
      { format: "XYZ", source: "Laser Scanners", tools: "Generic Point Cloud Data", accepted: true },
      { format: "PTS", source: "Laser Scanners", tools: "FARO, Leica", accepted: true },
      { format: "FLS", source: "Laser Scanners", tools: "FARO Scene", accepted: true },
    ],
  },

  /* ================= INDUSTRIES (IndustriesGrid) ================= */
  industries: {
    title: "Industries We Serve",
    text: "Our versatile As-Built BIM services are applied across a diverse range of sectors to solve unique challenges.",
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
        q: "What exactly is As-Built BIM Modeling, and how does it work?",
        a: "As-Built BIM Modeling, often called Scan-to-BIM, is the process of creating an accurate 3D Building Information Model from an existing physical building or site. It starts with a 3D laser scan (a \"point cloud\") of the space. Our team uses specialized software to interpret this data, drawing intelligent elements (like walls, doors, and pipes) to create a detailed, data-rich digital twin of the real-world conditions.",
      },
      {
        q: "What level of accuracy can I expect from an As-Built BIM model?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Accuracy depends on scan quality and the agreed LOD, but our workflows typically achieve 95%+ dimensional accuracy, verified through deviation analysis against the original scan.",
      },
      {
        q: "What are the most common file formats you accept for scan data?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We accept all major point cloud formats including E57, RCP/RCS, LAS/LAZ, PTX, XYZ, PTS and FLS.",
      },
      {
        q: "How do you handle very large datasets or complex buildings?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We divide large datasets into manageable zones or disciplines, model them in a federated workflow and run quality checks before delivery.",
      },
    ],
  },

  /* ================= CTA ================= */
  cta: {
    title: "Ready to Transform Reality Capture\ninto Intelligent BIM Models?",
    // TODO: live text screenshot me "...on the right foot by having an." par khatam ho raha tha — exact check karo
    text: "Start your renovation, retrofit, or facilities management project on the right foot by having an accurate as-built model.",
    button: { label: "Start Your Project", href: "/contact" },
  },

  /* ================= INSIGHTS ================= */
  insights: {
    tag: "Insights & Guides",
    title: "Related As-Built BIM Modeling\nArticles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for As-Built BIM Modeling.",
    articleSlugs: [
      "from-raw-scan-data-to-structured-revit-models-a-practical-walkthrough",
      "managing-multi-sensor-data-fusion-combining-drone-mobile-and-terrestrial-scans",
      "tls-vs-mobile-slam-choosing-the-right-capture-tech",
    ],
  },
};