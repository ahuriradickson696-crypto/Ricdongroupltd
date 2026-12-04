import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Cookie Policy",
  description: "How Ricdon Group Limited uses cookies and similar technologies.",
};

export default function CookiesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="container-narrow">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Legal</p>
            <h1 className="mt-4 text-display-md font-extrabold text-balance">Cookie Policy</h1>
            <p className="mt-4 text-sm text-ricdon-slate">Last updated: 3 December 2026</p>
          </div>
        </section>
        <section className="pb-24">
          <div className="container-narrow">
            <h2 className="mt-8 text-xl font-bold">What are cookies</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">Cookies are small text files stored on your device when you visit a website. They help sites remember preferences, measure performance and improve the experience.</p>

            <h2 className="mt-8 text-xl font-bold">Cookies we use</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ricdon-slate">
              <li><strong>Essential cookies</strong> — required for the site to function (session management, security). Cannot be disabled.</li>
              <li><strong>Analytics cookies</strong> — measure page views and traffic sources so we can improve content. These are only set after you consent.</li>
              <li><strong>Preference cookies</strong> — remember choices like language or display settings.</li>
            </ul>

            <h2 className="mt-8 text-xl font-bold">Managing cookies</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">You can block or delete cookies through your browser settings. Blocking essential cookies may affect site functionality.</p>

            <h2 className="mt-8 text-xl font-bold">Contact</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">Questions about cookies: privacy@ricdongroup.com.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}