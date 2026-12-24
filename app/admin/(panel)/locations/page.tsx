import type { Metadata } from "next";
import LocationsAdmin from "./LocationsAdmin";

export const metadata: Metadata = {
  title: "Locations | Admin",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <LocationsAdmin />;
}
