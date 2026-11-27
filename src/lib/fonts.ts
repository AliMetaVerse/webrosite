import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";

// Display face for headlines; Geist for reading; Geist Mono for the small
// telemetry labels. All three are self-hosted by next/font at build time.
export const display = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

export const sans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

// Only used for small labels below the fold of attention — not worth a preload.
export const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const fontVariables = `${display.variable} ${sans.variable} ${mono.variable}`;
