import { Figtree, Montserrat } from "next/font/google";
// Display: bold geometric sans, close to the "MEDSOURCE" lettering in the logo.
export const display = Montserrat({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-display-face", display: "swap" });
export const sans = Figtree({ subsets: ["latin"], variable: "--font-sans-face", display: "swap" });
