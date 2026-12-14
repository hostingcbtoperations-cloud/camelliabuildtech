import type { DetailService } from "./types";

// Images: live site /images folder. Copy them to public/ and change paths to "/filename".
const LIVE = "https://www.camelliabuildtech.com/images";

// Content matched to the live page: camelliabuildtech.com/services/heritage-and-historic-building-bim
// Original page sections: Intro → Direct Conversions → Intelligent As-Built Modeling → Benefits
// → Scan Data Formats → Heritage Sectors → FAQ → CTA → Insights (no Approach / What Sets / Scope)
export const heritageAndHistoricBuildingBim: DetailService = {
  template: "detail",
  slug: "heritage-and-historic-building-bim",

  /* ================= SEO ================= */
  seo: {
    title: "Heritage & Historic Building BIM",
    description:
      "HBIM services that turn laser scans of historic buildings into intelligent, data-rich models — millimeter precision, contactless capture and LOD 200–500 in Revit, IFC and DWG.",
  },

  /* ================= HERO ================= */
  hero: {
    title: "Heritage & Historic Building BIM",
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= INTRO ================= */
  intro: {
    title: "Transform Historic Structures into Intelligent, Data-Rich HBIM Models.",
    paragraphs: [
      "Historic buildings carry the weight of centuries in every stone, vault, and ornament—but their original plans rarely reflect reality with sufficient precision for restoration. Heritage Building Information Modeling (HBIM) applies BIM methodology to conservation architecture, capturing every irregularity and unique element through non-invasive 3D laser scanning. From ashlar walls to cross vaults, our HBIM models deliver the technical documentation that architects, heritage organizations, and conservation technicians need to work safely and confidently.",
    ],
    highlight: "Up to 70% faster documentation with survey-grade millimeter accuracy.",
    after: [
      "We use highly precise terrestrial laser scanning equipment such as Leica RTC360 and BLK360 to create models of free-form shapes, traditional construction materials, and decorative detailing using our state-of-the-art Scan-to-BIM solutions. Our deliverables come in LOD 200 to LOD 500 levels of detail in Revit, IFC, and DWG formats.",
    ],
    features: [
      { title: "Millimeter Precision", text: "Precise survey capture of complex shapes." },
      { title: "Contactless Scanning", text: "No physical contact with heritage sites." },
      { title: "Heritage Terminology", text: "Standards of conservation modeling." },
      { title: "LOD 100 to 500", text: "Flexibility in detail from start to finish." },
    ],
    image: `${LIVE}/hero-bim-architecture.jpg`,
  },

  /* ================= DIRECT CONVERSIONS (BeforeAfterSection) ================= */
  conversion: {
    title: "Direct Conversions: From Point Clouds to HBIM Models",
    paragraphs: [
      "The process starts off with an intensive laser scan to acquire all geometrical details of your historical structure, from inside and outside. Our survey-grade scanning equipment scans everything in detail without touching it in any way whatsoever.",
      "We then process the point cloud data through semi-automated reconstruction workflows, extracting modeling information from component characteristics and constructing parametric families for complex elements. The final HBIM model reflects what truly exists—not standardized approximations.",
    ],
    points: [
      "Point Cloud Processing at High Density - Clean, Registered, and Aligned for Accurate Modeling",
      "Parametric Element Modeling - Freeform Geometry for Vaults, Ornamentation and Special Features",
      "Analysis & Validation of Deviations - Checked for Quality Against Scan Data with 99.9% Accuracy",
    ],
    before: { image: `${LIVE}/hero-bim-architecture.jpg`, label: "Point Cloud (Scan Data)" },
    after: { image: `${LIVE}/cd-sets-blueprint.jpg`, label: "HBIM Model (Revit)" },
  },

  /* ================= INTELLIGENT AS-BUILT MODELING (ImageTextSection) ================= */
  modeling: {
    title: "Intelligent As-Built Modeling of Complex Cultural Heritage Sites",
    paragraphs: [
      "In contrast to the regular BIM approach, which operates with standardized building elements, HBIM provides the ability to describe each element as it is: the wall with its defects, the vault with its free geometry, the unique ornaments. This approach allows condition assessment, material data, and conservation terms to be incorporated into the model itself.",
      "Our solution, the HBIM Model Federation that combines the architectural, structural, and conservation models on one platform, is introduced by us to enable efficient collaboration among architects, archaeologists, contractors, and others involved in protecting cultural heritage sites. Your project will be carried out smoothly, from approval to intervention.",
    ],
    image: `${LIVE}/arch-rendering-hero.jpg`,
    button: { label: "Start Your Preservation Project", href: "/contact" },
  },

  /* ================= BENEFITS ================= */
  benefits: {
    title: "Benefits of Heritage BIM Modeling Services",
    items: [
      { title: "Preserve Cultural Heritage", text: "Digitally archive historic buildings for future generations." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Minimize Restoration Mistakes", text: "Plan interventions against an exact record of existing conditions." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Faster Project Implementation", text: "Accurate HBIM data speeds up approvals, design and restoration." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Cost Optimization", text: "Reduce site revisits and avoidable rework." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Authority-Ready Documentation", text: "Deliverables suited to heritage authority submissions." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Long-Term Digital Archive", text: "A lasting digital record for future maintenance and research." },
    ],
  },

  /* ================= SCAN DATA FORMATS (DataFormatsTable) ================= */
  dataFormats: {
    title: "Scan Data Formats We Accept",
    text: "We work with all major point cloud formats from leading scanners. Send us your data—we'll handle the rest.",
    columns: ["Format", "Source", "Compatible Scanners", "Accepted"],
    rows: [
      { format: "E57", source: "Universal vendor-neutral format", tools: "Leica, Faro, Trimble, Z+F", accepted: true },
      { format: "RCP/RCS", source: "Autodesk ReCap native format", tools: "Leica, Faro, Trimble, BLK", accepted: true },
      { format: "LAS/LAZ", source: "LiDAR data exchange standard", tools: "Aerial, mobile, and terrestrial LiDAR", accepted: true },
      { format: "PTX", source: "Leica proprietary format", tools: "Leica ScanStation, RTC360", accepted: true },
      { format: "XYZ", source: "Generic ASCII point cloud", tools: "All scanners (exportable)", accepted: true },
      { format: "PTS", source: "Generic point cloud format", tools: "Leica, Faro, Trimble", accepted: true },
      { format: "FLS", source: "Faro native format", tools: "Faro Focus, Faro scanners", accepted: true },
    ],
  },

  /* ================= HERITAGE SECTORS (IndustriesGrid) ================= */
  industries: {
    title: "Heritage Sectors We Serve",
    text: "We deliver HBIM solutions across the full spectrum of heritage and conservation projects—from medieval cathedrals to 20th-century landmarks.",
    items: [
      { title: "Religious & Monastic Heritage", image: "/service-1.jpg" },
      { title: "Industrial & Manufacturing Heritage", image: `${LIVE}/service-4.jpg` },
      { title: "Historic Residential & Estates", image: "/service-3.jpg" },
      { title: "Public & Civic Heritage", image: "/service-3.jpg" },
      { title: "Archaeological Sites & Monuments", image: "/service-5.jpg" },
      { title: "Cultural & Museum Institutions", image: `${LIVE}/arch-rendering-hero.jpg` },
    ],
  },

  /* ================= FAQ ================= */
  faq: {
    tag: "FAQ",
    title: "Popular Questions",
    items: [
      {
        q: "What is HBIM and how is it different from standard BIM?",
        a: "HBIM stands for Historic Building Information Modeling—the application of BIM methodology to historic buildings with adaptations for irregular geometries, traditional materials, and conservation-specific terminology. Unlike conventional BIM (which uses standardized construction elements), HBIM models each component as it actually exists: walls with imperfections, vaults with free-form geometry, and unique ornamental features. It includes condition parameters and technical data essential for restoration projects.",
      },
      {
        q: "What accuracy can I expect from heritage laser scanning?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Survey-grade terrestrial scanners capture millimeter-level detail, and our models are validated against the scan data with up to 99.9% accuracy.",
      },
      {
        q: "Is laser scanning safe for historic structures?",
        // TODO: verify exact wording on live site (collapsed)
        a: "Yes. Laser scanning is completely contactless and non-invasive, so fragile surfaces, ornaments and materials are never touched.",
      },
      {
        q: "How do you handle complex or large-scale heritage datasets?",
        // TODO: verify exact wording on live site (collapsed)
        a: "We divide large datasets into manageable zones, model them in a federated workflow and run deviation checks before delivery.",
      },
    ],
  },

  /* ================= CTA ================= */
  cta: {
    title: "Ready to Preserve Your Historic\nBuilding with Intelligent HBIM?",
    text: "From documentation to restoration - start your heritage project with survey-grade accuracy and conservation expertise.",
    button: { label: "Start Your Project", href: "/contact" },
  },

  /* ================= INSIGHTS ================= */
  // Live cards (Architectural CAD Drafting Services articles):
  // "How to Evaluate an Architectural CAD Drafting Service Provider: 1..."
  // "Architectural CAD Drafting Services Pricing: A 2026 Market..."
  // "What Should Architectural CAD Drafting Services Deliver? A..."
  insights: {
    tag: "Insights & Guides",
    title: "Related Heritage & Historic\nBuilding BIM Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for Heritage & Historic Building BIM.",
    // TODO: upar ke 3 articles ke actual slugs add karo
    articleSlugs: [],
  },
};