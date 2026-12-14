import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Admin | Camellia Buildtech",
  robots: { index: false, follow: false }, // keep the admin out of Google
};

// /admin/login renders on its own; everything else goes through app/admin/(panel)/layout.tsx
export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return children;
}
