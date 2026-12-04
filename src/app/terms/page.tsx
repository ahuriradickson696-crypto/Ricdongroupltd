import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Terms of Service",
  description: "Terms governing use of the Ricdon Group Limited website.",
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="container-narrow">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Legal</p>
            <h1 className="mt-4 text-display-md font-extrabold text-balance">Terms of Service</h1>
            <p className="mt-4 text-sm text-ricdon-slate">Last updated: 3 December 2026</p>
          </div>
        </section>
        <section className="pb-24">
          <div className="container-narrow">
            <h2 className="mt-8 text-xl font-bold">1. Acceptance</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">By accessing this website, you agree to these Terms. If you do not agree, please do not use the site.</p>

            <h2 className="mt-8 text-xl font-bold">2. Permitted use</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">You may browse the site and contact us. You must not: attempt to gain unauthorised access, scrape content in bulk, use the site unlawfully, or interfere with security features.</p>

            <h2 className="mt-8 text-xl font-bold">3. Intellectual property</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">All content, trademarks, logos and materials on this site are the property of Ricdon Group Limited or its licensors. See our Intellectual Property page for details.</p>

            <h2 className="mt-8 text-xl font-bold">4. Disclaimers</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">The website is provided "as is". We do not warrant that it will be uninterrupted, error-free or free of harmful components. Product descriptions and statuses on this site reflect the position at the time of publication.</p>

            <h2 className="mt-8 text-xl font-bold">5. Limitation of liability</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">To the extent permitted by law, Ricdon Group Limited will not be liable for indirect, incidental or consequential loss arising from use of the site.</p>

            <h2 className="mt-8 text-xl font-bold">6. Governing law</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">These Terms are governed by the laws applicable to Ricdon Group Limited's registered jurisdiction. Disputes will be resolved by the competent courts of that jurisdiction.</p>

            <h2 className="mt-8 text-xl font-bold">7. Changes</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">We may update these Terms. Continued use after changes constitutes acceptance.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}