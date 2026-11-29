"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import { zoomIn, stagger, directions } from "@/lib/motion";

const sections = [
  {
    title: "Shooter & Launcher",
    img: "/assets/Isometric Blueprint of a Robot Launcher Mechanism.png",
    alt: "Launcher mechanism blueprint",
    text: "Precision-engineered launcher mechanism for high-cycle scoring.",
  },
  {
    title: "Materials & Construction",
    img: "/assets/hightech aluminium foam.png",
    alt: "Aluminium foam",
    text: "Lightweight aluminium structures for strength-to-weight ratio.",
  },
  {
    title: "Electronics & Control",
    img: "/assets/Robotics Electronics Control Module Assembly.png",
    alt: "Electronics module",
    text: "Robust control system with custom wiring and sensor integration.",
  },
  {
    title: "Mechanical Systems",
    img: "/assets/realistic gear.jpg",
    alt: "Gear",
    text: "Machined gears and drivetrain components for reliable motion.",
  },
];

export default function Robot() {
  return (
    <div className="bg-paper text-ink">
      <PageHero
        index="02 / ROBOT"
        title="The Robot"
        subtitle="The CATSTATE competition robot — engineered for the 2027 FRC season."
        texture="tex-concrete"
      />

      <section className="py-16 tex-drafting">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="group relative aspect-[16/9] overflow-hidden border-4 border-ink shadow-[6px_6px_0_#161F30]"
          >
            <Image
              src="/assets/Competition Robot 12364 Isolated.png"
              alt="CATSTATE Robot"
              fill
              className="object-contain transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
        </div>
      </section>

      <section className="pb-20 tex-concrete">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid md:grid-cols-2 gap-8"
          >
            {sections.map((s, i) => (
              <motion.div
                key={s.title}
                variants={directions[i % directions.length]}
                className="group border-4 border-ink bg-paper overflow-hidden shadow-[4px_4px_0_#161F30] transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0_#161F30] relative"
              >
                <div className="relative z-10">
                  <div className="relative aspect-[4/3] bg-ink overflow-hidden">
                    <Image
                      src={s.img}
                      alt={s.alt}
                      fill
                      className="object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading font-semibold text-xl">
                      {s.title}
                    </h3>
                    <p className="text-ink/70 text-sm mt-2">{s.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
