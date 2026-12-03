import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroImage } from "@/components/ui/HeroImage";

export const metadata = {
  title: "Contact & Partnerships",
  description:
    "Enterprise enquiries, technology partnerships, creative collaborations and institutional investment discussions with Ricdon Group Limited.",
};

const routes = [
  { label: "Enterprise", desc: "For enterprises evaluating Ricdon AI, verification or infrastructure.", cta: "Enterprise enquiry" },
  { label: "Developers", desc: "For developers seeking API access, SDKs or integration support.", cta: "Developer enquiry" },
  { label: "Artists & creators", desc: "For artists, musicians and filmmakers seeking label or production services.", cta: "Creator enquiry" },
  { label: "Broadcasters & media", desc: "For broadcasters, publishers and media partners.", cta: "Media enquiry" },
  { label: "Institutions", desc: "For institutions, universities and public bodies exploring partnerships.", cta: "Institutional enquiry" },
  { label: "Investors", desc: "For institutional investors seeking a confidential discussion.", cta: "Investor enquiry" },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-24">
        <HeroImage variant="purple" />
          <div className="container-wide">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Contact & Partnerships</p>
            <h1 className="mt-4 max-w-4xl text-display-md font-extrabold text-balance">Start a conversation.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ricdon-slate text-pretty">
              Enterprise enquiries, technology partnerships, creative collaborations
              and institutional investment discussions. Choose the route below and
              we will connect you with the right team.
            </p>
          </div>
        </section>

        <section className="relative pb-20 md:pb-24">
        <HeroImage variant="purple" />
          <div className="container-wide grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {routes.map((r) => (
              <div key={r.label} className="rounded-3xl border border-black/10 p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">{r.label}</p>
                <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">{r.desc}</p>
                <a href="mailto:hello@ricdongroup.com" className="mt-6 inline-block text-sm font-semibold text-ricdon-purple">{r.cta} â†’</a>
              </div>
            ))}
          </div>
        </section>

        <section className="relative border-t border-black/5 py-20 md:py-24">
        <HeroImage variant="purple" />
          <div className="container-wide max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Direct</p>
            <h2 className="mt-4 text-2xl font-extrabold text-balance md:text-3xl">Email and location.</h2>
            <dl className="mt-6 divide-y divide-black/10 rounded-3xl border border-black/10">
              <div className="grid grid-cols-1 gap-1 px-6 py-4 sm:grid-cols-3 sm:gap-4">
                <dt className="text-xs font-semibold uppercase tracking-widest text-ricdon-slate">General</dt>
                <dd className="text-sm font-medium sm:col-span-2">hello@ricdongroup.com</dd>
              </div>
              <div className="grid grid-cols-1 gap-1 px-6 py-4 sm:grid-cols-3 sm:gap-4">
                <dt className="text-xs font-semibold uppercase tracking-widest text-ricdon-slate">Partnerships</dt>
                <dd className="text-sm font-medium sm:col-span-2">partners@ricdongroup.com</dd>
              </div>
              <div className="grid grid-cols-1 gap-1 px-6 py-4 sm:grid-cols-3 sm:gap-4">
                <dt className="text-xs font-semibold uppercase tracking-widest text-ricdon-slate">Headquarters</dt>
                <dd className="text-sm font-medium sm:col-span-2">Global Headquarters, International</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}