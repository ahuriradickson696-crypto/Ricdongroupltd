import type { Metadata } from "next";
import { Manrope, DM_Sans } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ricdon Group Limited â€” Intelligence. Creativity. Infrastructure.",
    template: "%s Â· Ricdon Group",
  },
  description:
    "Ricdon Group Limited is a globally positioned parent and holding company developing interconnected technology and creative businesses across artificial intelligence, music, film and media.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${dmSans.variable}`}>
      <body>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ricdon-purple focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white">Skip to content</a>{children}</body>
    </html>
  );
}
