import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { brand } from "@/lib/brand";
import { HeroImage } from "@/components/ui/HeroImage";

export const metadata = {
  title: "About",
  description:
    "Ricdon Group Limited is a globally positioned parent and holding company building interconnected technology and creative businesses across AI, music, film and media.",
};

const identity = [
  { label: "Legal name", value: "Ricdon Group Limited" },
  { label: "Legal structure", value: "Private company limited by shares" },
  { label: "Jurisdiction", value: "International" },
  { label: "Headquarters", value: "Global Headquarters" },
  { label: "Founder & CEO", value: "Ahurira Dickson" },
  { label: "Corporate framework", value: "Companies Act, 2012" },
  { label: "Business structure", value: "Parent and holding company" },
];

const philosophy = [
  {
    title: "One identity, four engines",
    body: "Ricdon is not a portfolio of unrelated ventures. Every division is a product engine running on the same shared infrastructure, the same identity and access controls, the same data-protection standards and the same long-term strategy set by the parent company.",
  },
  {
    title: "Built in International, designed for the world",
    body: "We are incorporated in Global Headquarters and hold ourselves to international operating standards from the first release â€” in product quality, accessibility, security, data protection and governance. Where we are still working towards a certification or standard, we say so plainly rather than displaying a badge we have not earned.",
  },
  {
    title: "Technology and culture, deliberately combined",
    body: "Artificial intelligence, music, film and media are treated as one field, not four. Cultural intelligence informs how we design AI, and AI informs how we scale creative work. Neither side is an afterthought to the other.",
  },
  {
    title: "Honest about what is live",
    body: "Every product we publish is labelled with its real status â€” Live, In Development, or Coming Soon. We do not present plans as achievements, and we do not claim certifications, registrations or partnerships before they exist.",
  },
  {
    title: "Long-horizon capital discipline",
    body: "Ricdon Group is structured for durable growth, not for short-term signals. Internal valuations, financial targets and margin figures remain confidential and are never presented on this site as achieved facts.",
  },
  {
    title: "Local roots, international standards",
    body: "Our legal home is International. Our engineering, governance and commercial standards are set to compete globally â€” with enterprises, institutions, developers and creators who expect a serious counterparty from any country.",
  },
];

const operatingModel = [
  {
    side: "Parent company (Ricdon Group Limited)",
    items: [
      "Owns shared infrastructure, the Central AI Core and the corporate brand",
      "Sets group-wide standards for security, data protection, accessibility and responsible AI",
      "Holds legal identity, corporate governance and long-term capital strategy",
      "Represents the group to enterprise clients, institutions and investors",
      "Approves which products are published as Live on this site",
    ],
  },
  {
    side: "Subsidiary divisions",
    items: [
      "Own their own product catalogue, roadmap and customer relationships",
      "Operate within group-wide standards and shared infrastructure",
      "Report product status honestly to the parent for publication",
      "Serve a distinct market: enterprise, creators, producers, broadcasters",
      "Escalate any compliance, security or governance matter to the parent",
    ],
  },
];

const divisionsAtGlance = [
  { name: "Ricdon AI", role: "Intelligence & platform", href: "/divisions/ai" },
  { name: "Ricdon Music", role: "Audio & intellectual property", href: "/divisions/music" },
  { name: "Ricdon Film", role: "Visual production & distribution", href: "/divisions/film" },
  { name: "Ricdon Media", role: "Broadcast, publishing & attention", href: "/divisions/media" },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-24">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">
              About Ricdon Group
            </p>
            <h1 className="mt-4 max-w-4xl text-display-md font-extrabold text-balance">
              The company behind the ecosystem.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ricdon-slate text-pretty">
              {brand.name} is a globally positioned parent and holding company
              building interconnected technology and creative businesses across
              artificial intelligence, music, film and media.
            </p>
          </div>
        </section>

        <section className="relative border-t border-black/5 py-20 md:py-24">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Corporate identity</p>
                <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">Verified legal information.</h2>
                <p className="mt-4 text-sm leading-relaxed text-ricdon-slate text-pretty">
                  The identity of the parent company, as registered under the laws of the International.
                </p>
              </div>
              <div className="lg:col-span-8">
                <dl className="divide-y divide-black/10 rounded-3xl border border-black/10">
                  {identity.map((row) => (
                    <div key={row.label} className="grid grid-cols-1 gap-1 px-6 py-4 sm:grid-cols-3 sm:gap-4">
                      <dt className="text-xs font-semibold uppercase tracking-widest text-ricdon-slate">{row.label}</dt>
                      <dd className="text-sm font-medium sm:col-span-2">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="relative border-t border-black/5 py-20 md:py-24">
        <HeroImage variant="purple" />
          <div className="container-wide max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Company story</p>
            <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">Founded to close a gap.</h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ricdon-slate text-pretty">
              <p>
                Ricdon Group was founded on a simple observation: the most ambitious
                technology and creative work in Africa was being delivered through
                fragmented businesses, each rebuilding the same infrastructure from
                scratch. Studios, labels, AI startups and media houses were solving
                the same platform, identity, payments and distribution problems
                independently â€” and none of them could reach global scale alone.
              </p>
              <p>
                The group was designed as an answer to that fragmentation: a single
                parent company that owns the shared infrastructure, the shared AI
                core and the shared operating standards â€” while each division
                focuses on its own market, its own product catalogue and its own
                customer relationships.
              </p>
              <p>
                Today Ricdon Group operates from Global Headquarters with an explicit
                international mandate. Our divisions serve enterprise clients,
                developers, artists, filmmakers, broadcasters and institutional
                partners â€” and every product we ship is expected to meet the bar of
                a global market, not a local one.
              </p>
              <p>
                We have deliberately chosen a slower, more honest path than many
                peers: we publish only what we can defend, we label every product
                with its real status, and we keep internal financial targets and
                corporate mechanisms out of public view. That discipline is part of
                why the group is built to last.
              </p>
            </div>
          </div>
        </section>

        <section className="relative border-t border-black/5 py-20 md:py-24">
        <HeroImage variant="purple" />
          <div className="container-wide grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-black/10 p-8 md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Mission</p>
              <p className="mt-4 text-xl font-medium leading-snug text-balance md:text-2xl">
                To develop world-class artificial intelligence products and services
                for the global market, integrating advanced technology with cultural
                intelligence to foster economic growth, innovation and creative
                expression.
              </p>
            </div>
            <div className="rounded-3xl bg-ricdon-purple p-8 text-white md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Vision</p>
              <p className="mt-4 text-xl font-medium leading-snug text-balance md:text-2xl">
                To become a leading global AI company, making artificial intelligence
                accessible, profitable and transformative for businesses, artists and
                institutions worldwide.
              </p>
            </div>
          </div>
        </section>

        <section className="relative border-t border-black/5 py-20 md:py-24">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Corporate philosophy</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">What makes Ricdon different.</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {philosophy.map((d) => (
                <div key={d.title} className="rounded-3xl border border-black/10 p-8">
                  <h3 className="text-lg font-bold">{d.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ricdon-slate text-pretty">{d.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative border-t border-black/5 py-20 md:py-24">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Operating model</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">How the group runs.</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {operatingModel.map((m) => (
                <div key={m.side} className="rounded-3xl border border-black/10 p-8">
                  <h3 className="text-lg font-bold">{m.side}</h3>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ricdon-slate">
                    {m.items.map((i) => (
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

        <section className="relative border-t border-black/5 py-20 md:py-24">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">The divisions</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">Four specialised engines.</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {divisionsAtGlance.map((d) => (
                <a key={d.name} href={d.href} className="rounded-2xl border border-black/10 p-6 transition hover:border-ricdon-purple">
                  <p className="text-sm font-bold">{d.name}</p>
                  <p className="mt-1 text-xs text-ricdon-slate">{d.role}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="relative border-t border-black/5 py-20 md:py-24">
        <HeroImage variant="purple" />
          <div className="container-wide max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Leadership</p>
            <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">Founder & Executive.</h2>
            <div className="mt-6 rounded-3xl border border-black/10 p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-ricdon-purple font-heading text-2xl font-extrabold text-white">
                  AD
                </div>
                <div>
                  <p className="text-lg font-bold">{brand.legal.founder}</p>
                  <p className="text-sm text-ricdon-slate">Founder & Chief Executive Officer</p>
                </div>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-ricdon-slate text-pretty">
                Board composition and additional leadership details are subject to
                approval for public disclosure. Verified disclosures will be
                published here rather than inferred.
              </p>
            </div>
          </div>
        </section>

        <section className="relative border-t border-black/5 py-20 md:py-24">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <div className="rounded-[2.5rem] bg-gradient-to-br from-ricdon-purple via-[#4a2150] to-ricdon-black p-10 text-white md:p-16">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">Build with Ricdon</p>
              <h2 className="mt-4 max-w-3xl text-display-md font-extrabold text-balance">Work with the group.</h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
                For enterprise enquiries, technology partnerships, creative collaborations
                and institutional investment discussions.
              </p>
              <div className="mt-10">
                <a href="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ricdon-black transition hover:bg-white/90">
                  Start a Conversation â†’
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}