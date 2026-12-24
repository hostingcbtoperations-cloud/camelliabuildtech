import type { Office } from "./types";

export const SITE_URL = "https://www.camelliabuildtech.com";

// Shown only on the pages these offices belong to.
export const offices: Office[] = [
  {
    label: "USA Office (HQ)",
    address: "539 W. Commerce St #2580, Dallas, TX 75208",
    phone: "+1 (689) 999 0047",
    country: "usa",
    state: "texas",
    city: "dallas",
  },
  {
    label: "Canada Office",
    address: "6 Collanus Court, Etobicoke, ON M9W 6G5",
    phone: "+1 (613) 978-0108",
    country: "canada",
    state: "ontario",
    city: "toronto",
  },
];

export const support = { phone: "+1 (689) 999 0047", email: "support@camelliabuildtech.com" };

// Choices in the inquiry form, same as the home page form.
export const inquiryServices = [
  "Architectural BIM & Revit Modeling",
  "Structural BIM Services",
  "MEP BIM Services",
  "Scan to BIM / Point Cloud Modeling",
  "Scan to CAD Drafting",
  "CAD Drafting Services",
  "PDF / Sketch to CAD Conversion",
  "3D Rendering Services",
  "Other / Not sure yet",
];
