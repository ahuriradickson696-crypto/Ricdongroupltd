import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroImage } from "@/components/ui/HeroImage";

export const metadata = {
  title: "Ecosystem",
  description:
    "The six-layer architecture connecting Ricdon AI, Ricdon Music, Ricdon Film and Ricdon Media through shared infrastructure.",
};

const layers = [
  { num: "01", name: "User Interfaces", desc: "Web applications, mobile interfaces, creator portals and dashboards â€” the surfaces where customers, creators and partners interact with Ricdon.", uses: "All divisions" },
  { num: "02", name: "Integrated Gateway", desc: "Secure access, authentication, API management and rate limiting â€” a single entry point for every request that reaches Ricdon.", uses: "All divisions" },
  { num: "03", name: "Backend & Task Queue", desc: "Business logic, audio processing and asynchronous operations â€” where long-running or compute-intensive work is scheduled and executed.", uses: "All divisions" },
  { num: "04", name: "Central AI Core", desc: "Artificial intelligence orchestration and verification processes â€” the shared intelligence layer that powers every division.", uses: "All divisions" },
  { num: "05", name: "Product Engines", desc: "Ricdon AI, Ricdon Music, Ricdon Film and Ricdon Media â€” the four specialised product units, each with its own catalogue and roadmap.", uses: "Division-specific" },
  { num: "06", name: "Data & Persistence", desc: "Databases, caching, financial records and content delivery infrastructure â€” the durable foundation under everything else.", uses: "All divisions" },
];

const benefits = [
  { title: "Shared security", body: "Every division inherits the same authentication, authorisation and rate-limiting behaviour at layer 2. A vulnerability fixed once is fixed everywhere." },
  { title: "Shared AI", body: "The Central AI Core at layer 4 means one investment in AI orchestration and verification serves all four divisions, not four separate efforts." },
  { title: "Shared data discipline", body: "Data protection, retention and backup policies are defined once at layer 6 and applied consistently across every product." },
  { title: "Division autonomy", body: "Layer 5 belongs entirely to the divisions. Each team controls its catalogue, roadmap and customer relationships without waiting on the parent company." },
];

const connections = [
  { from: "Ricdon AI", to: "Ricdon Music", how: "Provides the AI core used by the Audio Fingerprinting Engine and Remix Sandbox." },
  { from: "Ricdon Music", to: "Ricdon Media", how: "Supplies music content, artist relationships and licensing to broadcast and podcast output." },
  { from: "Ricdon Film", to: "Ricdon Media", how: "Produces visual content that feeds digital publishing and live event programming." },
  { from: "Ricdon Media", to: "Ricdon Group", how: "Delivers the group's audience reach and partner relationships across sectors." },
];

export default function EcosystemPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-24">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Our Ecosystem</p>
            <h1 className="mt-4 max-w-4xl text-display-md font-extrabold text-balance">
              One ecosystem. Six integrated layers.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ricdon-slate text-pretty">
              A unified architecture connecting users, gateways, backend systems,
              AI orchestration, product engines and data â€” shared across all four
              divisions, so each one ships faster and safer.
            </p>
          </div>
        </section>

        <section className="relative border-t border-black/5 bg-ricdon-black py-20 text-white md:py-24">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Architecture</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">The six layers.</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {layers.map((l) => (
                <div key={l.num} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <div className="flex items-baseline justify-between">
                    <p className="font-heading text-3xl font-extrabold text-ricdon-purple">{l.num}</p>
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-white/40">{l.uses}</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold">{l.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60 text-pretty">{l.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 md:py-24">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Why it works</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">Shared where it should be. Independent where it matters.</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {benefits.map((b) => (
                <div key={b.title} className="rounded-3xl border border-black/10 p-8">
                  <h3 className="text-lg font-bold">{b.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ricdon-slate text-pretty">{b.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative border-t border-black/5 py-20 md:py-24">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">How divisions connect</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">Every division strengthens the next.</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {connections.map((c) => (
                <div key={`${c.from}-${c.to}`} className="rounded-3xl border border-black/10 p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-ricdon-purple">
                    {c.from} <span className="text-ricdon-slate">â†’</span> {c.to}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ricdon-slate text-pretty">{c.how}</p>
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