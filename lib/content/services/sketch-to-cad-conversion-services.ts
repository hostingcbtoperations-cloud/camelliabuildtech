import type { ProcessService } from "./types";
import { dummy } from "./helpers";

// NOTE: images abhi dummy hain — downloads ka screenshot bhejo to "/filename" paths laga denge.
// Content matched to the live page: camelliabuildtech.com/services/sketch-to-cad-conversion-services
// Original page sections: Intro (collage) → Banner → 5-step Process → Why Camellia → Benefits
// → FAQ → "Get Your Construction Documents Ready" text → CTA → Insights
export const sketchToCadConversionServices: ProcessService = {
  template: "process",
  slug: "sketch-to-cad-conversion-services",
  seo: {
    title: "Sketch to CAD Conversion Services",
    description:
      "Sketch to CAD conversion services that turn hand-drawn sketches, paper blueprints and scanned drawings into precise, fully editable CAD drawings.",
  },
  hero: { title: "Sketch to CAD Conversion Services", image: dummy("sketch-to-cad-conversion-hero", 1920, 750) },

  intro: {
    title: "Turn Your Concepts into Precision Digital Drawings",
    highlight: "",
    paragraphs: [
      // NOTE: Live page par yahan 'CADENAS PARTsolutions' (doosri company ka naam) likha hai; 'Camellia Buildtech' se replace kiya
      "Your hand-drawn sketches, paper blueprint drawings, and scanned drawings contain a wealth of design data - but they aren't yet prepared for use in today's construction process. At Camellia Buildtech, our Sketch to CAD Conversion Services will take your non-digital designs and turn them into precise and fully editable CAD drawings that can be seamlessly incorporated into your workflow. This is perfect for architects with old drawing plans, engineers with rough sketches, or contractors who need their paper drawings digitally converted.",
    ],
    button: { label: "Request a Quote", href: "/contact" },
    images: [
      dummy("sketch-to-cad-conversion-collage-1", 600, 420),
      dummy("sketch-to-cad-conversion-collage-2", 600, 420),
      dummy("sketch-to-cad-conversion-collage-3", 600, 420),
      dummy("sketch-to-cad-conversion-collage-4", 600, 420),
    ],
  },

  banner: { image: dummy("sketch-to-cad-conversion-banner", 1520, 720) },

  process: {
    title: "The Vision of Your Dreams, Built Digitally",
    text: "",
    steps: [
      {
        number: "01",
        title: "Project Discovery and Requirement Review",
        text: "First, we understand what your source documents are and what your requirements are for the project. It does not matter whether you have drawn your concepts on paper or provided them in the form of photographs or scans; we analyze everything.",
        image: dummy("sketch-to-cad-conversion-step-1", 900, 600),
      },
      {
        number: "02",
        title: "Planning and Resource Allocation",
        text: "As per your requirements, we assign the right drafting experts for your project and draw up a project roadmap. We analyze complex geometries, dimensions, and required layers for the successful conversion of your files.",
        image: dummy("sketch-to-cad-conversion-step-2", 900, 600),
      },
      {
        number: "03",
        title: "Drafting and Documentation Development",
        text: "Our expert drafters retrace your source documents into accurate CAD drawings, noting all lines, dimensions, and details. We utilize best practices at Heads Up Digitizing, retracing scanned images into digital drawings.",
        image: dummy("sketch-to-cad-conversion-step-3", 900, 600),
      },
      {
        number: "04",
        title: "Coordination and Quality Assurance",
        text: "Verification of your drawings is done through comparison of converted files and your drawings for accuracy. Our specialists compare the geometry and scale, and correct any deviations and possible problems that can arise from your drawings.",
        image: dummy("sketch-to-cad-conversion-step-4", 900, 600),
      },
      {
        number: "05",
        title: "Final Delivery and Ongoing Support",
        text: "We send you the files in the format you desire, together with the PDFs. We appreciate any feedback you have and make sure that all is done to your satisfaction.",
        image: dummy("sketch-to-cad-conversion-step-5", 900, 600),
      },
    ],
  },

  why: {
    title: "Why Camellia Buildtech?",
    text: "",
    items: [
      {
        icon: "drafting", // live icon: "pencil-ruler" — component support kare to badlo
        title: "We Specialize in All Conversion Types",
        text: "From paper plans, PDFs, to sketches and poor-quality scans, we can take on anything.",
      },
      {
        icon: "shield",
        title: "Rigorous Quality Assurance",
        text: "Every file is meticulously checked to make sure all dimensions, layers, and annotations are correct. We do not trace; we validate.",
      },
      {
        icon: "scale",
        title: "Scalable Project Capacity",
        text: "Whether you require one sketch or the entire archive to be digitized, we will size our workforce according to your needs.",
      },
      {
        icon: "layers",
        title: "Standardized CAD Deliverables",
        text: "We deliver clean DWG, DXF, and other formats that comply with your CAD standards. Send us your layer naming and templates, and we'll match them precisely.",
      },
    ],
  },

  // Live layout: left col → Boost / Ensure / Accelerate, right col → Control / Maintain / Simplify
  benefits: {
    title: "Benefits of Our Sketch to CAD Conversion Services",
    text: "",
    items: [
      { title: "Boost Project Capacity", text: "Outsource your conversion work to us and free up your in-house team for high-value design tasks." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Ensure Document Precision", text: "Accurately converted drawings help avoid costly mistakes on site." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Accelerate Project Timelines", text: "A streamlined process usually delivers sooner than redrawing in-house." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Control Operational Costs", text: "Project-based pricing means no need to hire extra drafters." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Maintain Design Consistency", text: "Your layers, text styles and title blocks are applied to every converted drawing." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Simplify Revision Management", text: "Files are updated without interrupting your workflow." },
    ],
  },

  faq: {
    tag: "FAQ",
    title: "Frequently Asked Questions",
    text: "",
    items: [
      {
        q: "What types of source materials can you convert to CAD?",
        a: "We work with hand-drawn sketches, paper blueprints, scanned drawings, PDFs, photos of drawings, and low-quality raster images. If you're unsure about your format, just send us a sample.",
      },
      // TODO: neeche ke 5 answers live site se verify karo (collapsed)
      {
        q: "What CAD software and file formats do you support?",
        a: "We deliver DWG, DXF, STEP, IGES and other formats that work with AutoCAD, SolidWorks, Revit and more.",
      },
      {
        q: "How do you ensure drawing accuracy and quality?",
        a: "Drafters redraw each element, check measurements and geometry against your source, and flag anything unclear.",
      },
      {
        q: "Can you work with our existing CAD standards and templates?",
        a: "Yes. Share your layer names, fonts and title blocks and we will set up a matching template.",
      },
      {
        q: "What is your typical turnaround time for conversion projects?",
        a: "Simple sheets can take a few days. Large archives are delivered in batches on an agreed schedule.",
      },
      {
        q: "Do you handle revisions after delivery?",
        a: "Yes. Revisions are included until you are satisfied.",
      },
    ],
  },

  insights: {
    tag: "Insights & Guides",
    title: "Related Sketch to CAD\nConversion Services Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for Sketch to CAD Conversion Services.",
    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },

  cta: {
    title: "Ready to digitize\nyour designs?",
    // NOTE: Live page par banner ke UPAR alag section hai, heading: 'Get Your Construction Documents Ready'
    text: "Stop letting paper sketches and old drawings stand in the way of your progress. Get them into CAD format so you can take control of your project.",
    button: { label: "Request a Quote today, and let's bring your sketches to scale.", href: "/contact" },
  },
};