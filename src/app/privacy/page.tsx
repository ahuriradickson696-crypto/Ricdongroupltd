import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Privacy Policy",
  description: "How Ricdon Group Limited collects, uses, protects and retains personal information.",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="container-narrow">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Legal</p>
            <h1 className="mt-4 text-display-md font-extrabold text-balance">Privacy Policy</h1>
            <p className="mt-4 text-sm text-ricdon-slate">Last updated: 3 December 2026</p>
          </div>
        </section>
        <section className="pb-24">
          <div className="container-narrow prose prose-lg max-w-none">
            <h2 className="mt-8 text-xl font-bold">1. Who we are</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">Ricdon Group Limited ("Ricdon", "we", "us") operates this website. Our registered office is available on request through the contact page. For privacy matters, write to privacy@ricdongroup.com.</p>

            <h2 className="mt-8 text-xl font-bold">2. What we collect</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">We collect: (a) information you provide through contact and partnership forms; (b) technical information such as IP address, browser type and device when you visit; (c) analytics data about page views and referral sources.</p>

            <h2 className="mt-8 text-xl font-bold">3. Legal bases</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">We process personal data on the basis of: your consent; performance of a contract with you; our legitimate interest in operating and improving the website; and compliance with legal obligations to which we are subject.</p>

            <h2 className="mt-8 text-xl font-bold">4. Your rights</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">Subject to applicable law, you have the right to: access, correct or delete your data; object to or restrict processing; data portability; withdraw consent; and lodge a complaint with your supervisory authority. We honour these rights under the Uganda Data Protection and Privacy Act, 2019 and, where applicable, the EU General Data Protection Regulation (GDPR).</p>

            <h2 className="mt-8 text-xl font-bold">5. Retention</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">We retain personal data only as long as necessary for the purpose collected, or as required by law. Enquiry records are retained for up to 24 months.</p>

            <h2 className="mt-8 text-xl font-bold">6. International transfers</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">Where we transfer data outside your jurisdiction, we use appropriate safeguards, including standard contractual clauses where required.</p>

            <h2 className="mt-8 text-xl font-bold">7. Contact</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">Privacy enquiries: privacy@ricdongroup.com. Complaints: complaints@ricdongroup.com.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}