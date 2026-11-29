
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  Cog,
  Zap,
  Code2,
  Shield,
  Lightbulb,
  Users,
  MoveDown,
} from "lucide-react";

/* =========================================
   ANIMATION VARIANTS
========================================= */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

/* =========================================
   ENGINEERING FOCUS DATA
========================================= */

const focusAreas = [
  {
    number: "01",
    icon: Cog,
    title: "MECHANICAL",
    description:
      "Exploring mechanisms, structural design, CAD and the fundamentals of mechanical engineering.",
  },
  {
    number: "02",
    icon: Zap,
    title: "ELECTRICAL",
    description:
      "Understanding electronics, power distribution, sensors and robotics control systems.",
  },
  {
    number: "03",
    icon: Code2,
    title: "SOFTWARE",
    description:
      "Learning robot programming, control systems, automation and autonomous behaviour.",
  },
  {
    number: "04",
    icon: Shield,
    title: "STRATEGY",
    description:
      "Developing problem-solving, scouting, game analysis and competition preparation.",
  },
];

/* =========================================
   MAIN HOMEPAGE
========================================= */

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#F5F6F3] text-[#161F30]">

        {/* =================================
            HERO
        ================================= */}

        <section className="rough tex-grid relative min-h-[90vh] overflow-hidden bg-[#161F30] text-[#F5F6F3]">

          {/* Dark overlay */}
          <div className="pointer-events-none absolute inset-0 bg-black/45" />

          {/* Decorative rings */}
          <div className="pointer-events-none absolute right-[-100px] top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full border border-[#598393]/10" />

          <div className="pointer-events-none absolute right-[-40px] top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full border border-[#598393]/15" />

          <div className="relative z-10 mx-auto grid min-h-[90vh] max-w-7xl items-center gap-10 px-6 py-24 md:grid-cols-2">

            {/* Hero text */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={stagger}
              className="space-y-7"
            >

              <motion.p
                variants={fadeUp}
                className="font-mono text-[10px] tracking-[0.3em] text-[#F2A65A] md:text-xs"
              >
                TEAM_12364 / FRC_2027 / IZMIR_REGIONALS
              </motion.p>

              <motion.h1
                variants={fadeUp}
                className="font-heading text-5xl font-bold leading-[0.95] tracking-tight md:text-7xl"
              >
                A NEW TEAM.
                <br />
                A NEW
                <br />
                <span className="text-[#F2A65A]">STATE.</span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="max-w-md text-lg leading-relaxed text-[#CAD9DC]/75"
              >
                We are CATSTATE, a student-led FIRST Robotics Competition
                team. A new beginning driven by curiosity, engineering
                and the ambition to build something meaningful.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="flex flex-wrap gap-4 pt-2"
              >

                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 border-2 border-[#598393] bg-[#598393] px-6 py-3 font-heading text-sm font-semibold text-white shadow-[4px_4px_0_#0B111D] transition-all hover:-translate-y-1 hover:bg-[#F2A65A] hover:text-[#161F30]"
                >
                  Discover CATSTATE
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/sponsors"
                  className="inline-flex items-center gap-2 border-2 border-[#CAD9DC]/40 px-6 py-3 font-heading text-sm font-semibold transition-all hover:border-[#F2A65A] hover:text-[#F2A65A]"
                >
                  Partner With Us
                  <ArrowUpRight size={16} />
                </Link>

              </motion.div>

              <motion.div
                variants={fadeUp}
                className="flex items-center gap-4 pt-5"
              >
                <div className="h-px w-10 bg-[#598393]" />

                <p className="font-mono text-[10px] tracking-[0.2em] text-[#CAD9DC]/50">
                  FIRST SEASON · 2027
                </p>
              </motion.div>

            </motion.div>

            {/* Animated cat mascot */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.85,
                x: 25,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                x: 0,
              }}
              transition={{
                duration: 1,
                delay: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex items-center justify-center"
            >

              {/* Decorative rings */}
              <div className="absolute h-[320px] w-[320px] rounded-full border border-[#598393]/20 md:h-[440px] md:w-[440px]" />

              <div className="absolute h-[260px] w-[260px] rounded-full border border-dashed border-[#598393]/25 md:h-[360px] md:w-[360px]" />

              {/* Original animated logo */}
              <motion.div
                animate={{ y: [0, -9, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10"
              >
                <Image
                  src="/assets/cat.webp"
                  alt="CATSTATE animated mascot"
                  width={520}
                  height={520}
                  priority
                  unoptimized
                  className="h-auto w-[300px] object-contain md:w-[470px]"
                />
              </motion.div>

              {/* Technical labels */}
              <div className="absolute bottom-2 left-0 font-mono text-[9px] tracking-widest text-[#598393]">
                CATSTATE_CORE.SVG
              </div>

              <div className="absolute right-0 top-5 font-mono text-[9px] tracking-widest text-[#598393]">
                SYS_12364
              </div>

            </motion.div>

          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-6 left-0 right-0 z-10 mx-auto flex max-w-7xl items-center justify-between px-6">

            <p className="font-mono text-[9px] tracking-[0.25em] text-[#CAD9DC]/40">
              ESTABLISHING OUR FIRST CHAPTER
            </p>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
              }}
              className="flex items-center gap-2 text-[#CAD9DC]/50"
            >
              <span className="font-mono text-[9px] tracking-widest">
                SCROLL TO EXPLORE
              </span>
              <MoveDown size={14} />
            </motion.div>

          </div>

        </section>

        <div className="sep" />

        {/* =================================
            OUR BEGINNING
        ================================= */}

        <section className="relative overflow-hidden bg-[#F5F6F3] py-24 tex-drafting">

          <div className="relative mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-2 md:items-center">

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
              className="space-y-6"
            >

              <motion.p
                variants={fadeUp}
                className="font-mono text-xs tracking-[0.25em] text-[#598393]"
              >
                01 / THE BEGINNING
              </motion.p>

              <motion.h2
                variants={fadeUp}
                className="font-heading text-4xl font-bold leading-tight md:text-5xl"
              >
                Every great idea starts with a{" "}
                <span className="text-[#598393]">first step.</span>
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="max-w-lg text-base leading-relaxed text-[#161F30]/70"
              >
                CATSTATE is beginning its journey in FIRST Robotics
                Competition. We are a team of students coming together
                to explore engineering, solve problems and learn through
                hands-on creation.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="max-w-lg text-base leading-relaxed text-[#161F30]/70"
              >
                We don&apos;t claim to have everything figured out. We believe
                in learning, experimenting, improving and building
                something better with every iteration.
              </motion.p>

              <motion.div variants={fadeUp}>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 border-b-2 border-[#598393] pb-2 font-heading text-sm font-semibold transition-colors hover:text-[#598393]"
                >
                  Discover our story
                  <ArrowRight size={16} />
                </Link>
              </motion.div>

            </motion.div>

            {/* Editorial visual */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative flex min-h-[360px] items-center justify-center overflow-hidden border-2 border-[#161F30] bg-[#202B3D] p-8 text-[#F5F6F3] shadow-[8px_8px_0_#598393]"
            >

              <div className="absolute inset-0 opacity-20 tex-grid" />

              <div className="absolute left-5 top-5 font-mono text-[9px] tracking-widest text-[#598393]">
                PROJECT / 001
              </div>

              <div className="relative text-center">

                <p className="font-mono text-xs tracking-[0.3em] text-[#598393]">
                  OUR PHILOSOPHY
                </p>

                <h3 className="mt-6 font-heading text-5xl font-bold tracking-tight md:text-6xl">
                  LEARN.
                  <br />
                  DESIGN.
                  <br />
                  <span className="text-[#F2A65A]">BUILD.</span>
                </h3>

                <div className="mx-auto mt-7 h-[2px] w-16 bg-[#598393]" />

                <p className="mt-5 font-mono text-[10px] tracking-[0.2em] text-[#CAD9DC]/60">
                  ITERATION IS INNOVATION
                </p>

              </div>

              <div className="absolute bottom-5 right-5 font-mono text-[9px] text-[#598393]">
                CS_12364
              </div>

            </motion.div>

          </div>

        </section>

        <div className="sep" />

        {/* =================================
            ENGINEERING DISCIPLINES
        ================================= */}

        <section className="bg-[#202B3D] py-24 text-[#F5F6F3] tex-carbon">

          <div className="mx-auto max-w-7xl px-6">

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={stagger}
              className="mb-14 max-w-2xl space-y-5"
            >

              <motion.p
                variants={fadeUp}
                className="font-mono text-xs tracking-[0.25em] text-[#598393]"
              >
                02 / ENGINEERING
              </motion.p>

              <motion.h2
                variants={fadeUp}
                className="font-heading text-4xl font-bold leading-tight md:text-5xl"
              >
                Four disciplines.
                <br />
                <span className="text-[#598393]">
                  One shared vision.
                </span>
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="max-w-xl leading-relaxed text-[#CAD9DC]/70"
              >
                Robotics brings together multiple engineering disciplines.
                These are the areas we are exploring, learning and developing
                as we prepare for our first FRC season.
              </motion.p>

            </motion.div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              {focusAreas.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.number}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.1,
                    }}
                    className="group relative border border-[#598393]/30 bg-[#161F30] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#598393] hover:shadow-[5px_5px_0_#598393]"
                  >

                    <div className="flex items-center justify-between">

                      <Icon
                        size={25}
                        className="text-[#598393] transition-colors group-hover:text-[#F2A65A]"
                      />

                      <span className="font-mono text-xs text-[#598393]/60">
                        {item.number}
                      </span>

                    </div>

                    <h3 className="mt-9 font-heading text-lg font-bold tracking-wide">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#CAD9DC]/60">
                      {item.description}
                    </p>

                    <div className="mt-7 h-[2px] w-8 bg-[#598393] transition-all duration-300 group-hover:w-full" />

                  </motion.div>
                );
              })}

            </div>

          </div>

        </section>

        <div className="sep" />

        {/* =================================
            OUR FIRST SEASON
        ================================= */}

        <section className="relative overflow-hidden bg-[#F5F6F3] py-24 tex-concrete">

          <div className="mx-auto max-w-7xl px-6">

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={stagger}
              className="mb-14 max-w-2xl space-y-5"
            >

              <motion.p
                variants={fadeUp}
                className="font-mono text-xs tracking-[0.25em] text-[#598393]"
              >
                03 / OUR JOURNEY
              </motion.p>

              <motion.h2
                variants={fadeUp}
                className="font-heading text-4xl font-bold md:text-5xl"
              >
                A season of{" "}
                <span className="text-[#598393]">firsts.</span>
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="max-w-xl leading-relaxed text-[#161F30]/65"
              >
                Our first FRC season is an opportunity to learn,
                collaborate, experiment and discover what we can
                accomplish together.
              </motion.p>

            </motion.div>

            <div className="grid gap-8 md:grid-cols-4">

              {[
                {
                  number: "01",
                  title: "DISCOVER",
                  desc: "Understand the challenge, explore ideas and learn the fundamentals.",
                },
                {
                  number: "02",
                  title: "DESIGN",
                  desc: "Explore concepts, develop plans and think through engineering problems.",
                },
                {
                  number: "03",
                  title: "BUILD",
                  desc: "Turn ideas into physical systems through collaboration and iteration.",
                },
                {
                  number: "04",
                  title: "COMPETE",
                  desc: "Bring our preparation to the field and experience our first FRC regional.",
                },
              ].map((step, index) => (

                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  className="relative border-t-2 border-[#161F30] pt-6"
                >

                  <p className="font-mono text-xs tracking-widest text-[#598393]">
                    STEP / {step.number}
                  </p>

                  <h3 className="mt-5 font-heading text-2xl font-bold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#161F30]/60">
                    {step.desc}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-[#598393]">
                    <div className="h-px w-8 bg-[#598393]" />
                    <div className="h-2 w-2 rounded-full bg-[#598393]" />
                  </div>

                </motion.div>

              ))}

            </div>

          </div>

        </section>

        <div className="sep" />

        {/* =================================
            TEAM IDENTITY
        ================================= */}

        <section className="rough tex-team relative overflow-hidden bg-[#161F30] py-20 text-[#F5F6F3]">

          <div className="absolute inset-0 bg-black/75" />

          <div className="relative mx-auto max-w-7xl px-6">

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={stagger}
              className="grid grid-cols-2 gap-10 text-center md:grid-cols-4"
            >

              {[
                { number: "12364", label: "TEAM NUMBER" },
                { number: "FRC", label: "COMPETITION" },
                { number: "2027", label: "FIRST SEASON" },
                { number: "IZMIR", label: "REGIONALS" },
              ].map((item) => (

                <motion.div
                  key={item.label}
                  variants={fadeUp}
                >

                  <h3 className="font-heading text-4xl font-bold text-[#F2A65A] md:text-5xl">
                    {item.number}
                  </h3>

                  <p className="mt-3 font-mono text-[10px] tracking-[0.2em] text-[#CAD9DC]/60">
                    {item.label}
                  </p>

                </motion.div>

              ))}

            </motion.div>

          </div>

        </section>

        <div className="sep" />

        {/* =================================
            PEOPLE AND IDEAS
        ================================= */}

        <section className="bg-[#F5F6F3] py-24 tex-drafting">

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">

            <div>

              <p className="font-mono text-xs tracking-[0.25em] text-[#598393]">
                04 / PEOPLE & IDEAS
              </p>

              <h2 className="mt-5 font-heading text-4xl font-bold leading-tight md:text-5xl">
                Better ideas.
                <br />
                Built together.
              </h2>

              <p className="mt-6 max-w-lg leading-relaxed text-[#161F30]/65">
                Robotics is more than machines. It is about people,
                communication, shared curiosity and the willingness
                to learn from each other.
              </p>

            </div>

            <div className="grid grid-cols-2 gap-4">

              <div className="border-2 border-[#161F30] bg-[#202B3D] p-6 text-[#F5F6F3] shadow-[4px_4px_0_#598393]">

                <Users size={25} className="text-[#598393]" />

                <h3 className="mt-6 font-heading font-bold">
                  TEAMWORK
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#CAD9DC]/60">
                  Working together towards a shared goal.
                </p>

              </div>

              <div className="border-2 border-[#161F30] bg-[#F5F6F3] p-6 shadow-[4px_4px_0_#161F30]">

                <Lightbulb size={25} className="text-[#598393]" />

                <h3 className="mt-6 font-heading font-bold">
                  CURIOSITY
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#161F30]/60">
                  Asking questions and exploring possibilities.
                </p>

              </div>

            </div>

          </div>

        </section>

        <div className="sep" />

        {/* =================================
            FINAL CTA
        ================================= */}

        <section className="relative overflow-hidden bg-[#598393] py-20 text-white">

          <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 text-center md:flex-row md:text-left">

            <div>

              <p className="font-mono text-xs tracking-[0.25em] text-white/60">
                CATSTATE / TEAM 12364
              </p>

              <h2 className="mt-4 font-heading text-3xl font-bold md:text-4xl">
                Be part of our beginning.
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/75">
                Connect with us, support our journey or become part
                of the CATSTATE community.
              </p>

            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-3 border-2 border-[#161F30] bg-[#161F30] px-7 py-4 font-heading text-sm font-semibold text-white shadow-[4px_4px_0_#F2A65A] transition-all hover:-translate-y-1 hover:bg-[#F2A65A] hover:text-[#161F30]"
            >
              Get in touch
              <ArrowUpRight size={17} />
            </Link>

          </div>

        </section>

      </main>
  );
}
