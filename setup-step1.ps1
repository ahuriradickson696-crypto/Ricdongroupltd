# setup-step1.ps1 — Ricdon Group foundation files
$ErrorActionPreference = "Stop"

@"
@import "tailwindcss";

@theme {
  --color-ricdon-purple: #6c3473;
  --color-ricdon-black: #111111;
  --color-ricdon-white: #ffffff;
  --color-ricdon-slate: #6e6e6e;

  --color-division-ai: #111111;
  --color-division-music: #6b7f3a;
  --color-division-film: #b0304a;
  --color-division-media: #d9822b;

  --font-heading: var(--font-manrope), system-ui, sans-serif;
  --font-body: var(--font-dm-sans), system-ui, sans-serif;
}

@layer base {
  html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
  }
  body {
    background-color: #ffffff;
    color: #111111;
    font-family: var(--font-body);
  }
  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-heading);
    letter-spacing: -0.02em;
  }
  ::selection {
    background-color: rgba(108, 52, 115, 0.2);
  }
}

@layer utilities {
  .text-balance { text-wrap: balance; }
  .text-pretty { text-wrap: pretty; }

  .container-wide {
    width: 100%;
    max-width: 80rem;
    margin-inline: auto;
    padding-inline: 1.5rem;
  }
  @media (min-width: 768px) {
    .container-wide { padding-inline: 2.5rem; }
  }
  @media (min-width: 1024px) {
    .container-wide { padding-inline: 4rem; }
  }

  .container-narrow {
    width: 100%;
    max-width: 48rem;
    margin-inline: auto;
    padding-inline: 1.5rem;
  }

  .text-display-xl {
    font-size: clamp(3rem, 8vw, 7rem);
    line-height: 0.95;
    letter-spacing: -0.03em;
  }
  .text-display-lg {
    font-size: clamp(2.5rem, 6vw, 5rem);
    line-height: 1;
    letter-spacing: -0.02em;
  }
  .text-display-md {
    font-size: clamp(2rem, 4vw, 3.5rem);
    line-height: 1.05;
    letter-spacing: -0.02em;
  }
}
"@ | Set-Content -Path "src\app\globals.css" -Encoding UTF8

@"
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
    default: "Ricdon Group Limited — Intelligence. Creativity. Infrastructure.",
    template: "%s · Ricdon Group",
  },
  description:
    "Ricdon Group Limited is a Uganda-incorporated parent and holding company developing interconnected technology and creative businesses across artificial intelligence, music, film and media.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
"@ | Set-Content -Path "src\app\layout.tsx" -Encoding UTF8

New-Item -ItemType Directory -Force -Path "src\lib" | Out-Null
@"
export const brand = {
  name: "Ricdon Group Limited",
  shortName: "Ricdon Group",
  tagline: "Intelligence. Creativity. Infrastructure.",
  location: "Kampala, Uganda",
  legal: {
    name: "Ricdon Group Limited",
    structure: "Private company limited by shares",
    jurisdiction: "Republic of Uganda",
    framework: "Companies Act, 2012",
    founder: "Ahurira Dickson",
  },
} as const;

export type DivisionKey = "ai" | "music" | "film" | "media";
"@ | Set-Content -Path "src\lib\brand.ts" -Encoding UTF8

@"
export const mainNav = [
  { label: "About", href: "/about" },
  { label: "Ecosystem", href: "/ecosystem" },
  { label: "Divisions", href: "/divisions" },
  { label: "Technology", href: "/technology" },
  { label: "Governance", href: "/governance" },
  { label: "Contact", href: "/contact" },
] as const;

export const divisionNav = [
  { label: "Ricdon AI", href: "/divisions/ai", key: "ai" as const },
  { label: "Ricdon Music", href: "/divisions/music", key: "music" as const },
  { label: "Ricdon Film", href: "/divisions/film", key: "film" as const },
  { label: "Ricdon Media", href: "/divisions/media", key: "media" as const },
];
"@ | Set-Content -Path "src\lib\navigation.ts" -Encoding UTF8

@"
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
"@ | Set-Content -Path "src\lib\utils.ts" -Encoding UTF8

New-Item -ItemType Directory -Force -Path "src\components\brand" | Out-Null
@"
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "full" | "mark";
  className?: string;
  href?: string;
}

export function Logo({ variant = "full", className, href = "/" }: LogoProps) {
  const content = (
    <div className={cn("flex items-center gap-3", className)}>
      <ButterflyMark className="h-9 w-9 text-ricdon-purple" />
      {variant === "full" && (
        <div className="flex flex-col leading-none">
          <span className="font-heading text-lg font-extrabold tracking-tight">
            RICDON GROUP
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-ricdon-slate">
            Limited · Uganda
          </span>
        </div>
      )}
    </div>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}

function ButterflyMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden>
      <path d="M20 20C20 20 8 8 6 14c-2 6 8 10 14 6z" fill="currentColor" opacity="0.9" />
      <path d="M20 20C20 20 32 8 34 14c2 6-8 10-14 6z" fill="currentColor" opacity="0.9" />
      <path d="M20 20C20 20 10 30 12 33c2 3 8-4 8-13z" fill="currentColor" opacity="0.6" />
      <path d="M20 20C20 20 30 30 28 33c-2 3-8-4-8-13z" fill="currentColor" opacity="0.6" />
      <rect x="19" y="12" width="2" height="16" rx="1" fill="currentColor" />
    </svg>
  );
}
"@ | Set-Content -Path "src\components\brand\Logo.tsx" -Encoding UTF8

New-Item -ItemType Directory -Force -Path "src\components\layout" | Out-Null
@"
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { mainNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-black/5 bg-white/80 backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="container-wide flex h-20 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ricdon-slate transition hover:text-ricdon-black"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="rounded-full bg-ricdon-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ricdon-purple"
          >
            Partner With Ricdon
          </Link>
        </div>

        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-black/5 bg-white lg:hidden">
          <nav className="container-wide flex flex-col gap-1 py-4">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium hover:bg-black/5"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-ricdon-black px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Partner With Ricdon
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
"@ | Set-Content -Path "src\components\layout\Header.tsx" -Encoding UTF8

@"
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { mainNav, divisionNav } from "@/lib/navigation";
import { brand } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-ricdon-black text-white">
      <div className="container-wide py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="[&_span]:text-white [&_span:last-child]:text-white/50">
              <Logo />
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">
              {brand.tagline} Building connected technology and creative platforms
              for a global economy.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/40">
              Group
            </h4>
            <ul className="space-y-3 text-sm">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/70 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/40">
              Divisions
            </h4>
            <ul className="space-y-3 text-sm">
              {divisionNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/70 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/40">
              Legal
            </h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>Privacy Policy</li>
              <li>Cookie Policy</li>
              <li>Terms of Service</li>
              <li>Intellectual Property</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {brand.legal.name}. All rights reserved.</p>
          <p>{brand.legal.structure} · {brand.legal.jurisdiction}</p>
        </div>
      </div>
    </footer>
  );
}
"@ | Set-Content -Path "src\components\layout\Footer.tsx" -Encoding UTF8

@"
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { brand } from "@/lib/brand";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex min-h-screen flex-col items-center justify-center px-6 pt-20 text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">
          A Global Technology & Creative Group
        </p>
        <h1 className="max-w-4xl text-display-lg font-extrabold text-balance">
          Intelligence. Creativity. Infrastructure.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ricdon-slate text-pretty">
          {brand.name} builds interconnected technology and creative platforms
          across artificial intelligence, music, film and media.
        </p>
      </main>
      <Footer />
    </>
  );
}
"@ | Set-Content -Path "src\app\page.tsx" -Encoding UTF8

Write-Host "All 9 files written successfully." -ForegroundColor Green
