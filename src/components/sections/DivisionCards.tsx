"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const divisions = [
  {
    key: "ai",
    name: "Ricdon AI",
    label: "Intelligence",
    description:
      "Artificial intelligence, SaaS products, developer APIs, and content verification infrastructure.",
    href: "/divisions/ai",
    color: "bg-division-ai",
    text: "text-white",
    accent: "text-white/70",
  },
  {
    key: "music",
    name: "Ricdon Music",
    label: "Audio & IP",
    description:
      "Music production, publishing, artist services, and audio fingerprinting technology.",
    href: "/divisions/music",
    color: "bg-division-music",
    text: "text-white",
    accent: "text-white/80",
  },
  {
    key: "film",
    name: "Ricdon Film",
    label: "Visual Production",
    description:
      "Feature and documentary production, advertising, post-production and digital cinema.",
    href: "/divisions/film",
    color: "bg-division-film",
    text: "text-white",
    accent: "text-white/80",
  },
  {
    key: "media",
    name: "Ricdon Media",
    label: "Broadcast & Media",
    description:
      "Television, podcast production, digital publishing, PR, and live event management.",
    href: "/divisions/media",
    color: "bg-division-media",
    text: "text-white",
    accent: "text-white/80",
  },
];

export function DivisionCards() {
  return (
    <section className="border-t border-black/5 py-24 md:py-32">
      <div className="container-wide">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ricdon-purple">
            The Divisions
          </p>
          <h2 className="mt-4 text-display-md font-extrabold text-balance">
            Four specialised businesses, engineered to interlock.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {divisions.map((d, i) => (
            <motion.div
              key={d.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                href={d.href}
                className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-8 transition-transform hover:-translate-y-1 md:p-10 ${d.color} ${d.text}`}
              >
                <div>
                  <p className={`text-xs font-semibold uppercase tracking-[0.25em] ${d.accent}`}>
                    {d.label}
                  </p>
                  <h3 className="mt-3 text-3xl font-extrabold">{d.name}</h3>
                  <p className={`mt-4 max-w-sm text-sm leading-relaxed ${d.accent}`}>
                    {d.description}
                  </p>
                </div>
                <div className="mt-10 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest opacity-60">
                    Explore →
                  </span>
                  <ArrowUpRight className="h-6 w-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
