"use client";

import { motion } from "framer-motion";

const layers = [
  { num: "01", name: "User Interfaces", desc: "Web apps, mobile, creator portals and dashboards." },
  { num: "02", name: "Integrated Gateway", desc: "Secure access, authentication, API management." },
  { num: "03", name: "Backend & Task Queue", desc: "Business logic, audio processing, async ops." },
  { num: "04", name: "Central AI Core", desc: "AI orchestration and verification processes." },
  { num: "05", name: "Product Engines", desc: "AI, Music, Film and Media product units." },
  { num: "06", name: "Data & Persistence", desc: "Databases, caching, financial and content delivery." },
];

export function Architecture() {
  return (
    <section className="border-t border-black/5 bg-ricdon-black py-24 text-white md:py-32">
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">
              Our Infrastructure
            </p>
            <h2 className="mt-4 text-display-md font-extrabold text-balance">
              One ecosystem. Six integrated layers.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/60 text-pretty">
              A unified architecture connecting users, gateways, backend systems,
              AI orchestration, product engines and data — shared across all four
              divisions.
            </p>
          </motion.div>

          <div className="lg:col-span-8">
            <div className="grid gap-3 sm:grid-cols-2">
              {layers.map((l, i) => (
                <motion.div
                  key={l.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-ricdon-purple/50 hover:bg-white/[0.06]"
                >
                  <p className="font-heading text-3xl font-extrabold text-ricdon-purple">
                    {l.num}
                  </p>
                  <h3 className="mt-3 text-base font-bold">{l.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/50">
                    {l.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
