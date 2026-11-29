"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import { zoomIn, staggerFast } from "@/lib/motion";

const roles = ["Mechanical", "Electrical", "Software", "CAD & Design", "Strategy", "Media & Outreach", "Mentor", "Operations"];
const members = Array.from({ length: 30 }).map((_, i) => ({
  name: `Member ${i + 1}`,
  role: roles[i % roles.length],
}));

export default function Team() {
  return (
    <div className="bg-paper text-ink">
      <PageHero
        index="03 / TEAM"
        title="The Team"
        subtitle="Students building robots, skills and friendships."
      />

      <section className="py-16 tex-concrete">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="group relative aspect-[16/9] overflow-hidden border-4 border-ink shadow-[6px_6px_0_#161F30]"
          >
            <Image
              src="/team-photo.jpeg"
              alt="CATSTATE team"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
        </div>
      </section>

      <section className="pb-20 tex-drafting">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerFast}
            className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
          >
            {members.map((m, i) => (
              <motion.div
                key={m.name}
                variants={zoomIn}
                className="border-2 border-ink bg-paper p-4 shadow-[3px_3px_0_#161F30] transition-all duration-300 hover:-translate-y-1 hover:border-steel hover:shadow-[5px_5px_0_#161F30] relative"
              >
                <div className="relative z-10">
                  <div className="w-10 h-10 bg-steel flex items-center justify-center font-heading font-bold text-paper mb-3">
                    {m.name.charAt(7) || i + 1}
                  </div>
                  <h3 className="font-heading font-semibold text-sm">{m.name}</h3>
                  <p className="text-ink/60 text-xs font-mono mt-1">{m.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
