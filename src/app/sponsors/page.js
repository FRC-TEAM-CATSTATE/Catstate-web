"use client";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import { zoomIn, fadeUp, stagger, staggerFast } from "@/lib/motion";

export default function Sponsors() {
  return (
    <div className="bg-paper text-ink">
      <PageHero
        index="05 / SPONSORS"
        title="Sponsors"
        subtitle="Our partners make the robot possible."
      />

      <section className="py-20 tex-drafting">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerFast}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                variants={zoomIn}
                className="border-4 border-ink bg-paper h-28 flex items-center justify-center font-mono text-xs text-ink/40 shadow-[3px_3px_0_#161F30] transition-all duration-300 hover:-translate-y-1 hover:border-steel hover:text-steel hover:shadow-[5px_5px_0_#161F30] relative"
              >
                <span className="relative z-10">SPONSOR_{i + 1}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="mt-12 text-center"
          >
            <motion.p variants={fadeUp} className="text-ink/70 mb-4">
              Interested in supporting CATSTATE?
            </motion.p>
            <motion.a
              variants={fadeUp}
              href="/contact"
              className="inline-flex items-center gap-2 bg-steel text-paper px-6 py-3 font-heading font-semibold text-sm border-2 border-ink shadow-[3px_3px_0_#161F30] transition-all hover:-translate-y-1 hover:bg-amber hover:text-ink hover:shadow-[5px_5px_0_#161F30]"
            >
              Become a sponsor
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
