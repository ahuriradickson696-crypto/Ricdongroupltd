import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroImage } from "@/components/ui/HeroImage";

export const metadata = {
  title: "Divisions",
  description:
    "Ricdon AI, Ricdon Music, Ricdon Film and Ricdon Media â€” four specialised product engines inside one connected group.",
};

const divisions = [
  {
    key: "ai", name: "Ricdon AI", label: "The Intelligence Core",
    summary: "Artificial intelligence solutions, SaaS products, developer APIs, content verification and enterprise deepfake detection.",
    href: "/divisions/ai", color: "bg-division-ai",
    sectors: ["Enterprise AI", "Developer APIs", "Verification", "SaaS products"],
    offerings: ["Enterprise AI solutions", "Developer APIs & SDKs", "Content & identity verification", "AI infrastructure & automation"],
  },
  {
    key: "music", name: "Ricdon Music", label: "The Audio Grid & Intellectual Property",
    summary: "Record label, artist management, music production, publishing, distribution and audio fingerprinting technology.",
    href: "/divisions/music", color: "bg-division-music",
    sectors: ["Label & artist services", "Publishing", "Audio technology", "Live events"],
    offerings: ["Record label & artist management", "Music production & publishing", "Distribution & licensing", "Audio fingerprinting engine"],
  },
  {
    key: "film", name: "Ricdon Film", label: "The Visual Production Factory",
    summary: "Feature and documentary production, commercial advertising, music videos, post-production and digital cinema.",
    href: "/divisions/film", color: "bg-division-film",
    sectors: ["Feature film", "Documentary", "Advertising", "Post-production"],
    offerings: ["Feature film production", "Documentary production", "Commercial advertising", "Post-production & digital cinema"],
  },
  {
    key: "media", name: "Ricdon Media", label: "The Traffic & Attention Vortex",
    summary: "Television broadcasting, podcast production, digital publishing, PR, social media and live event management.",
    href: "/divisions/media", color: "bg-division-media",
    sectors: ["Broadcast", "Podcast", "Digital publishing", "Live events"],
    offerings: ["Television broadcasting", "Podcast production", "Digital media publishing", "Public relations & live events"],
  },
];

const shared = [
  { title: "Shared infrastructure", body: "Every division inherits the same six-layer architecture, the same identity and access management and the same data-protection standards." },
  { title: "Independent products", body: "Each division maintains its own catalogue, roadmap and development status. Products are published only when their real status is verified." },
  { title: "One group", body: "The parent company sets operating standards, owns shared capital strategy and represents the group to enterprise clients, institutions and investors." },
];

const roadmap = [
  { horizon: "Next 6 months", items: ["Publish verified product status for all divisions", "Ship remaining core pages and legal pages", "Launch initial partnership intake"] },
  { horizon: "6â€“12 months", items: ["Expand developer APIs and SDKs", "Open music and film catalogue pilots", "Establish institutional partnership channels"] },
  { horizon: "12â€“24 months", items: ["Expand division portals with shared authentication", "Publish annual responsible-AI and data-protection review", "Strengthen international enterprise footprint"] },
];

export default function DivisionsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative pt-32 pb-16 md:pt-40 md:pb-20">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">The Divisions</p>
            <h1 className="mt-4 max-w-4xl text-display-md font-extrabold text-balance">
              Four specialised businesses. One connected vision.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ricdon-slate text-pretty">
              Each Ricdon division serves a distinct market with its own products,
              customers and operating team. All four run on shared infrastructure,
              shared standards and a shared AI core â€” coordinated by the parent company.
            </p>
          </div>
        </section>

        <section className="relative pb-24">
        <HeroImage variant="purple" />
          <div className="container-wide space-y-4">
            {divisions.map((d) => (
              <Link key={d.key} href={d.href} className={`group relative flex flex-col overflow-hidden rounded-3xl ${d.color} p-8 text-white transition-transform hover:-translate-y-0.5 md:p-12`}>
                <div className="grid gap-8 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/70">{d.label}</p>
                    <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">{d.name}</h2>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 text-pretty md:text-base">{d.summary}</p>
                    <ul className="mt-6 grid gap-2 text-sm text-white/80 sm:grid-cols-2">
                      {d.offerings.map((o) => (
                        <li key={o} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/60" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="md:col-span-5 md:text-right">
                    <div className="flex flex-wrap gap-2 md:justify-end">
                      {d.sectors.map((s) => (
                        <span key={s} className="rounded-full border border-white/20 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-white/80">{s}</span>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/80 md:justify-end">
                      Explore {d.name}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="relative border-t border-black/5 py-20">
        <HeroImage variant="purple" />
          <div className="container-wide grid gap-8 md:grid-cols-3">
            {shared.map((s) => (
              <div key={s.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">{s.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-ricdon-slate text-pretty">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="relative border-t border-black/5 py-20">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Roadmap</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">What is happening across the group.</h2>
              <p className="mt-4 text-sm leading-relaxed text-ricdon-slate text-pretty">
                Horizons rather than dates. Every item below describes work in progress,
                not delivered features.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {roadmap.map((r) => (
                <div key={r.horizon} className="rounded-3xl border border-black/10 p-8">
                  <p className="text-xs font-semibold uppercase tracking-widest text-ricdon-purple">{r.horizon}</p>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ricdon-slate">
                    {r.items.map((i) => (
                      <li key={i} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ricdon-purple" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}