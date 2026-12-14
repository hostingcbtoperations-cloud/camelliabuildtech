/* ==========================================================================
   Common (default) content: Data Formats + Industries — har service page pe.
   (Before/After aur Image+Text ka default hata diya — wo sirf page ke apne content se.)
   Kisi page ka apna content ho (page.conversion etc.) to wahi dikhega,
   warna ye default. Rakho: lib/content/services/shared-sections.ts
   ========================================================================== */
import type { DataFormatsData } from "@/components/services/detail/DataFormatsTable";
import type { IndustriesData } from "@/components/services/detail/IndustriesGrid";

export const sharedSections: {
  dataFormats: DataFormatsData;
  industries: IndustriesData;
} = {
  dataFormats: {
    title: "Data Formats We Accept",
    text: "We accept virtually any source of building intelligence. If you have the data, we can convert it into a usable CAD file.",
    columns: ["Format", "Source / Description", "Compatible Scanners / Tools", "Accepted"] as [string, string, string, string],
    rows: [
      { format: "E57", source: "Point Clouds", tools: "Leica, Faro, Z+F", accepted: true },
      { format: "RCP/RCS", source: "Point Clouds", tools: "Autodesk ReCap", accepted: true },
      { format: "LAS/LAZ", source: "LiDAR Data", tools: "Aerial & Terrestrial", accepted: true },
      { format: "PTX", source: "Point Clouds", tools: "Leica Scanners", accepted: true },
      { format: "DWG/DXF", source: "CAD Files", tools: "Legacy Drawings", accepted: true },
      { format: "PDF/JPG", source: "Scanned Plans", tools: "Blueprints & Sketches", accepted: true },
      { format: "Redline Markups", source: "Physical Notes", tools: "Field Surveys", accepted: true },
    ],
  },

  industries: {
    title: "Industries We Serve",
    text: "From historic landmarks to high-tech manufacturing, our CAD solutions are built for every built environment.",
    items: [
      { title: "Commercial & Office", image: "https://picsum.photos/seed/ind-commercial/800/1000" },
      { title: "Industrial & Manufacturing", image: "https://picsum.photos/seed/ind-industrial/800/1000" },
      { title: "Heritage & Historic Restoration", image: "https://picsum.photos/seed/ind-heritage/800/1000" },
      { title: "Healthcare & Hospitals", image: "https://picsum.photos/seed/ind-healthcare/800/1000" },
      { title: "Infrastructure & Transportation", image: "https://picsum.photos/seed/ind-infra/800/1000" },
      { title: "Education & Institutional", image: "https://picsum.photos/seed/ind-education/800/1000" },
    ],
  },
};