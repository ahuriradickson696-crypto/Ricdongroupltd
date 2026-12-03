import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { HeroImage } from "@/components/ui/HeroImage";

export const metadata = {
  title: "Ricdon AI",
  description:
    "Ricdon AI â€” artificial intelligence solutions, SaaS products, developer APIs, content verification and enterprise deepfake detection.",
};

const capabilities = [
  { title: "Artificial intelligence solutions", body: "Applied AI systems for enterprises that need to automate judgment, classification or generation with verifiable accuracy." },
  { title: "SaaS products", body: "Ready-to-use AI services delivered as software, available by subscription or contract." },
  { title: "Developer APIs and building blocks", body: "Documented APIs and SDKs so engineering teams can embed Ricdon capabilities into their own products." },
  { title: "Content and identity verification", body: "Detection and attestation tooling for media, institutions and enterprises facing synthetic-content risk." },
  { title: "Enterprise deepfake detection", body: "Specialised deepfake analysis for high-stakes content, integrated into verification workflows." },
  { title: "Cybersecurity and institutional technology", body: "Secure infrastructure and institutional-grade technology services for partners with strict requirements." },
  { title: "AI-powered infrastructure & automation", body: "Internal automation systems built on Ricdon's Central AI Core and shared product engines." },
];

const products = [
  { name: "Ricdon AI Enterprise Suite", status: "In Development" as const, desc: "A managed enterprise platform for classification, generation and verification workloads." },
  { name: "Verification API", status: "In Development" as const, desc: "Programmatic endpoint for content and identity verification workflows." },
  { name: "Developer SDK", status: "Coming Soon" as const, desc: "A typed SDK for the Ricdon developer platform, packaged for enterprise and solo developers." },
  { name: "Deepfake Detection Console", status: "In Development" as const, desc: "Reviewer console for investigating flagged media and confirming or rejecting verdicts." },
  { name: "AI Infrastructure Automation", status: "In Development" as const, desc: "Internal and partner-facing automation built on the shared Central AI Core." },
];

export default function AIPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative bg-division-ai pt-32 pb-20 text-white md:pt-40 md:pb-24">
        <HeroImage variant="black" />
          <div className="container-wide">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">Ricdon AI</p>
            <h1 className="mt-4 max-w-4xl text-display-md font-extrabold text-balance">The Intelligence Core.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 text-pretty">
              The division of Ricdon Group responsible for artificial intelligence
              products, developer infrastructure, verification technologies and the
              shared Central AI Core that serves every other division.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Enterprise AI", "Developer APIs", "Verification", "SaaS"].map((t) => (
                <span key={t} className="rounded-full border border-white/20 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-white/70">{t}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 md:py-24">
        <HeroImage variant="black" />
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Capabilities</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">What Ricdon AI does.</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((c) => (
                <div key={c.title} className="rounded-3xl border border-black/10 p-6">
                  <h3 className="text-base font-bold">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ricdon-slate text-pretty">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative border-t border-black/5 bg-black/[0.02] py-20 md:py-24">
        <HeroImage variant="black" />
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Products & status</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">Honest product status.</h2>
              <p className="mt-4 text-sm leading-relaxed text-ricdon-slate text-pretty">
                Each product below carries its real status. Products marked
                <em> Live</em> are operational. <em>In Development</em> products are
                under active build and may not yet be generally available.
                <em> Coming Soon</em> items are planned.
              </p>
            </div>
            <div className="overflow-hidden rounded-3xl border border-black/10 bg-white">
              <div className="grid grid-cols-12 border-b border-black/10 bg-black/[0.02] px-6 py-3 text-[10px] font-semibold uppercase tracking-widest text-ricdon-slate">
                <div className="col-span-6">Product</div>
                <div className="col-span-3">Description</div>
                <div className="col-span-3 text-right">Status</div>
              </div>
              {products.map((p) => (
                <div key={p.name} className="grid grid-cols-12 items-start gap-2 border-b border-black/5 px-6 py-5 last:border-0">
                  <div className="col-span-6 text-sm font-semibold">{p.name}</div>
                  <div className="col-span-3 text-xs leading-relaxed text-ricdon-slate">{p.desc}</div>
                  <div className="col-span-3 text-right"><StatusBadge status={p.status} /></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20 md:py-24">
        <HeroImage variant="black" />
          <div className="container-wide grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-black/10 p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Enterprise</p>
              <h3 className="mt-3 text-lg font-bold">For enterprises</h3>
              <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">Managed deployment of Ricdon AI for enterprise workflows, with security, review and integration support.</p>
              <a href="/contact" className="mt-6 inline-block text-sm font-semibold text-ricdon-purple">Talk to the AI team â†’</a>
            </div>
            <div className="rounded-3xl border border-black/10 p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Developers</p>
              <h3 className="mt-3 text-lg font-bold">For developers</h3>
              <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">APIs, SDKs and documentation to embed Ricdon AI into your own product. Early access by application.</p>
              <a href="/contact" className="mt-6 inline-block text-sm font-semibold text-ricdon-purple">Request developer access â†’</a>
            </div>
            <div className="rounded-3xl border border-black/10 p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Partners</p>
              <h3 className="mt-3 text-lg font-bold">For institutions</h3>
              <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">Verification, deepfake detection and institutional technology for high-trust environments.</p>
              <a href="/contact" className="mt-6 inline-block text-sm font-semibold text-ricdon-purple">Discuss a partnership â†’</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}