import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { HeroImage } from "@/components/ui/HeroImage";

export const metadata = {
  title: "Ricdon Music",
  description:
    "Ricdon Music â€” record label, artist management, music production, publishing, distribution and audio fingerprinting technology.",
};

const services = [
  { title: "Record label & artist management", body: "Signing, development, release planning and long-term career management for artists." },
  { title: "Music production & publishing", body: "Studio production, songwriting support and publishing administration." },
  { title: "Distribution & licensing", body: "Digital distribution and licensing across streaming, broadcast and sync." },
  { title: "Live events & promotion", body: "Artist showcases, tours and promotional events across East Africa and beyond." },
];

const engines = [
  { name: "Audio Fingerprinting Engine", status: "In Development" as const, desc: "Acoustic fingerprinting to identify recordings across catalogues, broadcasts and user uploads." },
  { name: "Generative AI Remix Sandbox", status: "Coming Soon" as const, desc: "Controlled environment for generative remixes with consent and rights safeguards." },
  { name: "Superfan Marketplace", status: "Coming Soon" as const, desc: "Direct fan-to-artist marketplace for premium releases, experiences and merchandise." },
  { name: "B2B Venue Analytics", status: "Coming Soon" as const, desc: "Usage and performance analytics for venues, broadcasters and event operators." },
];

export default function MusicPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative bg-division-music pt-32 pb-20 text-white md:pt-40 md:pb-24">
        <HeroImage variant="olive" />
          <div className="container-wide">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Ricdon Music</p>
            <h1 className="mt-4 max-w-4xl text-display-md font-extrabold text-balance">The Audio Grid & Intellectual Property.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 text-pretty">
              The division of Ricdon Group responsible for recorded music, publishing,
              artist development and audio technology â€” from label services to
              fingerprinting and analytics.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Label services", "Publishing", "Audio technology", "Live events"].map((t) => (
                <span key={t} className="rounded-full border border-white/25 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-white/80">{t}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 md:py-24">
        <HeroImage variant="olive" />
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Services</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">What Ricdon Music does.</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {services.map((s) => (
                <div key={s.title} className="rounded-3xl border border-black/10 p-8">
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ricdon-slate text-pretty">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative border-t border-black/5 bg-black/[0.02] py-20 md:py-24">
        <HeroImage variant="olive" />
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Product engines</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">Four technology engines.</h2>
              <p className="mt-4 text-sm leading-relaxed text-ricdon-slate text-pretty">
                Each engine below is labelled with its real status. Products are not
                marked Live until they are operational and verified.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {engines.map((e) => (
                <div key={e.name} className="rounded-3xl border border-black/10 bg-white p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-base font-bold">{e.name}</h3>
                    <StatusBadge status={e.status} />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ricdon-slate text-pretty">{e.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 md:py-24">
        <HeroImage variant="olive" />
          <div className="container-wide grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-black/10 p-8">
              <h3 className="text-lg font-bold">Artists</h3>
              <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">For artists interested in label services, management or distribution with Ricdon Music.</p>
              <a href="/contact" className="mt-6 inline-block text-sm font-semibold text-division-music">Submit your work â†’</a>
            </div>
            <div className="rounded-3xl border border-black/10 p-8">
              <h3 className="text-lg font-bold">Rights holders</h3>
              <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">For labels, publishers and rights holders seeking distribution, licensing or fingerprinting.</p>
              <a href="/contact" className="mt-6 inline-block text-sm font-semibold text-division-music">Discuss licensing â†’</a>
            </div>
            <div className="rounded-3xl border border-black/10 p-8">
              <h3 className="text-lg font-bold">Partners</h3>
              <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">For venues, broadcasters and platforms interested in analytics and integration partnerships.</p>
              <a href="/contact" className="mt-6 inline-block text-sm font-semibold text-division-music">Partner with us â†’</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}