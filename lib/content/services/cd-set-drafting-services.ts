import type { ProcessService } from "./types";
import { dummy } from "./helpers";

// NOTE: images abhi dummy hain — downloads ka screenshot bhejo to "/filename" paths laga denge.
// Content matched to the live page: camelliabuildtech.com/services/cd-set-drafting-services
// Original page sections: Intro (collage) → Banner → 5-step Process → Why Camellia → Benefits
// → FAQ → CTA → Insights
export const cdSetDraftingServices: ProcessService = {
  template: "process",
  slug: "cd-set-drafting-services",
  seo: {
    title: "CD Set Drafting Services",
    description:
      "CD set drafting services — complete, coordinated, build-ready construction document sets (plans, elevations, sections, details, schedules) in PDF and DWG.",
  },
  hero: { title: "CD Set Drafting Services", image: dummy("cd-set-drafting-hero", 1920, 750) },

  intro: {
    title: "From Design to Build-Ready Documentation",
    highlight: "",
    paragraphs: [
      "Get your architectural vision on paper in a precise and efficient manner. Let our CD Set Drafting Services help you bridge the divide between your designs and field implementation.",
    ],
    button: { label: "Request a Quote", href: "/contact" },
    images: [
      dummy("cd-set-drafting-collage-1", 600, 420),
      dummy("cd-set-drafting-collage-2", 600, 420),
      dummy("cd-set-drafting-collage-3", 600, 420),
      dummy("cd-set-drafting-collage-4", 600, 420),
    ],
  },

  banner: { image: dummy("cd-set-drafting-banner", 1520, 720) },

  process: {
    title: "Our CD Set Development Process",
    text: "",
    steps: [
      {
        number: "01",
        title: "Project Discovery and Standards Review",
        text: "We start off with an understanding of the scope of your project, reviewing the design development drawings that already exist, and capturing your CAD standards, layering practices, and template specifications.",
        image: dummy("cd-set-drafting-step-1", 900, 600),
      },
      {
        number: "02",
        title: "Planning and Resource Allocation",
        text: "We provide you with an overall plan of production, assign proper drafters well-versed in your field of work, and create milestone markers for completing the task on time.",
        image: dummy("cd-set-drafting-step-2", 900, 600),
      },
      {
        number: "03",
        title: "Drawing Production and Documentation",
        text: "In AutoCAD and Revit, we create full CD sets that include plans, elevations, sections, details, schedules, and general notes. We use your desired layering, detailing, and sheet layout standards for drafting.",
        image: dummy("cd-set-drafting-step-3", 900, 600),
      },
      {
        number: "04",
        title: "Coordination and Quality Assurance",
        text: "All drawings are meticulously reviewed to ensure their accuracy of dimensions, code compliance, inter-disciplinary coordination, and constructability. It is always ensured that our architectural, structural, and MEP drawings are coordinated before release.",
        image: dummy("cd-set-drafting-step-4", 900, 600),
      },
      {
        number: "05",
        title: "Final Delivery and Revision Support",
        text: "We provide you with drawings in PDF format and DWG files based on your sheet index. Once delivered, we help with redlining the documents for your updated documentation needs during the permitting process and the construction stage.",
        image: dummy("cd-set-drafting-step-5", 900, 600),
      },
    ],
  },

  why: {
    title: "Why Camellia Buildtech?",
    text: "",
    items: [
      {
        icon: "drafting",
        title: "Architectural Drafting Specialists",
        text: "Our team brings deep expertise in residential, commercial, and industrial CD production.",
      },
      {
        icon: "shield",
        title: "Rigorous Quality Assurance",
        text: "Multi-point verification ensures dimensional accuracy and code compliance.",
      },
      {
        icon: "scale",
        title: "Scalable Project Capacity",
        text: "We flex our team size to match your project demands and tight timelines.",
      },
      {
        icon: "layers",
        title: "Standardized CAD Deliverables",
        text: "Consistent layering, annotation, and formatting aligned to your standards.",
      },
    ],
  },

  // Live layout: left col → Boost / Ensure / Accelerate, right col → Control / Maintain / Simplify
  benefits: {
    // NOTE: Live page par 'Architectural' hi likha hai (shayad copy-paste galti)
    title: "Benefits of Our Architectural CAD Drafting Services",
    text: "",
    items: [
      { title: "Boost Project Capacity", text: "Scale your drafting output without expanding your in-house team." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Ensure Document Precision", text: "Accurately dimensioned drawings help reduce field errors." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Accelerate Project Timelines", text: "Quick CD set turnaround helps you reach permitting and construction sooner." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Control Operational Costs", text: "Project-based engagement keeps drafting spend efficient." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Maintain Design Consistency", text: "Standardized sheets give every stakeholder the same clear picture." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Simplify Revision Management", text: "Redlines are tracked and updated so documents stay current." },
    ],
  },

  faq: {
    tag: "FAQ",
    title: "Frequently Asked Questions",
    text: "",
    items: [
      {
        q: "What types of architectural CAD drawings do you provide?",
        a: "We provide complete CD packages containing all information such as floor plans, elevations, sections, building details, door/window/finish schedule, site plans, roof plans, and general notes.",
      },
      // TODO: neeche ke 5 answers live site se verify karo (collapsed)
      {
        q: "What CAD software and file formats do you support?",
        a: "We mainly use AutoCAD and Revit and deliver DWG, PDF and RVT files. Ask us about other formats.",
      },
      {
        q: "How do you ensure drawing accuracy and quality?",
        a: "We check dimensions, code compliance, interdisciplinary coordination and your CAD standards.",
      },
      {
        q: "Can you work with our existing CAD standards and templates?",
        a: "Yes. We apply your layers, annotation styles, block library and sheet management system.",
      },
      {
        q: "What is your typical turnaround time for drafting projects?",
        a: "Timelines depend on scope and complexity. We share milestone-based schedules and can expedite when needed.",
      },
      {
        q: "Do you handle revisions after delivery?",
        a: "Yes. We support redlines and revisions through permitting and construction.",
      },
    ],
  },

  insights: {
    tag: "Insights & Guides",
    title: "Related CD Set Drafting Services\nArticles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for CD Set Drafting Services.",
    articleSlugs: [
      // Live cards: "Permit Set vs Construction Documents: What's the...",
      // "Outsourcing Construction Documentation: Benefits, Risks,...",
      // "How to Evaluate an Architectural CAD Drafting Service Provider: 1..."
      // TODO: pehle do slugs andaze se hain — apne blog ke actual slugs se match karo
      "permit-set-vs-construction-documents",
      "outsourcing-construction-documentation",
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
    ],
  },

  cta: {
    title: "Ready to turn your design\ninto a build-ready CD set?",
    text: "",
    button: { label: "Request A Quote", href: "/contact" },
  },
};