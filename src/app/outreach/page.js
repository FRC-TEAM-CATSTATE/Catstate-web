"use client";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import { stagger, directions } from "@/lib/motion";

const programs = [
  { title: "School Visits", desc: "Bringing robotics demos to local schools." },
  { title: "Workshops", desc: "Hands-on STEM workshops for students." },
  { title: "Mentorship", desc: "Guiding rookie teams in the region." },
  { title: "Open House", desc: "Showcasing our robot to the community." },
];

export default function Outreach() {
  return (
    <div className="bg-paper text-ink">
      <PageHero
        index="04 / OUTREACH"
        title="Outreach"
        subtitle="Spreading STEM and robotics beyond our workshop."
        texture="tex-drafting"
      />

      <section className="max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="grid md:grid-cols-2 gap-6"
        >
          {programs.map((p, i) => (
            <motion.div
              key={p.title}
              variants={directions[i % directions.length]}
              className="border-4 border-ink bg-paper p-6 shadow-[4px_4px_0_#161F30] transition-all duration-300 hover:-translate-y-1 hover:border-steel hover:shadow-[6px_6px_0_#161F30] relative"
            >
              <div className="relative z-10">
                <p className="font-mono text-xs text-steel mb-2">0{i + 1}</p>
                <h3 className="font-heading font-semibold text-xl">{p.title}</h3>
                <p className="text-ink/70 text-sm mt-2">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
