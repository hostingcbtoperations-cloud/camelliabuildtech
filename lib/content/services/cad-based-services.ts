import type { DetailService } from "./types";

// Images: live site /images folder. Copy them to public/ and change paths to "/filename".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/cad-based-services
// Original page sections: Intro → Seamless Conversion → Intelligent CAD Drawings → Benefits
// → Scan Data Formats → Industries → FAQ → CTA → Insights (no Approach / What Sets / Scope)
export const cadBasedServices: DetailService = {
  template: "detail",
  slug: "cad-based-services",

  /* ================= SEO ================= */
  seo: {
    title: "CAD-Based Services",
    description:
      "Convert raw 3D scan data into precise, layered 2D CAD drawings — as-built plans, elevations and sections in DWG, DXF and PDF.",
  },

  /* ================= HERO ================= */
  // live subtitle: "Convert Raw 3D Scan Data into Precise, Layered 2D CAD Drawings."
  hero: {
    title: "CAD-Based Services",
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= INTRO ================= */
  intro: {
    title: "Convert Raw 3D Scan Data into Precise, Layered 2D CAD Drawings.",
    paragraphs: [
      "CAD-based services fill the gap between capturing reality and creating design documentation. CAD-based services offer the conversion of high-density laser scan data and point clouds into 2D CAD drawings. This will ensure that the as-built documents created through CAD-based services are an exact representation of the site.",
    ],
    highlight: "Up to 50% faster as-built drafting with 99.9% dimensional accuracy.",
    after: [
      "Using industry-leading software such as AutoCAD, MicroStation, and Revit, our drafting team produces detailed plans, elevations, and sections. We support a wide range of project requirements, delivering drawings that align with your specific LOD and layering standards for seamless integration into your existing workflows.",
    ],
    features: [
      { title: "Millimeter Precision", text: "Obtain exact measurements directly from recorded information." },
      { title: "Layered Standards", text: "Drawings grouped in accordance with your CAD layer standards." },
      { title: "Multi-Format Output", text: "Deliverable formats include DWG, DXF, and PDF." },
      { title: "2D & 3D Integration", text: "Seamless transition from CAD plans to BIM models." },
    ],
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= SEAMLESS CONVERSION (BeforeAfterSection) ================= */
  // live tag above title: "FROM SCAN TO CAD" (component has no tag field)
  conversion: {
    title: "Seamless Conversion: Point Cloud to 2D CAD",
    paragraphs: [
      "Transforming a point cloud into a clean, usable CAD drawing requires more than just software—it requires skilled interpretation. We process the raw scan data to remove noise and extract the specific geometry needed for your architectural or structural plans.",
      "Our workflow ensures that every line drawn is backed by the scanned reality. We focus on creating clean, editable CAD files that are easy to modify and annotate for your project team.",
    ],
    points: [
      "Point Cloud Segmentation: Isolating relevant architectural and structural elements.",
      "Vector Line Extraction: Converting point data into precise 2D lines and arcs.",
      "Layer Mapping & Annotation: Organizing drawings with dimensions and text.",
    ],
    before: { image: `${LIVE}/hero-bim-architecture.jpg`, label: "Point Cloud" },
    after: { image: `${LIVE}/cd-sets-blueprint.jpg`, label: "2D CAD Drawing" },
  },

  /* ================= INTELLIGENT CAD DRAWINGS (ImageTextSection) ================= */
  modeling: {
    title: "Intelligent CAD Drawings for Complex Scans",
    paragraphs: [
      "As-built documentation is crucial to any renovation or asset management process. The services we offer in this regard will ensure that you get a true digital model of your building as per its present status, which can never be provided through any of the original drawings.",
      "In case you require floor plans for space planning or section drawings for MEP coordination, we will provide you with the documentation that reflects the present \"as is\" status of your property, thereby eliminating the risk of any problem at the site.",
    ],
    image: `${LIVE}/cd-sets-blueprint.jpg`,
    button: { label: "Start Your Project", href: "/contact" },
  },

  /* ================= BENEFITS ================= */
  benefits: {
    title: "Benefits of CAD-Based Services",
    items: [
      { title: "Accurate Site Records", text: "Capture true existing conditions for reliable planning." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Improved Renovation Planning", text: "Plan renovations with confidence using drawings based on real site conditions." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Faster Drafting Turnaround", text: "Skilled drafting from point clouds cuts as-built delivery time." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Cost Optimization", text: "Reduce site revisits and rework with accurate documentation." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Scalable Drafting Support", text: "Handle large, multi-floor or multi-site projects with ease." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Standards Compliance", text: "Drawings follow your CAD layer, naming and annotation standards." },
    ],
  },

  /* ================= SCAN DATA FORMATS (DataFormatsTable) ================= */
  dataFormats: {
    title: "Scan Data Formats We Accept",
    text: "We accept all major point cloud and scan formats to ensure a smooth data handover for your CAD drafting project.",
    columns: ["Format", "Source", "Compatible Scanners", "Accepted"],
    rows: [
      { format: "E57", source: "Universal Exchange", tools: "Leica, Faro, Trimble", accepted: true },
      { format: "RCP/RCS", source: "Autodesk ReCap", tools: "Leica, Faro, Z+F", accepted: true },
      { format: "LAS/LAZ", source: "LiDAR Data", tools: "Aerial & Terrestrial LiDAR", accepted: true },
      { format: "PTX", source: "Leica Cyclone", tools: "Leica Scanners", accepted: true },
      { format: "XYZ", source: "Generic ASCII", tools: "Various", accepted: true },
      { format: "PTS", source: "Leica Cyclone", tools: "Leica Scanners", accepted: true },
      { format: "FLS", source: "Faro Scene", tools: "Faro Focus", accepted: true },
    ],
  },

  /* ================= INDUSTRIES (IndustriesGrid) ================= */
  industries: {
    title: "Industries We Serve",
    text: "Our CAD-based services support a wide range of sectors requiring precise as-built documentation.",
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
        a: "Scan to CAD involves the production of two-dimensional drawings such as plans, sections, and elevations from the scan data. Scan to BIM involves the creation of an intelligent three-dimensional model that has metadata attached.",
      },
      {
        q: "What level of accuracy can I expect in the CAD drawings?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Our drawings are produced directly from the point cloud and typically achieve millimeter-level precision, with up to 99.9% dimensional accuracy depending on scan quality.",
      },
      {
        q: "Which file formats do you deliver for CAD projects?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We deliver DWG, DXF, and PDF drawings, with layers organized according to your CAD standards.",
      },
      {
        q: "How do you handle large point cloud datasets?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We segment large datasets by floor, zone or discipline, and work with optimized formats such as RCP/RCS so that even very large scans are processed efficiently.",
      },
    ],
  },

  /* ================= CTA ================= */
  cta: {
    title: "Ready to Convert Your Scans into\nPrecise CAD Drawings?",
    text: "Get accurate, layered, and construction-ready CAD documentation from your point cloud data today.",
    button: { label: "Start Your Project", href: "/contact" },
  },

  /* ================= INSIGHTS ================= */
  insights: {
    tag: "Insights & Guides",
    title: "Related CAD-Based Services\nArticles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for CAD-Based Services.",
    // TODO: slugs apne articles ke actual slugs se match karo
    articleSlugs: [
      "from-raw-scan-data-to-structured-revit-models-a-practical-walkthrough",
      "managing-multi-sensor-data-fusion-combining-drone-mobile-and-terrestrial-scans",
      "tls-vs-mobile-slam-choosing-the-right-capture-tech",
    ],
  },
};