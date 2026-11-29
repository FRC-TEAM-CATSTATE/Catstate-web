"use client";

import { motion } from "framer-motion";
import { fadeLeft, fadeUp, fadeRight, stagger } from "@/lib/motion";

export default function PageHero({ index, title, subtitle, texture = "tex-workshop" }) {
  return (
    <section className={`text-paper py-20 rough ${texture} relative overflow-hidden`}>
      {/* Black overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Decorative rings */}
      <div className="pointer-events-none absolute -right-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-steel/30" />
      <div className="pointer-events-none absolute -right-10 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full border border-dashed border-amber/30" />

      <motion.div
        initial="hidden"
        animate="show"
        variants={stagger}
        className="relative z-10 max-w-7xl mx-auto px-6"
      >
        <motion.p
          variants={fadeLeft}
          className="font-mono text-xs text-ice tracking-widest mb-3"
        >
          {index}
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="font-heading text-5xl md:text-6xl font-bold"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            variants={fadeRight}
            className="text-paper/70 mt-4 max-w-2xl text-lg"
          >
            {subtitle}
          </motion.p>
        )}

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 96 }}
          transition={{ delay: 0.55, duration: 0.7, ease: "easeOut" }}
          className="mt-6 h-[2px] bg-amber"
        />
      </motion.div>
    </section>
  );
}
