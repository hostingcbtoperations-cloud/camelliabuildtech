import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import type { LegalDoc } from "@/components/legal/types";
import SeoJsonLd from "@/components/seo/SeoJsonLd"; // SEO
import { buildMetadata } from "@/lib/seo"; // SEO

const PATH = "/privacy-policy"; // SEO: must be the same as this page's URL

// SEO: edited in the admin (Pages SEO). These defaults are used while the admin fields are empty
export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(PATH, {
    title: "Privacy Policy | Camellia Buildtech",
    description:
      "How Camellia Buildtech collects, uses, stores, shares and protects personal information.",
    label: "Privacy Policy",
  });
}

const privacy: LegalDoc = {
  eyebrow: "Legal",
  title: "Privacy Policy",
  lastUpdated: "7 December 2026",
  intro: [
    "Camellia Buildtech (\"Camellia Buildtech\", \"we\", \"us\", or \"our\") respects your privacy and is committed to protecting the personal information you share with us.",
  ],
  sections: [
    {
      id: "introduction",
      title: "Introduction",
      blocks: [
        { type: "p", text: "This Privacy Policy explains how we collect, use, process, store, disclose, and protect personal information when you visit our website, camelliabuildtech.com, contact our team, request a quotation, engage our services, or otherwise interact with us." },
        { type: "p", text: "Camellia Buildtech provides Building Information Modeling (BIM), CAD drafting, Scan-to-BIM, architectural documentation, structural BIM, MEP BIM, façade BIM, 3D rendering, and related AEC production support services to businesses and professionals across different countries." },
        { type: "p", text: "This policy applies to website visitors, prospective clients, existing clients, business representatives, suppliers, partners, job applicants, and other individuals who interact with our business." },
        { type: "note", text: "By accessing our website or voluntarily providing your personal information, you acknowledge that you have read this Privacy Policy. Where applicable law requires consent for a particular processing activity, we will obtain that consent separately." },
      ],
    },
    {
      id: "information-we-collect",
      title: "Information We Collect",
      blocks: [
        { type: "p", text: "We may collect personal information directly from you, automatically through your interaction with our website, or from other legitimate business sources." },
        { type: "h3", text: "2.1 Information You Provide Directly" },
        { type: "p", text: "When you contact us, submit an enquiry, request a quotation, or engage our services, we may collect:" },
        {
          type: "list",
          items: [
            "Full name and professional designation.",
            "Business email address.",
            "Telephone and mobile number.",
            "Company or firm name.",
            "Business address and country.",
            "Service requirements and project specifications.",
            "Messages, enquiries, feedback, and other correspondence.",
            "Information shared during meetings, consultations, and business discussions.",
          ],
        },
        { type: "p", text: "If you submit a project enquiry through our website, we may also collect information about your required services, project scope, deliverables, technical requirements, and expected timelines." },
        { type: "h3", text: "2.2 Project and Technical Information" },
        { type: "p", text: "As part of our BIM, CAD, Scan-to-BIM, engineering, and architectural production services, clients may voluntarily provide project-related information and technical files, including:" },
        {
          type: "list",
          items: [
            "Architectural, structural, and MEP drawings.",
            "CAD files and Revit models.",
            "Point cloud data and scan information.",
            "Construction documentation and design specifications.",
            "Project photographs, site information, and references.",
            "Building layouts, elevations, sections, and details.",
            "Other technical documents and project-related materials.",
          ],
        },
        { type: "p", text: "Such information may contain confidential business information or personal information relating to identifiable individuals." },
        { type: "p", text: "We process project information only for legitimate business purposes, including evaluating requirements, preparing quotations, executing contracted services, coordinating deliverables, and providing client support." },
        { type: "h3", text: "2.3 Information Collected Automatically" },
        { type: "p", text: "When you visit our website, certain technical information may be collected automatically, including:" },
        {
          type: "list",
          items: [
            "Internet Protocol (IP) address.",
            "Browser type and version.",
            "Device type and operating system.",
            "Website pages visited.",
            "Date, time, and duration of website visits.",
            "Referral sources and navigation patterns.",
            "Approximate geographic location derived from technical information.",
            "Cookie identifiers and website interaction data.",
          ],
        },
        { type: "p", text: "This information helps us understand website usage, maintain website functionality, improve user experience, and identify technical issues." },
        { type: "h3", text: "2.4 Information from Third-Party Sources" },
        { type: "p", text: "Where permitted by applicable law, we may receive business contact information from publicly available professional sources, business directories, professional networking platforms, referrals, business partners, and other legitimate sources." },
        { type: "p", text: "This information may be used for business development, professional communication, evaluating potential business relationships, and responding to relevant business opportunities." },
      ],
    },
    {
      id: "how-we-use",
      title: "How We Use Your Information",
      blocks: [
        { type: "p", text: "We collect and process personal information for specific and legitimate business purposes, including:" },
        { type: "h3", text: "3.1 Business Enquiries and Communication" },
        {
          type: "list",
          items: [
            "Responding to website enquiries and requests.",
            "Understanding your business and project requirements.",
            "Providing service information and quotations.",
            "Scheduling consultations and business meetings.",
            "Communicating project updates and relevant information.",
            "Responding to feedback and support requests.",
          ],
        },
        { type: "h3", text: "3.2 Service Delivery and Client Management" },
        {
          type: "list",
          items: [
            "Evaluating project requirements and technical specifications.",
            "Preparing and delivering BIM, CAD, architectural, engineering, and rendering services.",
            "Managing project documentation and deliverables.",
            "Coordinating with authorized project stakeholders.",
            "Maintaining client communication and service records.",
            "Managing invoicing, billing, contractual obligations, and administration.",
            "Providing revisions, technical support, and after-delivery assistance.",
          ],
        },
        { type: "h3", text: "3.3 Website Improvement and Analytics" },
        {
          type: "list",
          items: [
            "Monitoring website performance and functionality.",
            "Understanding visitor behaviour and website traffic.",
            "Identifying technical errors and usability issues.",
            "Improving website content, navigation, and service information.",
            "Evaluating the effectiveness of website campaigns.",
          ],
        },
        { type: "h3", text: "3.4 Marketing and Business Development" },
        {
          type: "list",
          items: [
            "Sharing relevant information about our services.",
            "Sending business updates, newsletters, and promotional communications where permitted.",
            "Conducting market research and business analysis.",
            "Developing professional business relationships.",
            "Promoting our services to relevant business audiences.",
          ],
        },
        { type: "note", text: "You may opt out of promotional email communications at any time by using the unsubscribe option in the email or contacting us directly." },
        { type: "h3", text: "3.5 Recruitment and Employment" },
        { type: "p", text: "If you submit an employment application or share your professional profile with us, we may process your name, contact information, resume, qualifications, employment history, skills, and other relevant application details." },
        { type: "p", text: "This information may be used to evaluate applications, communicate regarding vacancies, conduct recruitment activities, and manage employment-related processes." },
      ],
    },
    {
      id: "legal-basis",
      title: "Legal Basis for Processing Information",
      blocks: [
        { type: "p", text: "Depending on your location and the applicable privacy laws, we may process your personal information based on one or more of the following grounds:" },
        {
          type: "list",
          items: [
            { label: "Consent", text: "Where you have provided consent for a specific processing activity." },
            { label: "Contractual Necessity", text: "Where processing is required to provide requested services or fulfil contractual obligations." },
            { label: "Legitimate Business Interests", text: "Where processing is necessary for legitimate business operations, service improvement, communication, security, and business development, subject to applicable legal requirements." },
            { label: "Legal Obligations", text: "Where processing is necessary to comply with applicable laws, regulations, legal proceedings, or regulatory requirements." },
            { label: "Other Lawful Grounds", text: "Where processing is permitted under applicable privacy and data protection legislation." },
          ],
        },
        { type: "p", text: "For individuals in India, our processing practices are intended to operate in accordance with applicable provisions of the Digital Personal Data Protection Act, 2023, and the Digital Personal Data Protection Rules, 2025, as and when the relevant provisions become applicable." },
      ],
    },
    {
      id: "confidentiality",
      title: "Confidentiality of Client Information and Project Data",
      blocks: [
        { type: "p", text: "At Camellia Buildtech, confidentiality is an important part of our professional relationship with clients." },
        { type: "p", text: "We understand that architectural drawings, BIM models, construction documents, point cloud scans, engineering specifications, and related project materials may contain commercially sensitive or confidential information." },
        { type: "p", text: "Accordingly:" },
        {
          type: "list",
          items: [
            "Project information is used for the agreed business and service-delivery purposes.",
            "Access to project information is intended to be restricted to authorized personnel who require it for their assigned responsibilities.",
            "We do not intentionally publish, commercially distribute, or reuse client project files for unrelated purposes without appropriate authorization.",
            "Project information may be shared with authorized personnel and service providers where necessary to perform the agreed services.",
            "We may disclose information where required by law, legal process, or a competent regulatory authority.",
          ],
        },
        { type: "p", text: "Where a separate Non-Disclosure Agreement (NDA), confidentiality agreement, service agreement, or client contract exists, its applicable confidentiality provisions will also govern the handling of relevant project information." },
        { type: "note", text: "This section does not replace any additional contractual confidentiality commitments agreed with individual clients." },
      ],
    },
    {
      id: "disclosure",
      title: "Disclosure and Sharing of Information",
      blocks: [
        { type: "note", text: "We do not sell personal information to third parties in the ordinary course of our business." },
        { type: "p", text: "However, we may disclose or share personal information in the following circumstances:" },
        { type: "h3", text: "6.1 Authorized Service Providers" },
        { type: "p", text: "We may engage third-party service providers to support our business operations, including:" },
        {
          type: "list",
          items: [
            "Website hosting and infrastructure providers.",
            "Cloud storage and file management providers.",
            "Customer Relationship Management (CRM) systems.",
            "Business communication and email platforms.",
            "Website analytics and performance monitoring providers.",
            "Marketing and advertising service providers.",
            "IT support, cybersecurity, and technical maintenance providers.",
            "Payment, accounting, and administrative service providers.",
          ],
        },
        { type: "p", text: "Such providers may process information on our behalf and are expected to handle it in accordance with applicable contractual obligations and data protection requirements." },
        { type: "h3", text: "6.2 Business Partners and Authorized Personnel" },
        { type: "p", text: "We may share relevant information with our employees, authorized representatives, consultants, contractors, and business partners where access is necessary for legitimate business operations or the delivery of requested services." },
        { type: "h3", text: "6.3 Legal and Regulatory Requirements" },
        { type: "p", text: "We may disclose personal information when required to:" },
        {
          type: "list",
          items: [
            "Comply with applicable laws and regulations.",
            "Respond to lawful government or regulatory requests.",
            "Protect our legal rights and interests.",
            "Investigate fraud, security incidents, or unlawful activities.",
            "Enforce contractual obligations.",
            "Protect the rights, safety, and property of our clients, employees, or business.",
          ],
        },
        { type: "h3", text: "6.4 Business Transactions" },
        { type: "p", text: "If Camellia Buildtech undergoes a merger, restructuring, acquisition, business transfer, or similar corporate transaction, relevant information may be transferred as part of that transaction, subject to applicable legal and confidentiality requirements." },
      ],
    },
    {
      id: "international-transfers",
      title: "International Data Transfers",
      blocks: [
        { type: "p", text: "Camellia Buildtech operates across international business markets and maintains business presence in India, the United States, and Canada." },
        { type: "p", text: "Depending on the nature of the services and business relationship, your personal information may be accessed, processed, or stored in jurisdictions other than the country in which you reside." },
        { type: "p", text: "Such transfers may occur when:" },
        {
          type: "list",
          items: [
            "Our teams coordinate across international offices.",
            "Authorized personnel access information for project execution.",
            "Third-party service providers operate infrastructure in different countries.",
            "Business administration and client communication require international coordination.",
          ],
        },
        { type: "p", text: "We take reasonable steps to ensure that international transfers are handled in accordance with applicable data protection requirements and appropriate contractual or organizational safeguards." },
      ],
    },
    {
      id: "cookies",
      title: "Cookies and Tracking Technologies",
      blocks: [
        { type: "p", text: "Our website may use cookies and similar technologies to improve functionality, understand website traffic, remember preferences, and support marketing activities." },
        { type: "p", text: "Cookies are small text files stored on your device when you visit a website. We may use the following categories:" },
        {
          type: "list",
          items: [
            { label: "8.1 Essential Cookies", text: "These cookies are necessary for the basic functioning, security, and accessibility of our website." },
            { label: "8.2 Analytics and Performance Cookies", text: "These cookies help us understand website traffic, visitor interactions, page performance, and user behaviour so that we can improve our website." },
            { label: "8.3 Functional Cookies", text: "These cookies may remember certain preferences and settings to provide a more convenient browsing experience." },
            { label: "8.4 Marketing and Advertising Cookies", text: "Where enabled, these technologies may help us measure advertising performance, understand campaign effectiveness, and deliver relevant promotional content." },
          ],
        },
        { type: "p", text: "You can manage your cookie preferences through the Cookie Preferences option available on our website, where provided." },
        { type: "p", text: "You may also control or disable cookies through your browser settings. Please note that disabling certain cookies may affect website functionality." },
        { type: "note", text: "Where required by applicable law, we will obtain consent before placing non-essential cookies or using similar tracking technologies." },
      ],
    },
    {
      id: "data-retention",
      title: "Data Retention",
      blocks: [
        { type: "p", text: "We retain personal information only for as long as reasonably necessary to fulfil the purposes described in this Privacy Policy, subject to applicable legal, regulatory, contractual, and business requirements." },
        { type: "p", text: "Retention periods may depend on:" },
        {
          type: "list",
          items: [
            "The nature of the information collected.",
            "The purpose for which the information was collected.",
            "The duration of our business relationship.",
            "Contractual and project-related obligations.",
            "Applicable accounting, tax, and legal requirements.",
            "The resolution of disputes or legal claims.",
            "Security, audit, and recordkeeping requirements.",
          ],
        },
        { type: "p", text: "Project-related information may be retained for the period necessary to fulfil contractual obligations, maintain relevant project records, and meet applicable legal or business requirements." },
        { type: "p", text: "When information is no longer required, we will take reasonable steps to delete, anonymize, or securely dispose of it, subject to applicable legal retention obligations." },
      ],
    },
    {
      id: "information-security",
      title: "Information Security",
      blocks: [
        { type: "p", text: "We take reasonable technical, administrative, and organizational measures to protect personal information against unauthorized access, alteration, disclosure, loss, misuse, or destruction." },
        { type: "p", text: "Our security practices may include:" },
        {
          type: "list",
          items: [
            "Access restrictions based on business requirements.",
            "Confidentiality obligations for authorized personnel.",
            "Secure information handling and file-sharing practices.",
            "Password and account access controls.",
            "Appropriate technical safeguards for business systems.",
            "Internal procedures for managing project information.",
            "Periodic review of security and operational practices.",
          ],
        },
        { type: "note", text: "Although we take reasonable steps to safeguard information, no method of electronic transmission, internet communication, or digital storage can be guaranteed to be completely secure. We therefore cannot guarantee absolute security against every possible security incident." },
      ],
    },
    {
      id: "your-rights",
      title: "Your Privacy Rights",
      blocks: [
        { type: "p", text: "Depending on your location and the privacy legislation applicable to you, you may have certain rights regarding your personal information. These rights may include:" },
        {
          type: "list",
          items: [
            { label: "Right to Access", text: "Request information about the personal information we hold about you." },
            { label: "Right to Correction", text: "Request correction of inaccurate or incomplete personal information." },
            { label: "Right to Deletion", text: "Request deletion of personal information, subject to applicable legal and contractual retention requirements." },
            { label: "Right to Withdraw Consent", text: "Withdraw previously provided consent where processing is based on consent." },
            { label: "Right to Object", text: "Object to certain types of personal information processing where applicable." },
            { label: "Right to Data Portability", text: "Request a copy of your personal information in a structured and commonly used format where such a right applies." },
            { label: "Right to Opt Out", text: "Opt out of certain marketing communications or applicable targeted advertising and data-sharing activities where legally required." },
            { label: "Right to Lodge a Complaint", text: "Raise a complaint with the relevant data protection authority where permitted by applicable law." },
          ],
        },
        { type: "h3", text: "11.1 Exercising Your Rights" },
        {
          type: "list",
          items: [
            "To submit a privacy-related request, contact us using the details provided in the Contact Information section.",
            "Please include sufficient information to help us identify you and understand your request.",
            "We may request additional information to verify your identity before processing certain requests.",
            "We will review and respond to valid requests within the timeframes prescribed by applicable laws.",
            "Certain information may need to be retained where required for legal compliance, contractual obligations, dispute resolution, security, or other lawful purposes.",
          ],
        },
      ],
    },
    {
      id: "third-party-links",
      title: "Third-Party Websites and External Links",
      blocks: [
        { type: "p", text: "Our website may contain links to external websites, professional platforms, social media networks, and third-party services." },
        { type: "p", text: "These external websites operate independently and may have their own privacy policies, terms, and data collection practices." },
        { type: "p", text: "Camellia Buildtech does not control the privacy practices or content of third-party websites." },
        { type: "p", text: "We encourage visitors to review the applicable privacy policies before sharing personal information with external platforms." },
      ],
    },
    {
      id: "childrens-privacy",
      title: "Children's Privacy",
      blocks: [
        { type: "p", text: "Our website and professional services are intended primarily for businesses, organizations, and working professionals." },
        { type: "p", text: "We do not knowingly solicit personal information from children through our website for independent commercial purposes." },
        { type: "p", text: "If we become aware that personal information has been collected from a child in circumstances where such collection is not legally permitted, we will take appropriate steps in accordance with applicable laws." },
      ],
    },
    {
      id: "marketing-choices",
      title: "Marketing Communications and Your Choices",
      blocks: [
        { type: "p", text: "We may send business-related communications, service updates, newsletters, and promotional information where permitted by applicable law." },
        { type: "p", text: "You may choose to stop receiving promotional emails at any time by:" },
        {
          type: "list",
          items: [
            "Clicking the unsubscribe link included in the relevant email, where available.",
            "Contacting us directly through our official email address.",
          ],
        },
        { type: "note", text: "Please note that even if you opt out of marketing communications, we may still send necessary transactional, contractual, administrative, security-related, or service-related communications." },
      ],
    },
    {
      id: "region-specific",
      title: "Region-Specific Privacy Information",
      blocks: [
        { type: "p", text: "We aim to handle personal information in accordance with applicable privacy and data protection laws in the jurisdictions where we operate or provide services. Depending on your location, additional rights and obligations may apply." },
        { type: "h3", text: "15.1 India" },
        { type: "p", text: "For individuals in India, our privacy practices are intended to align with the Digital Personal Data Protection Act, 2023, and the Digital Personal Data Protection Rules, 2025, to the extent applicable." },
        { type: "p", text: "Individuals may exercise applicable rights relating to access, correction, erasure, withdrawal of consent, and grievance redressal through the contact details provided in this policy." },
        { type: "h3", text: "15.2 United States" },
        { type: "p", text: "Privacy laws in the United States vary by state." },
        { type: "p", text: "Where applicable, individuals may have rights to know, access, correct, delete, or opt out of certain processing activities involving their personal information." },
        { type: "p", text: "Residents of California and other states with applicable comprehensive privacy laws may exercise the rights provided under their respective legislation, subject to eligibility, verification, and applicable exceptions." },
        { type: "h3", text: "15.3 Canada" },
        { type: "p", text: "For individuals in Canada, our information-handling practices are intended to follow applicable federal and provincial privacy requirements, including the Personal Information Protection and Electronic Documents Act (PIPEDA), where applicable." },
        { type: "p", text: "Individuals may request access to their personal information, seek corrections, or raise privacy-related concerns through our designated contact channel." },
        { type: "h3", text: "15.4 European Economic Area and United Kingdom" },
        { type: "p", text: "Where applicable, we process personal information in accordance with relevant provisions of the General Data Protection Regulation (GDPR) and UK GDPR." },
        { type: "p", text: "Individuals may have additional rights, including access, rectification, erasure, restriction of processing, data portability, objection, and withdrawal of consent." },
        { type: "p", text: "Individuals may also have the right to lodge a complaint with their relevant supervisory authority." },
      ],
    },
    {
      id: "changes",
      title: "Changes to This Privacy Policy",
      blocks: [
        { type: "p", text: "Camellia Buildtech reserves the right to update or modify this Privacy Policy from time to time to reflect changes in our business operations, website functionality, technology, contractual practices, or applicable legal requirements." },
        { type: "p", text: "Any updated version will be published on this page with a revised Last Updated date." },
        { type: "p", text: "We encourage visitors and clients to review this page periodically to remain informed about how we handle personal information." },
      ],
    },
    {
      id: "contact",
      title: "Contact Information",
      blocks: [
        { type: "p", text: "If you have questions, concerns, requests, or complaints regarding this Privacy Policy or our handling of personal information, you may contact us using the following details:" },
        {
          type: "contact",
          rows: [
            { label: "Company", value: "Camellia Buildtech" },
            { label: "Website", value: "camelliabuildtech.com", href: "https://www.camelliabuildtech.com/" },
            { label: "General Contact", value: "support@camelliabuildtech.com", href: "mailto:support@camelliabuildtech.com" },
            { label: "Telephone", value: "+1 (689) 999-0047", href: "tel:+16899990047" },
            { label: "United States Office", value: "539 W. Commerce St #2580, Dallas, TX 75208, USA" },
            { label: "Canada Office", value: "6 Collanus Court, Etobicoke, ON M9W 6G5, Canada" },
            { label: "India Contact", value: "+91 98985 53689", href: "tel:+919898553689" },
            { label: "Privacy Request Subject Line", value: "Privacy Request – Camellia Buildtech" },
          ],
        },
        { type: "p", text: "We will review your request and respond in accordance with applicable legal requirements." },
      ],
    },
  ],
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <SeoJsonLd path={PATH} /> {/* SEO: schema from the admin, prints nothing while empty */}
      <LegalPage doc={privacy} />
    </>
  );
}