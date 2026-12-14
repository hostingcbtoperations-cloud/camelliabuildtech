import type { DetailService } from "./types";

// Images: live site /images folder. Copy them to public/ and change paths to "/filename".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/scan-to-cad-drafting
// Original page sections: Intro → Seamless Conversion → As-Built Drafting → Benefits
// → Scan Data Formats → Industries → FAQ → CTA → Insights (no Approach / What Sets / Scope)
export const scanToCadDrafting: DetailService = {
  template: "detail",
  slug: "scan-to-cad-drafting",

  /* ================= SEO ================= */
  seo: {
    title: "Scan to CAD Drafting",
    description:
      "Convert 3D laser scans (point clouds) into accurate, editable 2D drawings and 3D CAD models — LOD 200 to LOD 400, delivered in DWG, DXF and PDF.",
  },

  /* ================= HERO ================= */
  hero: {
    title: "Scan to CAD Drafting",
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= INTRO ================= */
  intro: {
    title: "Convert 3D Laser Scans into Precision 2D Drawings and 3D CAD Models.",
    paragraphs: [
      "Scan to CAD drafting is the process of converting raw 3D laser scan data (point clouds) into accurate, editable 2D drawings and 3D CAD models. This service bridges the gap between the physical world and digital design, providing a reliable foundation for renovation, as-built documentation, and reverse engineering projects.",
    ],
    highlight:
      "\"Achieve up to 99% dimensional accuracy and reduce project rework with reliable as-built CAD deliverables.\"",
    after: [
      "Our design professionals work with industry-standard CAD software like AutoCAD, Revit, and SolidWorks to create precise and layered drawings that are ready for production. We produce models from LOD 200 (conceptual) all the way up to LOD 400 (production-level).",
    ],
    features: [
      { title: "High Accuracy", text: "Drawings based on scanned data provide a true representation of reality." },
      { title: "Editable CAD Files", text: "Receive clean, layered DWG, DXF, and PDF files for seamless integration." },
      { title: "Multi-Discipline", text: "Capability for Architectural, Structural, and MEP drawings from a single scan." },
      { title: "LOD 200 to 400", text: "Tailored level of development to match your specific project needs." },
    ],
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= SEAMLESS CONVERSION (BeforeAfterSection) ================= */
  conversion: {
    title: "Seamless Conversion: Point Cloud to CAD Drafting",
    paragraphs: [
      "Our Scan to CAD process begins with a comprehensive review of your raw scan data (E57, RCP, LAS, etc.) to ensure it is suitable for drafting. We then process the point cloud, isolating the relevant areas and elements needed for your specific deliverables.",
      "By using software such as Autodesk ReCap and AutoCAD, the drafter creates detailed 2D plans, sections, and elevations through the process of tracing point clouds with precision. All drawings are created based on validated measurements with no guesswork involved with the old blueprints.",
    ],
    points: [
      "High-Density Point Cloud Processing: Cleaning and optimizing scan data for a clear, usable workspace.",
      "Parametric Element Modeling: Creating intelligent 3D models with design intent.",
      "Deviation Analysis & Verification: Cross-referencing the CAD model against the point cloud to ensure dimensional accuracy.",
    ],
    before: { image: `${LIVE}/hero-bim-architecture.jpg`, label: "Point Cloud (Scan Data)" },
    after: { image: `${LIVE}/cd-sets-blueprint.jpg`, label: "2D AutoCAD Vector Plan" },
  },

  /* ================= AS-BUILT DRAFTING (ImageTextSection) ================= */
  modeling: {
    title: "As-Built Drafting of Intelligent Drawings of Complex Assets",
    paragraphs: [
      "We are experts at creating intelligent, structured drawings of your complex assets from complex scanned data. We make sure that all details of wall profiles, structures, as well as sophisticated MEP systems, are accounted for in our process.",
      "When there is a need for an integrated approach to the project, we provide our modeling services based on federation, which allows bringing together information from different fields in one unified system.",
    ],
    image: `${LIVE}/arch-rendering-hero.jpg`,
    button: { label: "Start Your Project", href: "/contact" },
  },

  /* ================= BENEFITS ================= */
  benefits: {
    title: "Benefits of Scan to CAD Drafting Services",
    items: [
      { title: "Reduce Construction Errors", text: "Reduce expensive changes by using precise as-built documentation." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Improve Coordination", text: "Reliable layouts keep design and renovation teams aligned." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Faster Project Execution", text: "Structured drafting workflows keep delivery on schedule." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Cost Optimization", text: "Accurate documentation reduces site revisits and rework." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Scalable Offshore Support", text: "Flexible drawing production for changing project workloads." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Global Standards Compliance", text: "Drawings follow your project conventions, units and CAD standards." },
    ],
  },

  /* ================= SCAN DATA FORMATS (DataFormatsTable) ================= */
  dataFormats: {
    title: "Scan Data Formats We Accept",
    text: "We accept a wide variety of point cloud and scan file formats. If you don't see your format listed, please contact us to discuss compatibility.",
    columns: ["Format", "Source", "Compatible Scanners", "Accepted"],
    rows: [
      { format: "E57", source: "Industry Standard", tools: "Leica, Faro, Riegl, etc.", accepted: true },
      { format: "RCP/RCS", source: "Autodesk ReCap", tools: "All Major Brands", accepted: true },
      { format: "LAS/LAZ", source: "LiDAR", tools: "Drone & Terrestrial", accepted: true },
      { format: "PTX", source: "Leica", tools: "Leica Scanners", accepted: true },
      { format: "XYZ", source: "ASCII Data", tools: "All Major Brands", accepted: true },
      { format: "PTS", source: "Leica", tools: "Leica Scanners", accepted: true },
      { format: "FLS", source: "Faro", tools: "Faro Scanners", accepted: true },
    ],
  },

  /* ================= INDUSTRIES (IndustriesGrid) ================= */
  industries: {
    title: "Industries We Serve",
    text: "Our Scan to CAD services offer important information across a wide variety of industries, providing the exact information required for success.",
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
        q: "What is the difference between Scan to CAD and Scan to BIM?",
        a: "Scan to BIM deals with making intelligent object-based models (such as Revit). However, Scan to CAD mainly concerns itself with making 2D (floor plans and sections) and 3D (solid models) drawings which can be edited later on (AutoCAD and SolidWorks). In case the project does not require BIM's parametric possibilities, Scan to CAD becomes the optimal choice.",
      },
      {
        q: "What is the typical accuracy of a Scan to CAD drawing?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Accuracy depends on scan quality and registration, but our drawings typically achieve up to 99% dimensional accuracy against the point cloud.",
      },
      {
        q: "What file formats do you deliver?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We deliver clean, layered DWG, DXF and PDF files, and 3D CAD models in your preferred native format.",
      },
      {
        q: "How do you handle large or complex datasets like a multi-story building?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We split large datasets by floor or zone, draft each area against the point cloud and coordinate everything into one consistent drawing set.",
      },
    ],
  },

  /* ================= CTA ================= */
  cta: {
    title: "Ready to Transform Your 3D Laser\nScans into Precise CAD Drawings?",
    text: "Get clean, accurate, and usable 2D drawings and 3D models that will accelerate your next project.",
    button: { label: "Start Your Project", href: "/contact" },
  },

  /* ================= INSIGHTS ================= */
  insights: {
    tag: "Insights & Guides",
    title: "Related Scan to CAD Drafting\nArticles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for Scan to CAD Drafting.",
    articleSlugs: [
      "from-raw-scan-data-to-structured-revit-models-a-practical-walkthrough",
      "managing-multi-sensor-data-fusion-combining-drone-mobile-and-terrestrial-scans",
      "tls-vs-mobile-slam-choosing-the-right-capture-tech",
    ],
  },
};