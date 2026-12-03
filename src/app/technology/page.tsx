import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroImage } from "@/components/ui/HeroImage";

export const metadata = {
  title: "Technology & Innovation",
  description:
    "The shared technology stack behind all four Ricdon divisions â€” architecture, security, AI core and data.",
};

const stack = [
  { title: "Frontend", body: "Next.js and TypeScript, Tailwind CSS, Framer Motion for interaction and motion." },
  { title: "Backend & database", body: "Supabase for content, database and authentication, with role-based access controls." },
  { title: "AI core", body: "Shared artificial intelligence orchestration and verification serving all four divisions." },
  { title: "Hosting", body: "Vercel hosting with monitoring, logging and rollback." },
  { title: "Security", body: "Role-based access, secure secrets, backups, logging and monitoring across the group." },
  { title: "Accessibility", body: "WCAG 2.2 AA targets for public and partner-facing interfaces." },
];

const layers = [
  { num: "01", name: "User Interfaces", desc: "Web applications, mobile interfaces, creator portals and dashboards." },
  { num: "02", name: "Integrated Gateway", desc: "Secure access, authentication, API management and rate limiting." },
  { num: "03", name: "Backend & Task Queue", desc: "Business logic, audio processing and asynchronous operations." },
  { num: "04", name: "Central AI Core", desc: "Artificial intelligence orchestration and verification processes." },
  { num: "05", name: "Product Engines", desc: "Ricdon AI, Ricdon Music, Ricdon Film and Ricdon Media product units." },
  { num: "06", name: "Data & Persistence", desc: "Databases, caching, financial records and content delivery infrastructure." },
];

export default function TechnologyPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-24">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Technology & Innovation</p>
            <h1 className="mt-4 max-w-4xl text-display-md font-extrabold text-balance">Shared infrastructure. One stack.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ricdon-slate text-pretty">
              The technical foundation running behind all four divisions â€” a
              six-layer architecture designed so product teams can ship fast
              without duplicating identity, data, security or AI work.
            </p>
          </div>
        </section>

        <section className="relative border-t border-black/5 py-20 md:py-24">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Stack</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">What we build with.</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {stack.map((s) => (
                <div key={s.title} className="rounded-3xl border border-black/10 p-6">
                  <h3 className="text-base font-bold">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ricdon-slate text-pretty">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative border-t border-black/5 bg-ricdon-black py-20 text-white md:py-24">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Architecture</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">Six integrated layers.</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {layers.map((l) => (
                <div key={l.num} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <p className="font-heading text-3xl font-extrabold text-ricdon-purple">{l.num}</p>
                  <h3 className="mt-3 text-base font-bold">{l.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{l.desc}</p>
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