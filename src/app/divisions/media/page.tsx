import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { HeroImage } from "@/components/ui/HeroImage";

export const metadata = {
  title: "Ricdon Media",
  description:
    "Ricdon Media â€” television broadcasting, podcast production, digital publishing, PR, social media and live event management.",
};

const services = [
  { title: "Television broadcasting", body: "Broadcast content, programme development and channel operations for partner networks." },
  { title: "Podcast production", body: "End-to-end podcast production, from concept and recording to distribution and promotion." },
  { title: "Digital media publishing", body: "Publishing and syndication of editorial and video content across digital platforms." },
  { title: "Social media management", body: "Managed social media for brands and institutions, with clear reporting and standards." },
  { title: "Public relations", body: "PR strategy and execution for enterprises, public figures and institutions." },
  { title: "Community publishing platforms", body: "Community-focused publishing platforms for partner organisations and creators." },
  { title: "Live event management", body: "Planning, production and delivery of live events for brands and institutions." },
  { title: "Fashion & entertainment events", body: "Event production for fashion, entertainment and culture clients." },
];

const products = [
  { name: "Digital Publishing Platform", status: "In Development" as const, desc: "A shared digital publishing platform for Ricdon Media brands and partners." },
  { name: "Broadcast Analytics Console", status: "Coming Soon" as const, desc: "Analytics for partner broadcasters and internal programme teams." },
];

export default function MediaPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative bg-division-media pt-32 pb-20 text-white md:pt-40 md:pb-24">
        <HeroImage variant="amber" />
          <div className="container-wide">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">Ricdon Media</p>
            <h1 className="mt-4 max-w-4xl text-display-md font-extrabold text-balance">The Traffic & Attention Vortex.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90 text-pretty">
              The division of Ricdon Group responsible for broadcast, podcast, digital
              publishing, PR and live events â€” where the group's content reaches
              audiences and where partners reach the group.
            </p>
          </div>
        </section>

        <section className="relative py-20 md:py-24">
        <HeroImage variant="amber" />
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Services</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">What Ricdon Media delivers.</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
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
        <HeroImage variant="amber" />
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Products</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">Publishing & analytics.</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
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
      </main>
      <Footer />
    </>
  );
}