import type { ProcessService } from "./types";
import { dummy } from "./helpers";

// NOTE: images abhi dummy hain — downloads ka screenshot bhejo to "/filename" paths laga denge.
// Content matched to the live page: camelliabuildtech.com/services/pdf-to-cad-conversion-services
// Original page sections: Intro (collage) → Banner → 5-step Process → Why Camellia → Benefits
// → FAQ → CTA → Insights
export const pdfToCadConversionServices: ProcessService = {
  template: "process",
  slug: "pdf-to-cad-conversion-services",
  seo: {
    title: "PDF to CAD Conversion Services",
    description:
      "PDF to CAD conversion services that turn PDFs, scans and paper drawings into precise, layered, fully editable DWG or DXF files.",
  },
  hero: { title: "PDF to CAD Conversion Services", image: dummy("pdf-to-cad-conversion-hero", 1920, 750) },

  intro: {
    title: "From Paper and PDF to Precision Digital Drawings",
    highlight: "",
    paragraphs: [
      "In the AEC industry, PDFs and scanned drawings are standard for sharing final drafts, but they are non-editable and cannot be easily reused for drafting or modification. To edit, measure, or integrate a drawing into your workflow, you need a fully editable CAD file. Our PDF to CAD conversion services transform static documents into precise, layered, and editable digital formats like DWG or DXF.",
    ],
    button: { label: "Request a Quote", href: "/contact" },
    images: [
      dummy("pdf-to-cad-conversion-collage-1", 600, 420),
      dummy("pdf-to-cad-conversion-collage-2", 600, 420),
      dummy("pdf-to-cad-conversion-collage-3", 600, 420),
      dummy("pdf-to-cad-conversion-collage-4", 600, 420),
    ],
  },

  banner: { image: dummy("pdf-to-cad-conversion-banner", 1520, 720) },

  process: {
    title: "The Vision of Your Dreams, Built Digitally",
    text: "",
    steps: [
      {
        number: "01",
        title: "Project Discovery and Requirement Review",
        text: "To start, we get to know your individual project requirements, understand the status and intricacy of your drawings, be it in any form, such as paper drawings, scans, or PDFs, and learn about your CAD formats and layer standards.",
        image: dummy("pdf-to-cad-conversion-step-1", 900, 600),
      },
      {
        number: "02",
        title: "Planning and Resource Allocation",
        text: "With the scope defined, we proceed to plan for the most appropriate method of conversion, assigning the best draftsmen and setting up an appropriate schedule. This ensures that our projects, whatever their size, are efficiently handled.",
        image: dummy("pdf-to-cad-conversion-step-2", 900, 600),
      },
      {
        number: "03",
        title: "Drafting and Documentation Development",
        text: "Using advanced CAD software, our expert technicians manually redraft or trace every line, shape, text, and dimension over the original underlay to create an accurate and fully editable CAD file, ensuring that even poor-quality originals are recreated with high fidelity.",
        image: dummy("pdf-to-cad-conversion-step-3", 900, 600),
      },
      {
        number: "04",
        title: "Coordination and Quality Assurance",
        text: "Our quality assurance system in multiple stages examines the converted CAD drawing against the original very thoroughly. Quality analysts scrutinize each stage to ensure there is no chance of having an incorrect draft at the end.",
        image: dummy("pdf-to-cad-conversion-step-4", 900, 600),
      },
      {
        number: "05",
        title: "Final Delivery and Ongoing Support",
        text: "The CAD drawings will be sent to you in your desired format, such as DWG, DXF, etc., and post-delivery services will be available to you in case of feedback or modification needs from your side.",
        image: dummy("pdf-to-cad-conversion-step-5", 900, 600),
      },
    ],
  },

  why: {
    title: "Why Camellia Buildtech?",
    text: "Being an international player with years of experience as a technical partner in the AEC industry, Camellia Buildtech is the solution that you have been looking for in the PDF to CAD conversion process.",
    items: [
      {
        icon: "drafting", // live icon: "file-code" — component support kare to badlo
        title: "CAD Conversion Specialists",
        text: "Our team has deep expertise in converting various formats—including PDF, TIFF, and scanned images—into intelligent, layered CAD files that are ready for editing and integration.",
      },
      {
        icon: "shield",
        title: "Rigorous Quality Assurance",
        text: "We follow an uncompromising process-driven methodology with multi-level quality checks to guarantee drawing accuracy, prevent data loss, and deliver error-free results.",
      },
      {
        icon: "scale",
        title: "Scalable Project Capacity",
        text: "No matter what size your project is, from individual pieces to bulk volume, we have all that it takes to handle it efficiently and effectively.",
      },
      {
        icon: "layers",
        title: "Standardized CAD Deliverables",
        text: "We can tailor our output to your specific CAD standards and templates, or follow industry benchmarks like the AIA layering standard, ensuring seamless integration with your existing workflows.",
      },
    ],
  },

  // Live layout: left col → Boost / Ensure / Accelerate, right col → Control / Maintain / Simplify
  benefits: {
    title: "Benefits of Our PDF to CAD Conversion Services",
    text: "",
    items: [
      {
        title: "Boost Project Capacity",
        text: "Outsourcing your conversion requirements allows you to concentrate your internal team on higher-value activities, thus enhancing your capacity for projects.",
      },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Ensure Document Precision", text: "Manual redrafting and QA keep converted files faithful to the originals." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Accelerate Project Timelines", text: "Large drawing batches can be converted faster than with an in-house team alone." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Control Operational Costs", text: "Add conversion capacity without hiring more staff." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Maintain Design Consistency", text: "Layers, line weights and styles stay uniform across your drawing portfolio." },
      // TODO: verify exact wording on live site (collapsed)
      { title: "Simplify Revision Management", text: "Fully editable CAD files make later changes simple." },
    ],
  },

  faq: {
    tag: "FAQ",
    title: "Frequently Asked Questions",
    text: "",
    items: [
      {
        q: "What types of files can you convert to CAD?",
        a: "We can translate a variety of sources such as scanned drawings on paper, PDF, TIF, JPG, BMP, or any other raster images into intelligent CAD files.",
      },
      // TODO: neeche ke 5 answers live site se verify karo (collapsed)
      {
        q: "What CAD software and file formats do you support?",
        a: "We mainly deliver DWG and DXF files for AutoCAD, ADT and ArchiCAD. Other formats are available on request.",
      },
      {
        q: "How do you ensure drawing accuracy and quality?",
        a: "We redraft drawings by hand and compare each file with the original through multi-level quality checks.",
      },
      {
        q: "Can you work with our existing CAD standards and templates?",
        a: "Yes. We can match your layer names, text styles and line weights.",
      },
      {
        q: "What is your typical turnaround time for conversion projects?",
        a: "It depends on volume and complexity. A typical residential project takes about a week, with faster options available.",
      },
      {
        q: "Do you handle revisions after delivery?",
        a: "Yes. We keep supporting you after delivery and make changes until you are satisfied.",
      },
    ],
  },

  insights: {
    tag: "Insights & Guides",
    title: "Related PDF to CAD Conversion\nServices Articles & Case Studies",
    text: "Explore technical deep-dives, industry workflows, and project insights curated for PDF to CAD Conversion Services.",
    articleSlugs: [
      "how-to-evaluate-an-architectural-cad-drafting-service-provider",
      "architectural-cad-drafting-services-pricing",
      "what-should-architectural-cad-drafting-services-deliver",
    ],
  },

  cta: {
    title: "Ready to convert your\ndrawings to precision CAD?",
    text: "",
    button: { label: "Request A Quote", href: "/contact" },
  },
};