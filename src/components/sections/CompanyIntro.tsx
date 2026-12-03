"use client";

import { motion } from "framer-motion";

export function CompanyIntro() {
  return (
    <section className="border-t border-black/5 py-24 md:py-32">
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
              The Group
            </p>
            <h2 className="mt-4 text-display-md font-extrabold text-balance">
              Four divisions. One connected vision.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-8 lg:pt-4"
          >
            <p className="text-xl leading-relaxed text-ricdon-slate text-pretty md:text-2xl">
              Ricdon Group Limited is a globally positioned parent and holding
              company developing interconnected technology and creative businesses
              across artificial intelligence, music, film and media.
            </p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ricdon-slate text-pretty">
              We operate as one ecosystem — shared infrastructure, shared
              intelligence, four specialised product engines. Each division
              serves a distinct market while benefiting from a common technology
              foundation built to global standards.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
