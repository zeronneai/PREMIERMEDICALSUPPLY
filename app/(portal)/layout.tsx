import type { Metadata } from "next";
import "../globals.css";
import { display, sans } from "@/lib/fonts";

export const metadata: Metadata = {
  title: { default: "Portal · Premier MedSource", template: "%s · Premier Portal" },
  robots: { index: false, follow: false },
};

export default function PortalRoot({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="portal bg-[#f7f2ea]">{children}</body>
    </html>
  );
}
