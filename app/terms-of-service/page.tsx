import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import type { LegalDoc } from "@/components/legal/types";
import SeoJsonLd from "@/components/seo/SeoJsonLd"; // SEO
import { buildMetadata } from "@/lib/seo"; // SEO

const PATH = "/terms-of-service"; // SEO: must be the same as this page's URL

// SEO: edited in the admin (Pages SEO). These defaults are used while the admin fields are empty
export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(PATH, {
    title: "Terms of Service | Camellia Buildtech",
    description:
      "Terms governing the use of camelliabuildtech.com and Camellia Buildtech's BIM, CAD and construction-related services.",
    label: "Terms of Service",
  });
}

const terms: LegalDoc = {
  eyebrow: "Legal",
  title: "Terms of Service",
  lastUpdated: "December 2026",
  intro: [
    "These Terms of Service (“Terms”) govern your access to and use of the website (camelliabuildtech.com) and the professional BIM, CAD, architectural, engineering support, and construction-related services provided by Camellia Buildtech (“Company”, “we”, “our”, or “us”).",
    "Camellia Buildtech provides Building Information Modeling (BIM), Computer-Aided Design (CAD), drafting, modeling, coordination, documentation, and related technical services to architects, engineers, contractors, developers, construction companies, and other businesses and individuals.",
    "By accessing our website, requesting a quotation, submitting a project requirement, engaging our team, or entering into a service agreement with us, you (“Client”, “you”, or “your”) agree to be bound by these Terms and any applicable Proposal, Service Agreement, or Statement of Work (“SOW”) executed between the parties.",
  ],
  sections: [
    {
      id: "services-scope",
      title: "Services & Scope of Work",
      blocks: [
        { type: "p", text: "Camellia Buildtech provides BIM, CAD, architectural, and construction-related technical services, including but not limited to:" },
        {
          type: "list",
          items: [
            { label: "Architectural BIM Modeling", text: "Development of architectural 3D models, building layouts, components, and detailed architectural elements." },
            { label: "Structural BIM Modeling", text: "Structural modeling, reinforcement detailing, framing, and related structural documentation based on provided design information." },
            { label: "MEP BIM Modeling", text: "Mechanical, Electrical, and Plumbing modeling, system layouts, and coordination support." },
            { label: "BIM Coordination & Clash Detection", text: "Identification, reporting, and coordination of potential conflicts between architectural, structural, and MEP systems." },
            { label: "Scan to BIM / Point Cloud to BIM", text: "Conversion of laser-scanned data and point cloud information into digital BIM models." },
            { label: "As-Built Modeling", text: "Preparation of as-built models and documentation based on available site information, measurements, and survey data." },
            { label: "CAD Drafting & Conversion", text: "Preparation, modification, and conversion of technical drawings and documentation." },
            { label: "Facade BIM Modeling", text: "Development of facade models, building envelope components, and related detailing." },
            { label: "Construction Documentation", text: "Preparation of construction drawings, shop drawings, and related technical documentation." },
            { label: "3D Visualization & Rendering", text: "Architectural visualization, 3D rendering, and presentation materials." },
            { label: "Revit Modeling & Family Creation", text: "Development and modification of Revit models, families, and parametric components." },
            { label: "Other BIM & AEC Support Services", text: "Additional modeling, drafting, documentation, and technical support services as mutually agreed." },
          ],
        },
        { type: "p", text: "The scope of each project will be determined through an approved quotation, proposal, project brief, or written agreement, which may specify:" },
        {
          type: "list",
          items: [
            "Project requirements, objectives, and deliverables.",
            "Applicable modeling standards and Level of Development (LOD) requirements.",
            "Software platforms, file formats, and submission requirements.",
            "Project timelines, milestones, and delivery schedules.",
            "Required source files, drawings, specifications, and reference materials.",
            "Hourly rates, estimated working hours, and applicable payment arrangements.",
            "Revision requirements and communication protocols.",
          ],
        },
        { type: "note", text: "Any changes to the approved scope, project requirements, design information, or deliverables after commencement may require additional working hours and charges." },
      ],
    },
    {
      id: "client-responsibilities",
      title: "Client Responsibilities & Obligations",
      blocks: [
        { type: "p", text: "Clients engaging Camellia Buildtech agree to:" },
        {
          type: "list",
          items: [
            "Provide accurate, complete, and up-to-date project information, including architectural drawings, structural drawings, MEP layouts, specifications, point cloud data, and other relevant reference materials.",
            "Ensure that they have the necessary rights, licenses, and permissions to share all drawings, models, documents, and other project materials supplied to Camellia Buildtech.",
            "Clearly communicate project objectives, modeling requirements, technical standards, and expected deliverables.",
            "Provide timely clarifications, design decisions, and responses to technical queries.",
            "Review submitted models, drawings, and documentation and provide feedback within reasonable or mutually agreed timelines.",
            "Inform Camellia Buildtech of any changes to project requirements, design information, specifications, or priorities.",
            "Ensure that all supplied project information is suitable for the intended work and notify Camellia Buildtech of any known inaccuracies or inconsistencies.",
            "Make payments in accordance with agreed hourly rates, invoices, and payment terms.",
            "Maintain the confidentiality of Camellia Buildtech's proprietary information, methodologies, and materials.",
          ],
        },
        { type: "note", text: "The Client remains responsible for the accuracy and completeness of the information provided, final design approvals, engineering decisions, regulatory approvals, construction execution, and the suitability of the deliverables for their intended application." },
      ],
    },
    {
      id: "deliverables-revisions",
      title: "Project Scope, Deliverables & Revisions",
      blocks: [
        {
          type: "list",
          items: [
            "Camellia Buildtech undertakes projects based on the scope, specifications, and deliverables agreed upon with the Client.",
            "Deliverables will be prepared according to the approved project requirements, applicable modeling standards, and agreed file formats.",
            "The Client must provide all necessary source information and reference materials before or during the project as required.",
            "Reasonable clarifications and corrections relating to the originally agreed scope may be addressed as part of the project engagement, subject to the agreed commercial arrangement.",
            "Changes to approved designs, additional modeling requirements, new drawings, revised specifications, or modifications beyond the original scope may be treated as additional work.",
            "Additional work will be charged based on the applicable hourly rates or other mutually agreed commercial terms.",
            "Project timelines may be revised where additional requirements, delayed inputs, design changes, or delayed feedback affect the original schedule.",
            "Camellia Buildtech will communicate significant changes in scope, estimated working hours, or delivery schedules to the Client.",
            "Any additional work outside the agreed scope may commence following the Client's approval of the applicable requirements and charges.",
          ],
        },
      ],
    },
    {
      id: "fees-payment",
      title: "Fees & Payment Terms",
      blocks: [
        { type: "p", text: "Camellia Buildtech generally operates on an hourly-based pricing model for its professional services." },
        { type: "p", text: "The applicable hourly rates, estimated working hours, and commercial arrangements will be communicated through the approved quotation, proposal, or service agreement." },
        { type: "p", text: "The following conditions apply:" },
        {
          type: "list",
          items: [
            "Charges will be calculated based on the actual working hours incurred for the agreed services, subject to any separately agreed estimates, limits, or commercial arrangements.",
            "Hourly rates may vary depending on the nature of the service, technical complexity, project requirements, and expertise required.",
            "Additional work, revisions outside the agreed scope, design changes, and new requirements may incur additional hourly charges.",
            "Invoices may be issued at agreed intervals, project milestones, or upon completion of specified work, as mutually agreed.",
            "Invoices must be paid within the payment period specified in the applicable invoice or service agreement.",
            "Any applicable taxes, transaction charges, or other approved expenses will be handled in accordance with the agreed commercial terms.",
            "Delays in payment may result in suspension of ongoing work, withholding of further deliverables, or other appropriate actions, subject to the applicable agreement.",
            "Any disputes regarding invoiced working hours or charges should be communicated promptly with reasonable supporting details.",
            "Additional services or project requirements not included in the original engagement may be subject to separate estimates or written approval.",
          ],
        },
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property & Ownership",
      blocks: [
        { type: "p", text: "Camellia Buildtech recognizes the importance of intellectual property rights and ownership of project deliverables." },
        { type: "p", text: "The following conditions apply:" },
        {
          type: "list",
          items: [
            "Upon receipt of full payment for the applicable project or engagement, ownership of the final project-specific deliverables created for the Client will transfer to the Client.",
            "Final deliverables may include BIM models, Revit files, CAD drawings, architectural models, technical documentation, and other agreed project outputs.",
            "Until all outstanding payments relating to the applicable deliverables have been received, ownership transfer will not take effect.",
            "Camellia Buildtech retains ownership of its pre-existing tools, templates, libraries, workflows, methodologies, proprietary processes, know-how, and independently developed resources used in delivering the services.",
            "Third-party software, plugins, libraries, components, and other licensed materials remain subject to their respective ownership and licensing conditions.",
            "The Client is responsible for ensuring that any materials supplied to Camellia Buildtech do not infringe the intellectual property rights of third parties.",
            "Neither party may use or distribute the other party's proprietary materials beyond the permissions granted under the applicable engagement.",
            "Any additional licensing, usage, or intellectual property arrangements must be agreed upon in writing.",
          ],
        },
      ],
    },
    {
      id: "confidentiality",
      title: "Confidentiality & Data Protection",
      blocks: [
        { type: "p", text: "Camellia Buildtech recognizes the importance of protecting confidential business information, technical documentation, and project-related data." },
        { type: "p", text: "Both parties agree to:" },
        {
          type: "list",
          items: [
            "Maintain the confidentiality of drawings, BIM models, CAD files, architectural plans, engineering documents, specifications, point cloud data, and other project information exchanged during an engagement.",
            "Use confidential information solely for purposes related to the agreed project or services.",
            "Restrict access to confidential project materials to authorized personnel who require access for legitimate project-related purposes.",
            "Not share, publish, distribute, disclose, or otherwise make project files or confidential information available to unauthorized third parties without prior written authorization from the information owner.",
            "Take reasonable measures to protect project files and confidential information against unauthorized access, disclosure, alteration, loss, or misuse.",
            "Avoid using confidential client materials for unrelated projects, commercial purposes, or public distribution.",
            "Handle personal information and other protected data in accordance with applicable data protection requirements.",
            "Return, securely delete, or otherwise handle confidential information upon completion or termination of an engagement, subject to contractual obligations and applicable retention requirements.",
          ],
        },
        { type: "p", text: "Camellia Buildtech will use project information only to the extent reasonably necessary to perform the agreed services." },
        { type: "note", text: "Confidentiality obligations shall survive the completion or termination of the relevant engagement." },
      ],
    },
    {
      id: "liability",
      title: "Service Disclaimer & Limitation of Liability",
      blocks: [
        { type: "p", text: "Camellia Buildtech makes reasonable efforts to provide accurate, consistent, and professionally prepared BIM models, CAD drawings, technical documentation, and related deliverables based on the requirements and information provided by the Client." },
        { type: "p", text: "However:" },
        {
          type: "list",
          items: [
            "Models and drawings are prepared based on the source information, design documents, specifications, measurements, and instructions supplied by the Client.",
            "Camellia Buildtech does not independently certify the accuracy of all client-provided information unless verification or validation services are expressly included in the agreed scope.",
            "BIM coordination and clash detection services are intended to identify potential coordination issues based on the available models and project information. They do not guarantee the identification of every possible conflict or construction issue.",
            "BIM models and technical drawings do not automatically constitute professional engineering certification, architectural approval, or statutory compliance certification.",
            "The Client remains responsible for reviewing and approving deliverables before using them for construction, fabrication, installation, permitting, or other critical project activities.",
            "The Client is responsible for obtaining required professional approvals, permits, engineering certifications, and regulatory clearances.",
            "Camellia Buildtech does not guarantee construction outcomes, project performance, regulatory approval, or the suitability of deliverables for purposes beyond the agreed scope.",
            "Project timelines and delivery schedules may be affected by delayed inputs, design modifications, technical dependencies, or circumstances outside the Company's reasonable control.",
          ],
        },
        { type: "p", text: "To the maximum extent permitted by applicable law, Camellia Buildtech shall not be liable for indirect, incidental, special, consequential, or punitive damages, including loss of profits, business interruption, construction delays, or losses resulting from inaccurate source information, design decisions, or unauthorized use or modification of deliverables." },
        { type: "p", text: "To the maximum extent permitted by applicable law, the Company's aggregate liability arising from a particular engagement shall not exceed the total fees paid or payable to Camellia Buildtech for the specific engagement giving rise to the claim." },
        { type: "note", text: "Nothing in these Terms shall exclude or limit liability that cannot legally be excluded or limited." },
      ],
    },
    {
      id: "termination",
      title: "Termination & Cancellation",
      blocks: [
        { type: "p", text: "Either party may terminate a project engagement by providing written notice to the other party." },
        { type: "p", text: "The following conditions apply:" },
        {
          type: "list",
          items: [
            "Either party may request termination of an engagement by providing written notice.",
            "Both parties may mutually agree upon the effective termination date and any arrangements required to conclude ongoing work.",
            "The Client remains responsible for payment of all working hours completed up to the effective termination date.",
            "Any approved expenses, outstanding invoices, and other agreed charges incurred before termination shall remain payable.",
            "Deliverables completed up to the termination date may be provided in accordance with the applicable payment and ownership conditions.",
            "Work not yet completed at the time of termination will not be considered a completed deliverable.",
            "Both parties shall cooperate reasonably to conclude outstanding project matters and handle confidential information appropriately.",
            "Any outstanding payment obligations, intellectual property provisions, and confidentiality obligations shall survive termination where applicable.",
            "Termination shall not affect rights or obligations that have already accrued before the effective termination date.",
          ],
        },
      ],
    },
    {
      id: "third-party-software",
      title: "Third-Party Software & External Platforms",
      blocks: [
        {
          type: "list",
          items: [
            "Camellia Buildtech may use third-party software, applications, and digital platforms to perform its services, including BIM, CAD, modeling, visualization, coordination, and project collaboration tools.",
            "Services may involve software such as Autodesk Revit, AutoCAD, Navisworks, and other relevant applications.",
            "The availability, functionality, compatibility, and licensing of third-party software are governed by their respective providers.",
            "Camellia Buildtech is not responsible for third-party software outages, licensing restrictions, unsupported file formats, or changes introduced by external software providers.",
            "The Client is responsible for maintaining any software licenses or subscriptions required to access, modify, or use the delivered files.",
            "File compatibility and functionality may vary depending on software versions, installed plugins, configurations, and third-party dependencies.",
            "Camellia Buildtech will make reasonable efforts to deliver files in the agreed formats and compatible software versions.",
          ],
        },
      ],
    },
    {
      id: "changes",
      title: "Changes to These Terms",
      blocks: [
        { type: "p", text: "Camellia Buildtech reserves the right to update or modify these Terms from time to time to reflect changes in its services, business practices, contractual requirements, or operational policies." },
        { type: "p", text: "Any updated version will be published on this website with a revised Last Updated date." },
        { type: "p", text: "Continued use of the website or engagement with our services following publication of updated Terms shall constitute acceptance of the revised Terms, to the extent permitted by applicable law." },
        { type: "note", text: "Where a separate written agreement or Statement of Work exists between Camellia Buildtech and the Client, the terms of that agreement shall prevail in the event of any inconsistency with these Terms, to the extent permitted by applicable law." },
      ],
    },
    {
      id: "contact",
      title: "Contact Us",
      blocks: [
        { type: "p", text: "For questions, contractual notices, or inquiries regarding these Terms of Service, please contact us:" },
        {
          type: "contact",
          rows: [
            { label: "Company", value: "Camellia Buildtech" },
            { label: "Email", value: "support@camelliabuildtech.com", href: "mailto:support@camelliabuildtech.com" },
            { label: "Phone", value: "+1 (689) 999 0047", href: "tel:+16899990047" },
            { label: "Address", value: "539 W. Commerce St #2580, Dallas, TX 75208, USA" },
            { label: "Website", value: "camelliabuildtech.com", href: "https://www.camelliabuildtech.com/" },
          ],
        },
      ],
    },
  ],
};

export default function TermsOfServicePage() {
  return (
    <>
      <SeoJsonLd path={PATH} /> {/* SEO: schema from the admin, prints nothing while empty */}
      <LegalPage doc={terms} />
    </>
  );
}