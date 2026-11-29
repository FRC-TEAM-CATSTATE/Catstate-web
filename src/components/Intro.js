"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* =========================================
   CINEMATIC CATSTATE INTRO
========================================= */

function IntroAnimation({ onComplete }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.015,
        transition: {
          duration: 0.8,
          ease: "easeInOut",
        },
      }}
      className="fixed inset-0 z-[999] flex items-center justify-center overflow-hidden bg-[#161F30] text-[#F5F6F3]"
    >
      {/* Ink gradient base */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#0B111D_0%,#161F30_38%,#202B3D_62%,#161F30_100%)]" />

      {/* Colorful ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_22%_28%,rgba(89,131,147,0.35),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_68%,rgba(242,166,90,0.22),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(202,217,220,0.12),transparent_65%)]" />

      {/* Corner details */}
      <div className="absolute left-8 top-8 h-8 w-8 border-l border-t border-[#598393]/50 md:left-14 md:top-14" />
      <div className="absolute right-8 top-8 h-8 w-8 border-r border-t border-[#598393]/50 md:right-14 md:top-14" />
      <div className="absolute bottom-8 left-8 h-8 w-8 border-b border-l border-[#598393]/50 md:bottom-14 md:left-14" />
      <div className="absolute bottom-8 right-8 h-8 w-8 border-b border-r border-[#598393]/50 md:bottom-14 md:right-14" />

      {/* Top label */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="absolute top-[15%] text-center"
      >
        <p className="font-mono text-[10px] tracking-[0.4em] text-[#CAD9DC]/60 md:text-xs">
          FIRST ROBOTICS COMPETITION
        </p>
      </motion.div>

      {/* Main reveal */}
      <div className="relative flex w-full flex-col items-center justify-center">
        {/* Sweeping white light beam */}
        <motion.div
          initial={{ x: "-60vw", opacity: 0 }}
          animate={{ x: "60vw", opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 1.4,
            delay: 0.35,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute left-1/2 top-1/2 z-30 h-[44vh] w-[2px] -mt-[22vh] bg-gradient-to-b from-transparent via-white to-transparent shadow-[0_0_18px_4px_rgba(202,217,220,0.7),0_0_60px_20px_rgba(89,131,147,0.35)]"
        />

        {/* CATSTATE reveal */}
        <motion.div
          initial={{
            clipPath: "inset(0 100% 0 0)",
          }}
          animate={{
            clipPath: "inset(0 0% 0 0)",
          }}
          transition={{
            duration: 1,
            delay: 0.85,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative z-10 w-full text-center"
        >
          <h1 className="font-heading text-[15vw] font-bold leading-none tracking-[-0.075em] md:text-[125px]">
            CATSTATE
            <span className="bg-gradient-to-r from-[#598393] to-[#F2A65A] bg-clip-text text-transparent">
              .
            </span>
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.7,
            duration: 0.8,
          }}
          className="mt-7 text-center font-heading text-xs font-semibold tracking-[0.3em] text-[#CAD9DC] md:text-base"
        >
          ENGINEERING THE NEXT STATE.
        </motion.p>

        {/* Accent line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 85 }}
          transition={{
            delay: 2,
            duration: 0.65,
          }}
          className="mt-7 h-[2px] bg-gradient-to-r from-[#598393] via-[#CAD9DC] to-[#F2A65A]"
        />
      </div>

      {/* Team identification */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 2.1,
          duration: 0.8,
        }}
        className="absolute bottom-[14%] text-center"
      >
        <p className="font-mono text-xs tracking-[0.35em] md:text-sm">
          FRC <span className="text-[#F2A65A]">/</span> TEAM 12364
        </p>

        <p className="mt-3 font-mono text-[9px] tracking-[0.3em] text-[#CAD9DC]/50">
          IZMIR REGIONALS · 2027
        </p>
      </motion.div>

      {/* Skip button */}
      <button
        onClick={onComplete}
        className="absolute bottom-8 right-8 font-mono text-[10px] tracking-widest text-[#CAD9DC]/50 transition-colors hover:text-white"
      >
        SKIP INTRO ↗
      </button>

      {/* Progress line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{
          duration: 3.6,
          ease: "linear",
        }}
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#598393] via-[#CAD9DC] to-[#F2A65A]"
      />
    </motion.div>
  );
}

/* =========================================
   INTRO CONTROLLER
========================================= */

export default function Intro() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowIntro(false);
    }, 3800);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {showIntro && (
        <IntroAnimation
          key="catstate-intro"
          onComplete={() => setShowIntro(false)}
        />
      )}
    </AnimatePresence>
  );
}
