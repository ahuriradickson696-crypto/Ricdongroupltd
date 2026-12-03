"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { brand } from "@/lib/brand";
import { HeroImage } from "@/components/ui/HeroImage";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <HeroImage variant="purple" />
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-ricdon-purple/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-division-media/10 blur-3xl" />
      </div>

      <div className="container-wide py-24">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple"
        >
          A Global Technology & Creative Group
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-5xl text-display-xl font-extrabold text-balance"
        >
          Intelligence.
          <br />
          <span className="text-ricdon-purple">Creativity.</span>
          <br />
          Infrastructure.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-ricdon-slate text-pretty"
        >
          {brand.name} builds interconnected technology and creative platforms
          across artificial intelligence, music, film and media — engineered in
          International for a global economy.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/ecosystem"
            className="group inline-flex items-center gap-2 rounded-full bg-ricdon-black px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-ricdon-purple"
          >
            Explore Our Ecosystem
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-black/10 px-7 py-3.5 text-sm font-semibold transition hover:bg-black/5"
          >
            Partner With Ricdon
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 flex flex-wrap items-center gap-8 text-xs font-semibold uppercase tracking-widest text-ricdon-slate"
        >
          <span>Artificial Intelligence</span>
          <span className="h-1 w-1 rounded-full bg-ricdon-slate" />
          <span>Music</span>
          <span className="h-1 w-1 rounded-full bg-ricdon-slate" />
          <span>Film</span>
          <span className="h-1 w-1 rounded-full bg-ricdon-slate" />
          <span>Media</span>
        </motion.div>
      </div>
    </section>
  );
}
