import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { HeroImage } from "@/components/ui/HeroImage";

export const metadata = {
  title: "Ricdon Film",
  description:
    "Ricdon Film â€” feature and documentary production, commercial advertising, music videos, post-production and digital cinema.",
};

const services = [
  { title: "Feature film production", body: "End-to-end production of narrative features, from development through to delivery." },
  { title: "Documentary production", body: "Long-form and short-form documentary work, including research, field production and edit." },
  { title: "Commercial advertising", body: "Brand films, advertising spots and campaign content for agencies, enterprises and institutions." },
  { title: "Music video production", body: "Music videos produced in-house or in partnership with Ricdon Music." },
  { title: "Post-production & editing", body: "Editing, colour, sound and delivery services for internal and external productions." },
  { title: "AI-assisted rendering", body: "Use of AI-assisted tools for rendering, cleanup and post-production acceleration, clearly scoped per project." },
];

const products = [
  { name: "Digital Theatre", status: "Coming Soon" as const, desc: "A curated digital cinema channel for Ricdon Film productions and partner titles." },
  { name: "Pay-per-view & TVOD", status: "Coming Soon" as const, desc: "Transactional video on demand for Ricdon Film releases, with rights-holder controls." },
  { name: "AI-assisted Rendering Suite", status: "In Development" as const, desc: "Internal rendering toolkit for accelerating post-production workloads." },
];

export default function FilmPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative bg-division-film pt-32 pb-20 text-white md:pt-40 md:pb-24">
        <HeroImage variant="rose" />
          <div className="container-wide">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Ricdon Film</p>
            <h1 className="mt-4 max-w-4xl text-display-md font-extrabold text-balance">The Visual Production Factory.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 text-pretty">
              The division of Ricdon Group responsible for film, documentary, advertising
              and post-production â€” with a clear path toward digital cinema and
              transactional distribution.
            </p>
          </div>
        </section>

        <section className="relative py-20 md:py-24">
        <HeroImage variant="rose" />
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Services</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">What Ricdon Film produces.</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <div key={s.title} className="rounded-3xl border border-black/10 p-6">
                  <h3 className="text-base font-bold">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ricdon-slate text-pretty">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative border-t border-black/5 bg-black/[0.02] py-20 md:py-24">
        <HeroImage variant="rose" />
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Digital products</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">What is coming.</h2>
              <p className="mt-4 text-sm leading-relaxed text-ricdon-slate text-pretty">
                Digital distribution products for Ricdon Film. Service work is
                available today; the products below are labelled with real status.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {products.map((p) => (
                <div key={p.name} className="rounded-3xl border border-black/10 bg-white p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-base font-bold">{p.name}</h3>
                    <StatusBadge status={p.status} />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ricdon-slate text-pretty">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 md:py-24">
        <HeroImage variant="rose" />
          <div className="container-wide">
            <div className="rounded-3xl border border-dashed border-black/20 bg-black/[0.02] p-10 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-slate">Portfolio</p>
              <h2 className="mt-4 text-xl font-bold">Cinematic portfolio launching as productions complete.</h2>
              <p className="mt-3 mx-auto max-w-xl text-sm leading-relaxed text-ricdon-slate text-pretty">
                Ricdon Film publishes only completed, verified productions here. Once
                real work is ready to display, this area will become a cinematic
                gallery of films, commercials and partner productions.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}