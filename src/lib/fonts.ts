import { Alexandria, Manrope } from "next/font/google";

export const arabicFont = Alexandria({
  weight: "variable",
  subsets: ["arabic"],
  display: "swap",
  variable: "--font-alexandria",
  fallback: ["Tahoma", "Arial", "sans-serif"],
});

export const englishFont = Manrope({
  weight: "variable",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});
