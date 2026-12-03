"use client";

import { motion } from "framer-motion";
import { Compass, Target } from "lucide-react";

export function MissionVision() {
  return (
    <section className="border-t border-black/5 py-24 md:py-32">
      <div className="container-wide">
        <div className="grid gap-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-black/10 p-8 md:p-10"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ricdon-purple/10">
              <Target className="h-5 w-5 text-ricdon-purple" />
            </div>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">
              Mission
            </p>
            <p className="mt-4 text-xl font-medium leading-snug text-balance md:text-2xl">
              To develop world-class artificial intelligence products and services
              for the global market, integrating advanced technology with cultural
              intelligence to foster economic growth, innovation and creative
              expression.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-3xl bg-ricdon-purple p-8 text-white md:p-10"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
              <Compass className="h-5 w-5 text-white" />
            </div>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
              Vision
            </p>
            <p className="mt-4 text-xl font-medium leading-snug text-balance md:text-2xl">
              To become a leading global AI company, making artificial intelligence
              accessible, profitable and transformative for businesses, artists
              and institutions worldwide.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
