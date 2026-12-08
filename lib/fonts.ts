import { Cormorant_Garamond, Figtree } from "next/font/google";
export const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-display-face", display: "swap" });
export const sans = Figtree({ subsets: ["latin"], variable: "--font-sans-face", display: "swap" });
