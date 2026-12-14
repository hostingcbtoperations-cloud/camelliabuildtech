import type { DetailService } from "./types";

// Images: live site /images folder. Copy them to public/ and change paths to "/filename".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/as-built-cad-drawing-services
// Original page sections: Intro → Seamless Conversion → Intelligent As-Built Modeling → Benefits
// → Data Formats → Industries → FAQ → CTA → Insights (no Approach / What Sets / Scope)
export const asBuiltCadDrawingServices: DetailService = {
  template: "detail",
  slug: "as-built-cad-drawing-services",

  /* ================= SEO ================= */
  seo: {
    title: "As-Built CAD Drawing Services",
    description:
      "Field-verified as-built CAD drawings from laser scans, point clouds and redline markups — layered 2D plans, elevations and sections in DWG, DXF, PDF and RVT.",
  },

  /* ================= HERO ================= */
  hero: {
    title: "As-Built CAD Drawing Services",
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= INTRO ================= */
  intro: {
    title: "CAD That Actually Fits Your Building.",
    paragraphs: [
      "The As-Built CAD Drawing is the authoritative documentation of the final constructed form of the building, including all deviations and modifications made during the construction phase. We help you convert site surveying, laser scanning, and point cloud data into annotated CAD drawings, the definitive documentation of your building's structure.",
    ],
    highlight:
      "Achieve 95% faster redline-to-CAD conversion with AS-BUILT accuracy guaranteed to within ¼ inch.",
    after: [
      "We utilize industry-standard software including AutoCAD, Revit, and MicroStation to produce 2D floor plans, elevations, sections, and 3D wireframes. Our deliverables range from simple space-planning drawings to complex, fully-layered models suitable for renovation, FM, and MEP coordination.",
    ],
    features: [
      { title: "Field-Verified Accuracy", text: "Precise dimensions from on-site verification." },
      { title: "Layered Intelligence", text: "Organized layers for architecture, structure & MEP." },
      { title: "Multi-Format Delivery", text: "Native DWG, DXF, PDF, and RVT files." },
      { title: "Scalable Output", text: "From LOD 100 concepts to LOD 350 construction docs." },
    ],
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= SEAMLESS CONVERSION (BeforeAfterSection) ================= */
  conversion: {
    title: "Seamless Conversion: From Field Data to Intelligent CAD",
    paragraphs: [
      "Our proven workflow begins with the ingestion of raw field data - whether from total stations, laser scanners, or physical redline markups. We meticulously reconstruct the site's geometry into a digital twin, reconciling every dimension to ensure structural and spatial integrity.",
      "The final output is a clean, well-organized CAD drawing that mirrors reality, not just the original design intent.",
    ],
    points: [
      "Rapid Point Cloud-to-Vector Tracing",
      "Automated Redline & Sketch Digitization",
      "Quality Assurance via Dimensional Clash Detection",
    ],
    before: { image: `${LIVE}/hero-bim-architecture.jpg`, label: "Field Data (Redlines / Scans)" },
    after: { image: `${LIVE}/cd-sets-blueprint.jpg`, label: "Intelligent CAD Drawing" },
  },

  /* ================= INTELLIGENT AS-BUILT MODELING (ImageTextSection) ================= */
  modeling: {
    title: "Intelligent As-Built Modeling for Complex Facilities",
    paragraphs: [
      "We go beyond simple linework by creating \"smart\" CAD drawings that embed object data, such as material types, fire ratings, and system connections.",
      "Through our method, architectural, structural, and MEP drawings can fit together perfectly in one coordinate system, avoiding unnecessary conflicts in the field during the remodeling process.",
    ],
    image: `${LIVE}/arch-rendering-hero.jpg`,
    button: { label: "Start Your Project", href: "/contact" },
  },

  /* ================= BENEFITS ================= */
  benefits: {
    title: "Benefits of As-Built CAD Drawing Services",
    items: [
      { title: "Eliminate RFIs", text: "Prevent field change orders by creating accurate base drawings." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Streamline Renovations", text: "Reliable existing-condition layouts speed up renovation design." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Faster Turnaround", text: "Structured drafting and QA workflows keep delivery on schedule." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Asset Management", text: "Accurate drawings help facility teams manage and maintain assets." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Scalable Capacity", text: "Flexible drafting capacity for single buildings or multi-site portfolios." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Global Standards", text: "Drawings follow your layer, unit and documentation standards." },
    ],
  },

  /* ================= DATA FORMATS (DataFormatsTable) ================= */
  dataFormats: {
    title: "Data Formats We Accept",
    text: "We accept virtually any source of building intelligence. If you have the data, we can convert it into a usable CAD file.",
    columns: ["Format", "Source / Description", "Compatible Scanners / Tools", "Accepted"],
    rows: [
      { format: "E57", source: "Point Clouds", tools: "Leica, Faro, Z+F", accepted: true },
      { format: "RCP/RCS", source: "Point Clouds", tools: "Autodesk ReCap", accepted: true },
      { format: "LAS/LAZ", source: "LiDAR Data", tools: "Aerial & Terrestrial", accepted: true },
      { format: "PTX", source: "Point Clouds", tools: "Leica Scanners", accepted: true },
      { format: "DWG/DXF", source: "CAD Files", tools: "Legacy Drawings", accepted: true },
      { format: "PDF/JPG", source: "Scanned Plans", tools: "Blueprints & Sketches", accepted: true },
      { format: "Redline Markups", source: "Physical Notes", tools: "Field Surveys", accepted: true },
    ],
  },

  /* ================= INDUSTRIES (IndustriesGrid) ================= */
  industries: {
    title: "Industries We Serve",
    text: "From historic landmarks to high-tech manufacturing, our CAD solutions are built for every built environment.",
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
        q: "What is an As-Built CAD Drawing?",
        a: "An As-Built CAD drawing is a revised set of engineering or architectural drawings that reflect the exact dimensions, geometry, and location of all elements of a building as they were constructed. Unlike \"design\" drawings, as-builts represent the reality of the site, including any contractor changes, material substitutions, or field-fabricated adjustments.",
      },
      {
        q: "What level of accuracy can I expect?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Our as-built drawings are field-verified and accurate to within ¼ inch, depending on the quality of the source data.",
      },
      {
        q: "What file formats do you deliver?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We deliver native DWG, DXF, PDF and RVT files, organized with layers for architecture, structure and MEP.",
      },
      {
        q: "How do you handle large, complex building datasets?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We split large datasets by floor or zone, draft each area in one shared coordinate system and run dimensional QA checks before delivery.",
      },
    ],
  },

  /* ================= CTA ================= */
  cta: {
    title: "Ready to Turn Your Redlines &\nScans into Precision CAD Drawings?",
    text: "Get reliable, field-verified 2D AutoCAD documentation for renovations, leasing, and facility management.",
    button: { label: "Start Your Project", href: "/contact" },
  },

  /* ================= INSIGHTS ================= */
  insights: {
    tag: "Insights & Guides",
    title: "Related As-Built CAD Drawing\nServices Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for As-Built CAD Drawing Services.",
    articleSlugs: [
      "from-raw-scan-data-to-structured-revit-models-a-practical-walkthrough",
      "managing-multi-sensor-data-fusion-combining-drone-mobile-and-terrestrial-scans",
      "tls-vs-mobile-slam-choosing-the-right-capture-tech",
    ],
  },
};