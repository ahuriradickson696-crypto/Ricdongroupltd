import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { mainNav, divisionNav } from "@/lib/navigation";
import { brand } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-ricdon-black text-white">
      <div className="container-wide py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="[&_span]:text-white [&_span:last-child]:text-white/50">
              <Logo />
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">
              {brand.tagline} Building connected technology and creative platforms
              for a global economy.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/40">
              Group
            </h4>
            <ul className="space-y-3 text-sm">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/70 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/40">
              Divisions
            </h4>
            <ul className="space-y-3 text-sm">
              {divisionNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/70 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/40">
              Legal
            </h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li><a href="/privacy" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="/cookies" className="hover:text-white transition">Cookie Policy</a></li>
              <li><a href="/terms" className="hover:text-white transition">Terms of Service</a></li>
              <li><a href="/intellectual-property" className="hover:text-white transition">Intellectual Property</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {brand.legal.name}. All rights reserved.</p>
          <p>{brand.legal.structure} · {brand.legal.jurisdiction}</p>
        </div>
      </div>
    </footer>
  );
}
