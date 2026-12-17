import type { Metadata } from "next";
import GoogleIndexClient from "./GoogleIndexClient";

export const metadata: Metadata = { title: "Google Index & Rank", robots: { index: false, follow: false } };

export default function GoogleIndexPage() {
  return <GoogleIndexClient />;
}
