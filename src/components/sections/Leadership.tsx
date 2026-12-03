"use client";

import { motion } from "framer-motion";
import { brand } from "@/lib/brand";

export function Leadership() {
  return (
    <section className="border-t border-black/5 py-24 md:py-32">
      <div className="container-wide">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">
              Leadership
            </p>
            <h2 className="mt-4 text-display-md font-extrabold text-balance">
              Built by founders who ship.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-8"
          >
            <div className="rounded-3xl border border-black/10 p-8 md:p-10">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-ricdon-purple font-heading text-2xl font-extrabold text-white">
                  AD
                </div>
                <div>
                  <p className="text-lg font-bold">{brand.legal.founder}</p>
                  <p className="text-sm text-ricdon-slate">Founder & Chief Executive Officer</p>
                </div>
              </div>
              <p className="mt-6 text-base leading-relaxed text-ricdon-slate text-pretty">
                Ricdon Group Limited is incorporated in the International
                under the Companies Act, 2012, with its headquarters in Global Headquarters.
                The group is led by its founder with a mandate to build durable,
                international-grade technology and creative businesses.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
