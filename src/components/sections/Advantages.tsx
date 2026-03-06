"use client";

import { motion } from "framer-motion";
import PillTag from "@/components/shared/PillTag";
import FeatureCard from "@/components/shared/FeatureCard";
import ShootingLines from "@/components/shared/ShootingLines";
import { ADVANTAGES } from "@/lib/constants";
import { blurReveal, staggerContainer } from "@/lib/animations";

export default function Advantages() {
  return (
    <section id="advantage" className="relative py-32 md:py-40 overflow-hidden">
      <ShootingLines />

      {/* Dot grid background */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2 }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: "radial-gradient(rgba(26,16,21,0.08) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12">
        <PillTag label="YOUR ADVANTAGE ||" />

        <motion.h2
          variants={blurReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-8 text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.95]"
        >
          WHY BRANDS
          <br />
          <span className="inline-block ml-8 md:ml-16">&mdash; CHOOSE SOLAIS</span>
        </motion.h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {ADVANTAGES.map((adv, i) => (
            <FeatureCard
              key={i}
              title={adv.title}
              description={adv.description}
              index={i}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
