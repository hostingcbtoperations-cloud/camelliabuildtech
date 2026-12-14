import type { CategoryService } from "./types";
import { dummy, svcHref } from "./helpers";

// NOTE: images dummy hain (picsum) — asli image URLs yahan daalo
export const cadServices: CategoryService = {
  template: "category",
  slug: "cad-services",
  seo: {
    title: "CAD Services",
    description: "Comprehensive CAD drafting and documentation services — permit CD sets, 2D floor plans, elevations and legacy-to-CAD conversion.",
  },
  hero: { title: "Comprehensive CAD Drafting & Documentation Services", image: "/1791211301757_wfiokn.webp" },

  intro: {
    tag: "Our Expertise",
    title: "Precise CAD Drafting to Help\nRealize Your Dream Projects",
    text: "Our CAD services offer the precision you require from an architectural and engineering perspective to get your projects done right the first time. We transform your ideas into highly accurate 3D digital models which help ensure that everything goes well from design to execution.",
    button: { label: "Get Started", href: "#faq" },
    image:"/1791211311325_34ep1n.webp",
    note: "With more than ten years of experience in the industry, our specialists can work for you in your place, providing seamless communication and top-notch expertise to get you models with minimal risk and maximum efficiency.",
    stats: [
      { value: "46%", label: "Accurate Deliverables" },
      { value: "5+", label: "Years Experience" },
    ],
  },

  capabilities: {
    tag: "Service Offerings",
    title: "Flawless CAD Workflows for Every Phase",
    items: [
      {
        icon: "compass",
        title: "CAD Drafting Services",
        text: "Create highly accurate floor plans, elevations, and sectional drawings. Our drawings will become an indispensable, flawless basis for all members of your team involved in the implementation of your project.",
        href: svcHref("cad-drafting-services"),
        image: "/1791211331968_ph7hwj.webp",
      },
      {
        icon: "layers",
        title: "CAD conversion Services",
        text: "Translate legacy documents into intelligent digital CAD files. Preserve your archives and get ready access to editable documents that perfectly fit into modern workflows.",
        href: svcHref("cad-conversion-services"),
        image:"/1791211341026_hdkdo7.webp",
      },
    ],
  },

  deliverables: {
    tag: "Sample Deliverables",
    title: "Portfolio Showcase & Sample Drawings",
    text: "Explore 100% full-detail samples of our permit CD drawing sets, layer-accurate 2D floor plans, and 3D architectural CAD layouts.",
    items: [
      {
        tag: "Construction Documentation",
        title: "Permit CD Drawing Sets",
        text: "Multi-sheet permit-ready construction documentation with detailed schedules and elevations.",
        image: "/cd-sets-blueprint.webp",
        href: "#faq",
        linkLabel: "Inspect CAD Deliverable",
      },
      {
        tag: "Architectural Drafting",
        title: "2D Floor Plan CAD Layout",
        text: "Layer-standardized architectural floor plans with full dimensional accuracy and title blocks.",
        image: "/floor-plan-2d-blueprint.webp",
        href: "#faq",
        linkLabel: "Inspect CAD Deliverable",
      },
      {
        tag: "Spatial Coordination",
        title: "3D Floor Plan Visualization",
        text: "Isometric 3D floor plan layout rendering for clear client space planning and leasing presentations.",
        image:"/floor-plan-3d-rendered.webp",
        href: "#faq",
        linkLabel: "Inspect CAD Deliverable",
      },
    ],
  },

  projects: {
    title: "Recent & Featured Projects",
    items: [
      { tag: "Transportation", title: "Harbor Point Tower", image: "/1791211389972_q5xz27.webp", href: "#faq" },
      { tag: "Energy", title: "Texas Hill Residence", image: "/1791212026256_ex54y6.webp", href: "#faq" },
      { tag: "Hospitality", title: "Lone Star Corporate Center", image: "/1791212033964_0wlnra.webp", href: "#faq" },
      { tag: "Civic", title: "Riverside Medical Center", image: "/1791212040534_7f35hp.webp", href: "#faq" },
      { tag: "Infrastructure", title: "Cedar Grove Academy", image: "/1791212046970_abveu.webp", href: "#faq" },
      { tag: "Residential", title: "Westfield Retail Center", image: "/1791212053155_lx5z6.webp", href: "#faq" },
    ],
  },

  formService: "CAD Drafting Services",

  faq: {
    tag: "Clarity & Insight",
    title: "Frequently Asked Questions",
    text: "Find answers regarding our CAD drafting workflows, layer standards, and submit your drafting.",
    items: [
      {
        q: "What software do you work with and what file formats do you provide?",
        a: "We are independent of platforms and work with leading CAD software like AutoCAD, Revit, SolidWorks and Civil 3D. We can provide you with final drawings in any industry-standard format (DWG, DXF, RVT, STEP, IFC).",
      },
      // TODO: neeche ke answers live site se exact text se replace karo
      {
        q: "How do you ensure the accuracy of your drawings?",
        a: "We follow a multi-stage quality assurance process in which a senior specialist checks every drawing against the original source files.",
      },
      {
        q: "Can you work on complex and large-scale projects?",
        a: "Yes. We have handled multi-million-dollar projects, from skyscrapers to industrial complexes, and we scale our resources to meet your schedule.",
      },
      {
        q: "What is the average turnaround time for a project?",
        a: "It depends on the size and complexity of the project. We aim to be competitive on schedules and offer a free, non-binding quote.",
      },
      {
        q: "Do you provide any revisions to your models?",
        a: "Yes. Revision rounds are included in our standard workflow to handle design changes and feedback during submittal cycles.",
      },
    ],
  },

  insights: {
    tag: "CAD Drafting Insights",
    title: "Drafting Standards & Conversion Guides",
    text: "Learn how standardized CAD layers, manual PDF-to-DWG drafting, and submittal set workflows accelerate approvals.",
    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },

  cta: {
    title: "Thinking of pushing boundaries\non\nyour next construction project?",
    button: { label: "Request A Quote", href: "/contact" },
  },
};
