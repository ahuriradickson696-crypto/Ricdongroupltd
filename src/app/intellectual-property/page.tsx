import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Intellectual Property",
  description: "Intellectual property policy for Ricdon Group Limited and its divisions.",
};

export default function IPPage() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="container-narrow">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">Legal</p>
            <h1 className="mt-4 text-display-md font-extrabold text-balance">Intellectual Property</h1>
            <p className="mt-4 text-sm text-ricdon-slate">Last updated: 3 December 2026</p>
          </div>
        </section>
        <section className="pb-24">
          <div className="container-narrow">
            <h2 className="mt-8 text-xl font-bold">Ownership</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">All content on this website — including text, graphics, logos, code, design, images and structure — is owned by Ricdon Group Limited or used under licence. All rights reserved.</p>

            <h2 className="mt-8 text-xl font-bold">Brand marks</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">"Ricdon Group", "Ricdon AI", "Ricdon Music", "Ricdon Film" and "Ricdon Media" are brand names of Ricdon Group Limited. Use of these names without written permission is not permitted.</p>

            <h2 className="mt-8 text-xl font-bold">Third-party materials</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">Certain images, fonts and libraries used on this site are the property of third parties and are used under their respective licences (Unsplash, Google Fonts, open-source libraries).</p>

            <h2 className="mt-8 text-xl font-bold">Reporting infringement</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">If you believe content on this site infringes your rights, contact legal@ricdongroup.com with details. We respond to legitimate notices promptly.</p>

            <h2 className="mt-8 text-xl font-bold">Permitted use</h2>
            <p className="mt-3 text-sm leading-relaxed text-ricdon-slate">You may quote short excerpts for editorial, academic or review purposes with attribution. Reproduction for commercial use requires written consent.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}