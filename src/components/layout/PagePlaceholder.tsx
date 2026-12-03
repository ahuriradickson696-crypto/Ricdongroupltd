import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

interface PlaceholderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PagePlaceholder({ eyebrow, title, description }: PlaceholderProps) {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-32 pb-24">
        <div className="container-wide">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-display-md font-extrabold text-balance">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ricdon-slate text-pretty">
            {description}
          </p>
          <p className="mt-12 rounded-2xl border border-black/10 bg-black/[0.02] p-6 text-sm text-ricdon-slate">
            This page is being built. Full content, structure and interactions
            arrive in the next development step.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}