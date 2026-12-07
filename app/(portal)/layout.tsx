import type { Metadata } from "next";
import "../globals.css";
import { fraunces, figtree } from "@/lib/fonts";

export const metadata: Metadata = {
  title: { default: "Portal · Premier Medical Supply", template: "%s · PMS Portal" },
  robots: { index: false, follow: false },
};

export default function PortalRoot({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${figtree.variable}`}>
      <body className="bg-[#f6f4f0]">{children}</body>
    </html>
  );
}
