import type { ProcessService } from "./types";
import { dummy } from "./helpers";

// NOTE: images dummy hain (picsum) — asli image URLs yahan daalo.
// Text screenshot se liya hai. "TODO" wali lines screenshot me nahi thi — live text se replace/confirm karo:
// https://www.camelliabuildtech.com/services/mep-cad-drafting-services
export const mepCadDraftingServices: ProcessService = {
  template: "process",
  slug: "mep-cad-drafting-services",
  seo: {
    title: "MEP CAD Drafting Services",
    description: "MEP CAD drafting for coordinated, code-compliant HVAC, electrical, plumbing and fire protection drawings.", // TODO: meta description confirm karo
  },
  hero: { title: "MEP CAD Drafting Services", image: dummy("mep-cad-drafting-hero", 1920, 750) },

  intro: {
    title: "Precision MEP Drafting for Flawless Building Systems",
    highlight: "",
    paragraphs: [
      "Convert your MEP designs to construction-ready CAD drawings with millimeter accuracy. With our MEP CAD drafting services, you can benefit from highly coordinated and code-compliant drawings to facilitate easy installation and save time and money. With qualified professionals in engineering and certification, we can serve all types of projects globally, ranging from residential to commercial and industrial.",
    ],
    button: { label: "Request a Quote", href: "/contact" },
    images: [
      dummy("mep-cad-drafting-collage-1", 600, 420),
      dummy("mep-cad-drafting-collage-2", 600, 420),
      dummy("mep-cad-drafting-collage-3", 600, 420),
      dummy("mep-cad-drafting-collage-4", 600, 420),
    ],
  },

  banner: { image: dummy("mep-cad-drafting-banner", 1520, 720) },

  process: {
    title: "Our MEP CAD Drafting Process",
    text: "",
    steps: [
      {
        number: "01",
        title: "Project Discovery and Requirement Review",
        text: "Our process starts with an intensive review of your architectural and structural drawings and the specifications of the project so that we know the full extent of your project requirements. We analyze the intent of your design and the possible coordination issues.",
        image: dummy("mep-cad-drafting-step-1", 900, 600),
      },
      {
        number: "02",
        title: "Planning and Resource Allocation",
        text: "We offer a project manager and drafting team according to the complexity of your project. Resources will be allocated according to the requirements of the system—whether it is mechanical, electrical, or plumbing.",
        image: dummy("mep-cad-drafting-step-2", 900, 600),
      },
      {
        number: "03",
        title: "Drafting and Documentation Development",
        text: "The drafter will produce highly detailed 2D drawings for HVAC, electrical, plumbing, and fire protection system designs using AutoCAD and Revit MEP. Each drawing will contain exact measurements and specifications as per your requirements.",
        image: dummy("mep-cad-drafting-step-3", 900, 600),
      },
      {
        number: "04",
        title: "Coordination and Quality Assurance",
        text: "We conduct robust clash detection with the help of Navisworks and BIM coordination, which helps us detect and solve any clashes between the MEP and structural components even before construction commences. The Quality Assurance procedure also involves multilayer verification for layers, annotations, and coding.",
        image: dummy("mep-cad-drafting-step-4", 900, 600),
      },
      {
        number: "05",
        title: "Final Delivery and Ongoing Support",
        text: "We will provide construction-ready drawing sets in your choice of DWG/DXF/DGN formats. We can continue to be on hand for any revisions or changes that need to be made after the delivery of our drawings.",
        image: dummy("mep-cad-drafting-step-5", 900, 600),
      },
    ],
  },

  why: {
    title: "Why Choose Us for MEP CAD Drafting?",
    // NOTE: Live page par 'Engineering Expertise Meets CAD Precision' alag sub-heading hai
    text: "Engineering Expertise Meets CAD Precision\nAt our company, you will be able to get both a qualified MEP engineer and a skilled CAD drafter with the proper knowledge of the building system. We provide you with our services based on ISO-certified quality processes, with experience in all types of projects.",
    items: [
      {
        icon: "drafting", // live icon: "chip" — component support kare to badlo
        title: "MEP Drafting Specialists",
        text: "We have drafters who have knowledge of mechanical, electrical, and plumbing systems, and not just those who operate the CAD software.",
      },
      {
        icon: "shield",
        title: "Rigorous Quality Assurance",
        text: "We apply strict QA/QC protocols, including multi-level verification and clash detection, to deliver 99% accuracy in drawings and designs.",
      },
      {
        icon: "scale",
        title: "Scalable Project Capacity",
        text: "We are able to increase the amount of resources required to undertake any project, no matter how big or small, without sacrificing quality or time schedules.",
      },
      {
        icon: "layers",
        title: "Standardized CAD Deliverables",
        text: "We deliver in industry-standard formats—DWG, DXF, DGN—and can adapt to your existing CAD standards, templates, and layering conventions.",
      },
    ],
  },

  benefits: {
    title: "Benefits of Our MEP CAD Drafting Services",
    text: "Work with us to achieve a competitive advantage using our efficient MEP drafting services.",
    items: [
      { title: "Boost Project Capacity", text: "Expand your drafting output without growing your internal team. We become an additional component of your team that handles peak workloads and difficult projects efficiently." },
      // TODO: neeche ke 5 descriptions live page ke facts par apne shabdon me draft hain (screenshot me band the)
      { title: "Control Operational Costs", text: "Flexible pricing lets you add drafting capacity without in-house overhead." },
      { title: "Maintain Design Consistency", text: "Your layer names, annotations and drawing conventions are applied consistently." },
      { title: "Ensure Document Precision", text: "QA checks and clash detection help reduce costly changes on site." },
      { title: "Simplify Revision Management", text: "Version control tracks changes so everyone works from the latest approved drawings." },
      { title: "Accelerate Project Timelines", text: "A dedicated team typically delivers MEP drawings in 7–10 business days." },
    ],
  },

  faq: {
    tag: "FAQ",
    title: "Frequently Asked Questions",
    text: "Find answers to common questions about our MEP CAD drafting services.",
    items: [
      {
        q: "What types of MEP CAD drawings do you provide?",
        a: "We deliver comprehensive MEP drawings including HVAC layouts, ductwork and piping plans, electrical power distribution, lighting layouts, plumbing schematics, fire protection system drawings, and coordinated MEP shop drawings—all construction-ready and code-compliant.",
      },
      // TODO: neeche ke 5 answers live page ke facts par apne shabdon me draft hain (accordion band tha)
      {
        q: "What CAD software and file formats do you support?",
        a: "We work in AutoCAD, Revit MEP, Navisworks and other tools, and deliver DWG, DXF, DGN or the format your project needs.",
      },
      {
        q: "How do you ensure drawing accuracy and quality?",
        a: "Multi-level quality checks and BIM-based clash detection find coordination problems before construction.",
      },
      {
        q: "Can you work with our existing CAD standards and templates?",
        a: "Yes. We follow your layer naming, templates and title block requirements.",
      },
      {
        q: "What is your typical turnaround time for MEP drafting projects?",
        a: "Standard MEP drawings usually take 7–10 working days. Large, coordination-heavy projects take longer.",
      },
      {
        q: "Do you handle revisions after delivery?",
        a: "Yes. We revise drawings based on your feedback, consultant comments and site conditions, with version control.",
      },
    ],
  },

  insights: {
    tag: "Insights & Guides",
    title: "Related MEP CAD Drafting Services Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for MEP CAD Drafting Services.",
    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },

  cta: {
    title: "Ready to streamline your\nMEP drafting workflow?",
    text: "",
    button: { label: "Contact Us Today", href: "/contact" },
  },
};
