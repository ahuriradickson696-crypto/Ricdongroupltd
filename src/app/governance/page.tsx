import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { brand } from "@/lib/brand";
import { HeroImage } from "@/components/ui/HeroImage";

export const metadata = {
  title: "Corporate Governance",
  description:
    "Legal identity, governance principles, data protection and responsible AI commitments of Ricdon Group Limited.",
};

const identity = [
  { label: "Legal name", value: "Ricdon Group Limited" },
  { label: "Legal structure", value: "Private company limited by shares" },
  { label: "Jurisdiction", value: "International" },
  { label: "Corporate framework", value: "Companies Act, 2012" },
  { label: "Founder & CEO", value: "Ahurira Dickson" },
  { label: "Headquarters", value: "Global Headquarters" },
];

const principles = [
  { title: "Legal identity and jurisdiction", body: "Ricdon Group Limited is a private company limited by shares, incorporated in the International under the Companies Act, 2012." },
  { title: "Governance principles", body: "Group-wide governance principles apply to every division, covering decision rights, escalation paths and standards for product and data." },
  { title: "Code of conduct", body: "A written code of conduct is maintained for staff, contractors and partners covering integrity, conflicts of interest and reporting." },
  { title: "Business continuity", body: "A business continuity framework covers critical services across the group, including shared infrastructure and core AI services." },
  { title: "Data protection & privacy", body: "The group follows the International Data Protection and Privacy Act, 2019, and aligns with GDPR where the company's processing brings it within scope." },
  { title: "Responsible AI and content integrity", body: "Responsible AI commitments apply across all divisions: clear labelling of AI-generated content, human review for consequential decisions, and honest publication of product status." },
  { title: "Risk management", body: "Risk management principles cover product, security, legal, financial and reputational risk, reviewed by the parent company." },
];

const honesty = [
  "We do not display ISO certification badges or claim GDPR certification unless the relevant status is genuinely established.",
  "We label each product with its real status â€” Live, In Development, or Coming Soon.",
  "We keep internal valuations, financial targets, share-class details and internal mechanisms out of public view.",
  "Compliance actions in progress (such as registrations and legal reviews) are described as in progress, not as completed.",
];

export default function GovernancePage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-24">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Corporate Governance</p>
            <h1 className="mt-4 max-w-4xl text-display-md font-extrabold text-balance">Built for international trust.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ricdon-slate text-pretty">
              Legal identity, governance principles, data protection and responsible
              AI â€” described honestly, including what is still in progress.
            </p>
          </div>
        </section>

        <section className="relative border-t border-black/5 py-20 md:py-24">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Legal identity</p>
                <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">Registered in International.</h2>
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
          <div className="container-wide">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Principles</p>
              <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">How the group governs itself.</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {principles.map((p) => (
                <div key={p.title} className="rounded-3xl border border-black/10 p-6">
                  <h3 className="text-base font-bold">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ricdon-slate text-pretty">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative border-t border-black/5 py-20 md:py-24">
        <HeroImage variant="purple" />
          <div className="container-wide max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Public commitments</p>
            <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">What we will not claim.</h2>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-ricdon-slate">
              {honesty.map((h) => (
                <li key={h} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ricdon-purple" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="relative border-t border-black/5 py-20 md:py-24">
        <HeroImage variant="purple" />
          <div className="container-wide max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Leadership</p>
            <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">Founder & Executive.</h2>
            <div className="mt-6 rounded-3xl border border-black/10 p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-ricdon-purple font-heading text-2xl font-extrabold text-white">AD</div>
                <div>
                  <p className="text-lg font-bold">{brand.legal.founder}</p>
                  <p className="text-sm text-ricdon-slate">Founder & Chief Executive Officer</p>
                </div>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-ricdon-slate text-pretty">
                Board composition and additional leadership disclosures are subject to approval before publication.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}