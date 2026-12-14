/* Home page content */

import type { Faq, HeroSlide, ProcessStep, Service, Stat, Testimonial, WhyPanel } from "@/types/content";
import { siteImg } from "./assets";

const projects = { label: "See Our Projects", href: "#" };

export const heroSlides: HeroSlide[] = [
  { tab: "BIM Services", title: ["Trusted BIM", "Solutions For", "Global AEC"], bg: "/slider1.webp", cta: projects },
  { tab: "Scan to BIM Services", title: ["Scan To", "BIM Modeling", "Services"], bg: "/Scan-to-BIM-Services.avif", cta: projects },
  { tab: "CAD Services", title: ["Precise 2D", "CAD Drafting", "& CD Set Services"], bg: "/1478394885432.webp", cta: projects },
  { tab: "3D Rendering Services", title: ["Photorealistic 3D", "Rendering &", "CGI Animations"], bg: "/289570228572.webp", cta: projects },
];

export const statsBackdrop = "/1791304572468_hnss3.webp";

export const stats: Stat[] = [
  { kind: "count", line1: "Projects", line2: "delivered", count: 724, suffix: "+", bg: "/1791206820871_x6ed3q.webp"},
  { kind: "count", line1: "Architects &", line2: "Engineers", count: 80, suffix: "+", bg: "/1791206913436_pf8arg.webp"},
  { kind: "gap" },
  { kind: "text", line1: "Global", line2: "Project Support", text: "24x7", bg: "/1791206856322_m0civb.jpeg" },
];

export const servicesBg = siteImg("home_services_bg/1791206964079_wijwjue.webp");

export const services: Service[] = [
  {
    icon: "bim",
    name: ["BIM", "Services"],
    text: "Comprehensive architectural drafting, construction documentation, and CAD-to-BIM modeling to mitigate risks and ensure maximum efficiency.",
    bg: "/bim-services.webp",
    href: "#",
  },
  {
    icon: "scan",
    name: ["Scan to BIM", "Services"],
    text: "3D model building from point cloud data, linking physical sites with intelligent digital design to eliminate on-site clashes and uncertainties.",
    bg: "/126974.webp",
    href: "#",
  },
  {
    icon: "cad",
    name: ["CAD", "Services"],
    text: "Precise CAD drafting, 2D floor plans, sections, elevations, and legacy paper/PDF to digital CAD conversion tailored for architectural and engineering excellence.",
    bg:"/2151615117.webp",
    href: "#",
  },
  {
    icon: "render",
    name: ["3D Rendering", "Services"],
    text: "Photorealistic 3D architectural CGI renders, lighting design, and cinematic walkthroughs to secure investments and win client approvals.",
    bg: "/118882.webp",
    href: "#",
  },
];

export const processSteps: ProcessStep[] = [
  {
    title: "Identify and Simplify",
    step: "FIRST STEP",
    text: "We take responsibility for our role in the project and establish rigorous standards to make sure everything is clear, creating a precise roadmap to model and draft accurately.",
  },
  {
    title: "Build and Develop",
    step: "SECOND STEP",
    text: "Our multi-disciplinary engineering team converts 2D drawings into intelligent 3D BIM models and high-precision CAD sheets tailored to your exact LOD specifications.",
  },
  {
    title: "Scale and Deploy",
    step: "THIRD STEP",
    text: "From concept and building design to project and construction management, our multi-skilled team provides innovative, forward-thinking solutions.",
  },
  {
    title: "Completion",
    step: "FOURTH STEP",
    text: "Focusing on commercial and architectural excellence, we work with you to deliver verified models and drawings on time, ensuring smooth construction and long-term facility management.",
    highlight: true,
  },
];

export const whyPanels: WhyPanel[] = [
  {
    title: ["Holistic BIM", "Services Team"],
    text: "We deliver comprehensive end-to-end BIM and CAD solutions across every project lifecycle phase for premier US AEC architecture and engineering firms.",
    bg: "/1791207752395_1ao3zl.webp",
  },
  {
    title: ["Dedicated Project", "Managers"],
    text: "Dedicated project managers act as your single point of contact to ensure seamless coordination, rapid response times, and dependable delivery milestones.",
    bg:"/1791207777395_gjfp5.webp",
  },
  {
    title: ["Competitive Pricing", "& Fast Turnaround"],
    text: "Cost-effective BIM and drafting production that reduces overhead while keeping quality high and delivery quick across every construction project.",
    bg: siteImg("home_why_card3/1791207700942_dy4re7.webp"),
  },
  {
    title: ["Scalable Teams"],
    text: "Rapidly scalable engineering and modeling teams ready on demand to support peak workloads, tight deadlines, and multi-discipline construction projects.",
    bg: "/1791207817733_xglzd.webp",
  },
];

export const totalProjects = 724;

export const marqueeItems = [
  "Crafting Precision BIM Solutions",
  "Advanced Reality Capture",
  "Zero-Clash MEPF Coordination",
  "Structural BIM Engineering",
  "Architectural CAD Drafting",
  "Digital Twins & 3D Visualization",
];

export const testimonialsBg = "/1791207894214_r582mn.webp";

export const clientLogos = [
  "/1791207991969_3j5o4h.webp",
  "/1791208022757_7fwarn.webp",
  "/1791208048738_c0c5z.webp",
];

export const testimonials: Testimonial[] = [
  {
    pre: "Camellia Buildtech has been more than a BIM partner. All rolled up their sleeves and sought solutions instead of sidestepping ",
    mark: "substantial complications.",
    post: "",
    name: "Jeremy Melgar",
    role: "Assistant Project Manager",
    img: siteImg("home_testimonials_person1/1791207928192_tvz32d.webp"),
  },
  {
    pre: "The team was devoted to our multidisciplinary coordination, a true ",
    mark: "pleasure to work with",
    post: ", resolving complex structural and MEP clashes without delay.",
    name: "Jade Remillard",
    role: "Project Operations Director",
    img: siteImg("home_testimonials_person2/1791207944633_sbqdgf.webp"),
  },
  {
    pre: "They delivered accurate architectural BIM models and CD packages. Turnaround was ",
    mark: "exceptionally fast",
    post: " and fully aligned with our US AIA drafting standards.",
    name: "Sarah Johnson",
    role: "Senior Design Architect",
    img: siteImg("home_testimonials_person3/1791207959629_6459l.webp"),
  },
];

export const faqs: Faq[] = [
  {
    q: "What types of AEC companies do you work with in the USA?",
    a: "We work with firms in USA, engineering consultancies and full service AEC businesses in USA in commercial, residential, healthcare and infrastructure sectors.",
  },
  {
    q: "Can you act like an extension to our existing AEC team?",
    a: "Yes. Our team works inside your standards, templates and communication channels, so it feels like an in-house extension of your own team.",
  },
  {
    q: "Do you follow US standards for coding and documentation?",
    a: "Yes. We follow US standards such as the National CAD Standard, AIA LOD specifications and your firm's own BIM execution plan.",
  },
  {
    q: "What services do you offer to AEC firms in USA?",
    a: "BIM modeling, Scan to BIM, CAD drafting, construction documents and 3D rendering for architectural, structural and MEP projects.",
  },
  {
    q: "How do you maintain quality and consistency?",
    a: "Every deliverable goes through multi-level QA checks, clash detection and a final review by a senior architect or engineer before delivery.",
  },
  {
    q: "Do you do big or rush jobs?",
    a: "Yes. With 24x7 global support and a large team, we can scale up quickly for large projects and tight deadlines.",
  },
];

export const serviceOptions = [
  "Architectural BIM & Revit Modeling",
  "Structural BIM",
  "MEP BIM Services",
  "Scan to BIM Services",
  "CAD Services",
  "3D Rendering Services",
] as const;
