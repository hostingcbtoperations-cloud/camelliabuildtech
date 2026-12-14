import type { CategoryService } from "./types";
import { dummy, svcHref } from "./helpers";

// NOTE: images dummy hain (picsum) — asli image URLs yahan daalo
export const bimServices: CategoryService = {
  template: "category",
  slug: "bim-services",
  seo: {
    title: "BIM Services",
    description: "Precision Building Information Modeling (BIM) services — architectural, structural and MEP BIM with clash detection and LOD 100–500 models.",
  },
  hero: { title: "Precision Building Information Modeling (BIM) Services", image: dummy("bim-hero", 1920, 750) },

  intro: {
    tag: "The Future of Building",
    title: "Build Smarter With Data-Driven 3D Models",
    text: "We implement cutting-edge BIM processes to mitigate risks and ensure maximum efficiency in order to get the project done on schedule and under budget with impeccable accuracy.",
    button: { label: "Let's Talk", href: "#faq" },
    image: dummy("bim-intro-dashboard", 1460, 1160),
    note: "Through model federation and clash detection, we help you avoid unnecessary site reworks and gain full control over the lifecycle of your asset.",
    stats: [
      { value: "32%", label: "reduction in RFI delays" },
      { value: "329+", label: "projects delivered" },
    ],
  },

  capabilities: {
    tag: "Our Capabilities",
    title: "Tailored BIM Expertise for Every Discipline",
    items: [
      {
        icon: "building",
        title: "Architectural BIM Services",
        text: "Create intricate and intelligent 3D architectural models to ensure effective design coordination, improved spatial planning and flawless construction documentation.",
        href: svcHref("architectural-bim-services"),
        image: dummy("bim-cap-architectural", 720, 660),
      },
      {
        icon: "cubes",
        title: "Structural BIM Services",
        text: "Generate highly accurate structural models, including detailed rebar detailing, steel connections and foundation systems.",
        href: svcHref("structural-bim-services"),
        image: dummy("bim-cap-structural", 720, 660),
      },
      {
        icon: "chip",
        title: "MEP BIM Services",
        text: "Create coordinated MEP systems that fit perfectly inside the building envelope, minimize potential conflicts and optimize space efficiency for installers.",
        href: svcHref("mep-bim-services"),
        image: dummy("bim-cap-mep", 720, 660),
      },
    ],
  },

  projects: {
    title: "Our Recent BIM Modeling Projects",
    items: [
      { tag: "Healthcare", title: "Pine Valley Condominiums", image: dummy("bim-proj-1", 760, 680), href: "#faq" },
      { tag: "Commercial", title: "Ocean Breeze Resort Villas", image: dummy("bim-proj-2", 760, 680), href: "#faq" },
      { tag: "Residential", title: "Cedar Heights Housing", image: dummy("bim-proj-3", 760, 680), href: "#faq" },
      { tag: "Infrastructure", title: "Green Valley Township", image: dummy("bim-proj-4", 760, 680), href: "#faq" },
      { tag: "Data Center", title: "Pine Crest Apartments", image: dummy("bim-proj-5", 760, 680), href: "#faq" },
      { tag: "Heritage", title: "Metro Healthcare Library", image: dummy("bim-proj-6", 760, 680), href: "#faq" },
    ],
  },

  lod: {
    tag: "BIM Expertise",
    title: "Level of Development (LOD)",
    text: "We develop models to precise LOD specifications from early conceptual drafts to coordinated, fabrication-ready, and field-verified record packages.",
    items: [
      {
        title: "Conceptual Design",
        level: "LOD 100",
        text: "Develop massing models with basic volume, location, and orientation to establish the overall project footprint and initial design intent.",
        image: dummy("lod-100", 320, 320),
      },
      {
        title: "Schematic Design",
        level: "LOD 200",
        text: "Create generalized systems with approximate geometry, quantities, size, and shape to support early-stage design coordination and feasibility studies.",
        image: dummy("lod-200", 320, 320),
      },
      {
        title: "Detailed Design",
        level: "LOD 300",
        text: "Deliver high-detail models with coordinated interfaces between building systems, including connections, supports, and clearances for construction use.",
        image: dummy("lod-300", 320, 320),
      },
      {
        title: "Fabrication & Assembly",
        level: "LOD 400",
        text: "Produce shop-ready models with precise fabrication details, assembly instructions, and installation-level information for manufacturing and on-site construction.",
        image: dummy("lod-400", 320, 320),
      },
      {
        title: "As-Built & Operations",
        level: "LOD 500",
        text: "Deliver accurate as-built models with actual field-verified data, complete with asset information and maintenance records for facility management.",
        image: dummy("lod-500", 320, 320),
      },
    ],
  },

  faq: {
    tag: "Clarity & Insight",
    title: "Your BIM Questions Answered",
    text: "Find answers regarding our BIM processes and submit your model requirements directly to our senior BIM leads.",
    items: [
      {
        q: "What exactly is a BIM execution plan?",
        a: "This is our road map outlining the goals, model breakdown, data exchange protocols and LOD (Level of Development) for all stakeholders.",
      },
      // TODO: neeche ke answers live site se exact text se replace karo
      {
        q: "Can you integrate BIM with my software tools?",
        a: "Yes. We are platform-agnostic and work in Revit, Navisworks, ArchiCAD and AutoCAD, so our models fit straight into your existing workflow.",
      },
      {
        q: "Do I need a BIM manager to run this on my site?",
        a: "Not necessarily. We offer remote BIM management and training, or we can provide a BIM manager to guide your on-site team.",
      },
      {
        q: "Is BIM only needed for skyscrapers?",
        a: "No. BIM adds value to projects of every size by improving coordination and reducing waste, from single buildings to large campuses.",
      },
      {
        q: "How long does it take to generate a LOD 300 model?",
        a: "Typically 2 to 4 weeks, depending on the size and complexity of the building.",
      },
    ],
  },

  insights: {
    tag: "BIM Resources & Insights",
    title: "Knowledge & Engineering Insights",
    text: "Explore practical workflows, coordination strategies, and technology case studies from our BIM modeling teams.",
    articleSlugs: ["understanding-mep-drafting-standards", "from-raw-scan-data-to-structured-revit-models", "organizing-finish-schedules"],
  },

  cta: {
    title: "Thinking of pushing boundaries\non\nyour next construction project?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};
