"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import {
  fadeUp,
  fadeLeft,
  fadeRight,
  stagger,
  directions,
} from "@/lib/motion";

const values = [
  { t: "Precision", d: "Every part measured, every line reviewed." },
  { t: "Iteration", d: "Build, test, improve, repeat." },
  { t: "Teamwork", d: "Students leading students." },
];

export default function About() {
  return (
    <div className="bg-paper text-ink">
      <PageHero
        index="01 / ABOUT"
        title="About CATSTATE"
        subtitle="A student-led FRC team building competitive robots for the 2027 season. Competing in the FRC Izmir regionals."
      />

      <section className="py-20 tex-concrete">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="space-y-5"
          >
            <motion.h2 variants={fadeLeft} className="font-heading text-3xl font-bold">
              Our Story
            </motion.h2>
            <motion.p variants={fadeUp} className="text-ink/70 leading-relaxed">
              We are a student robotics team building competitive robots for the
              FIRST Robotics Competition. From CAD to code, every member
              contributes to a machine that competes on the world stage.
            </motion.p>
            <motion.p variants={fadeUp} className="text-ink/70 leading-relaxed">
              Our identity reflects a sharper direction — industrial precision,
              modern editorial craft and motorsport energy — while keeping the
              same team number and spirit: 12364.
            </motion.p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 60, rotate: 1.5 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="group relative aspect-[4/3] overflow-hidden border-4 border-ink shadow-[6px_6px_0_#161F30]"
          >
            <Image
              src="/assets/Cinematic Robot Workshop Build.png"
              alt="Workshop"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
        </div>
      </section>

      <section className="py-20 tex-drafting relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.h2
            initial={{ opacity: 0, x: -44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-3xl font-bold mb-8"
          >
            Values
          </motion.h2>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-6"
          >
            {values.map(({ t, d }, i) => (
              <motion.div
                key={t}
                variants={directions[i % directions.length]}
                className="bg-paper border border-ice p-6 transition-all duration-300 hover:-translate-y-1 hover:border-steel hover:shadow-[4px_4px_0_#161F30]"
              >
                <h3 className="font-heading font-semibold text-xl mb-2">{t}</h3>
                <p className="text-ink/70 text-sm">{d}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
