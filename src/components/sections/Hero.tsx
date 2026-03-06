"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import PillTag from "@/components/shared/PillTag";
import BinaryDecoration from "@/components/shared/BinaryDecoration";
import { HERO } from "@/lib/constants";
import { blurReveal, fadeUp } from "@/lib/animations";

const Scene = dynamic(() => import("@/components/three/Scene"), { ssr: false });

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 60% 50%, rgba(107,45,62,0.15) 0%, transparent 60%), radial-gradient(ellipse at 40% 80%, rgba(26,16,21,0.08) 0%, transparent 50%)",
        }}
      />

      <BinaryDecoration />

      {/* 3D Scene */}
      <div className="absolute right-0 top-0 w-full md:w-1/2 h-full">
        <Scene variant="hero" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 w-full pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-2xl">
          <PillTag label={HERO.pill} />

          <motion.h1
            variants={blurReveal}
            initial="hidden"
            animate="visible"
            className="mt-8 text-5xl md:text-7xl lg:text-[5.5rem] font-bold uppercase tracking-tight leading-[0.95]"
          >
            {HERO.headline[0]}
            <br />
            <span className="inline-block ml-8 md:ml-16">&mdash; {HERO.headline[1]}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            className="mt-8 text-xs md:text-sm leading-relaxed tracking-wide max-w-lg opacity-70"
          >
            {HERO.body}
          </motion.p>

          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="inline-flex items-center mt-10 px-8 py-3.5 bg-text text-text-light text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors duration-300"
          >
            {HERO.cta}
          </motion.a>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase opacity-40">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-text/20"
        />
      </motion.div>
    </section>
  );
}
