"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function PartnershipCTA() {
  return (
    <section className="border-t border-black/5 py-24 md:py-32">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="rounded-[2.5rem] bg-gradient-to-br from-ricdon-purple via-[#4a2150] to-ricdon-black p-10 text-white md:p-16"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
            Build With Ricdon
          </p>
          <h2 className="mt-4 max-w-3xl text-display-md font-extrabold text-balance">
            Let's create what comes next.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
            For enterprise enquiries, technology partnerships, creative
            collaborations and institutional investment discussions.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ricdon-black transition hover:bg-white/90"
            >
              Start a Conversation
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/governance"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Corporate Governance
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
