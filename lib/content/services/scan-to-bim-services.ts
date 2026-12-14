import type { CategoryService } from "./types";
import { dummy, svcHref } from "./helpers";
import { bimServices } from "./bim-services";

// NOTE: images dummy hain (picsum) — asli image URLs yahan daalo
export const scanToBimServices: CategoryService = {
  template: "category",
  slug: "scan-to-bim-services",
  seo: {
    title: "Scan to BIM Services",
    description: "Scan to BIM services that turn laser scan point cloud data into accurate Revit and AutoCAD models at LOD 300–350.",
  },
  hero: { title: "Scan to BIM Services", image:"/1791210547089_px5pg5.webp" },

  intro: {
    tag: "Digital Twins",
    title: "3D Model Building From\nPoint Cloud Data",
    text: "We bring the link between your physical site and digital design to life, providing BIM models that remove any guesswork and uncertainties from the process.",
    button: { label: "Request Estimate", href: "#faq" },
    image: "/1791210572499_dfm3dm.webp",
    note: "We ensure that all your pipes, beams, and clearances are accounted for before you begin with our LOD 300-350 standard.",
    stats: [
      { value: "307+", label: "Projects Delivered" },
      { value: "42%", label: "Clash-Free Rate" },
    ],
  },

  capabilities: {
    tag: "Service Offerings",
    title: "Conversion of Reality Into BIM Information.",
    items: [
      {
        icon: "scan",
        title: "Revit Based Services",
        text: "Transform point cloud data into intelligent Revit families with parametric walls, MEP systems, and structural components for fabrication-ready documentation.",
        href: svcHref("revit-based-services"),
        image:"/1791210592639_v0gtj6.webp",
      },
      {
        icon: "compass",
        title: "CAD based Services",
        text: "Extract accurate floor plans, sections, and site contours from point clouds in AutoCAD with detailed layers and annotations for engineering projects.",
        href: svcHref("cad-based-services"),
        image: "/1791210599967_v2mxmm.webp",
      },
    ],
  },

  projects: {
    title: "Featured 3D Laser Scanning Projects",
    items: [
      { tag: "Heritage", title: "Evergreen Senior Living", image:"/scan-proj-11.webp", href: "#faq" },
      { tag: "MEP", title: "Gateway Logistics Facility", image:"/scan-proj-22.webp", href: "#faq" },
      { tag: "Structural", title: "Innovation Research Center", image:"/scan-proj-2.webp", href: "#faq" },
      { tag: "Residential", title: "Midtown Office Plaza", image:"/scan-proj-3.webp", href: "#faq" },
      { tag: "Infrastructure", title: "Northgate Retail Center", image:"/scan-proj-4.webp", href: "#faq" },
      { tag: "Industrial", title: "Pine Valley Condominiums", image:"/scan-proj-5.webp", href: "#faq" },
    ],
  },

  formService: "Scan-to-BIM & As-Built Modeling",

  // LOD cards BIM Services page jaise hi hain — sirf heading alag
  lod: { ...bimServices.lod!, title: "Level of Detail (LOD) We Deliver for Every Project Phase", },

  faq: {
    tag: "Scan to BIM FAQ",
    title: "Frequently Asked Questions",
    text: "Find answers regarding point cloud scans, Revit modeling, and submit your project requirements.",
    items: [
      {
        q: 'What is a "Point Cloud" anyway?',
        a: "It is a digital dot matrix representing your building. It is a raw data created by the laser scanner, consisting of millions of points of measurement that form a precise 3D model of your building surface.",
      },
      // TODO: neeche ke answers live site se exact text se replace karo
      {
        q: "What would Scan to BIM cost me?",
        a: "Pricing depends on the area and the complexity of the MEP systems. Send us your square footage and we'll give you a fixed price with no hidden data-cleanup fees.",
      },
      {
        q: "Will your models work with my software?",
        a: "Yes. We deliver native Revit (RVT) and AutoCAD (DWG) files, plus IFC files for broader compatibility.",
      },
      {
        q: "How accurate are your scans?",
        a: 'Our scans are accurate to roughly 1/8" to 1/4", which supports off-site prefabrication with guaranteed accuracy.',
      },
      {
        q: "How long will the project take?",
        a: "It depends on the project scope. A LOD 300 model typically takes 2 to 4 weeks, depending on the size of the building.",
      },
      {
        q: "What if the building has no existing drawings?",
        a: "No problem. We build a source-of-truth model from scratch, even for buildings designed before digital drafting.",
      },
    ],
  },

  insights: {
    tag: "Scan to BIM Insights",
    title: "LiDAR & As-Built Engineering Guides",
    text: "Explore reality capture techniques, point-cloud-to-Revit workflows, and renovation digital twin case studies.",
    articleSlugs: ["keep-your-cad-system-fast", "from-raw-scan-data-to-structured-revit-models", "preprocessing-point-clouds"],
  },

  cta: {
    title: "Thinking of pushing boundaries\non\nyour next construction project?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};
