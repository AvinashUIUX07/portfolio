import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { profile } from "./content";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: profile.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Some browsers (Chrome on iPhone, extensions) add their own attributes to <html> before React loads.
    // This ignores that mismatch on this one tag only; everything inside is still checked.
    <html lang="en" className={manrope.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
