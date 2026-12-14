import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import TrackingCodes from "@/components/seo/TrackingCodes"; // ★ Admin → Tracking codes (GA, GTM, Pixel…)
import Analytics from "@/components/admin/analytics/Analytics";
 
export const metadata: Metadata = {
  // ★ OG images / canonical ke relative URLs ko full URL banata hai
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://camelliabuildtech.com"),
  title: {
    default: "Camellia Buildtech | Leading BIM & CAD Outsourcing Services",
    template: "%s | Camellia Buildtech",
  },
  description: "BIM, Scan to BIM, CAD drafting and 3D rendering services for global AEC firms.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=switzer@100,200,300,400,500,600,700,800,900&display=swap"
        />
      </head>

      <body>
        <TrackingCodes />
        <SmoothScroll />
        {children}
        <Analytics />
      </body>
    </html>
  );
}