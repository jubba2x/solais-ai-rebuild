"use client";

import { motion } from "framer-motion";
import PillTag from "@/components/shared/PillTag";
import FeatureCard from "@/components/shared/FeatureCard";
import { ABOUT } from "@/lib/constants";
import { blurReveal, staggerContainer } from "@/lib/animations";

export default function About() {
  return (
    <section id="about" className="relative py-32 md:py-40 overflow-hidden">
      {/* Perspective grid background */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute bottom-0 left-0 right-0 h-[60%]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(26,16,21,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(26,16,21,0.06) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            transform: "perspective(600px) rotateX(55deg)",
            transformOrigin: "center bottom",
            maskImage: "linear-gradient(to top, black 20%, transparent 80%)",
            WebkitMaskImage: "linear-gradient(to top, black 20%, transparent 80%)",
          }}
        />
      </motion.div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12">
        <PillTag label={ABOUT.pill} />

        <motion.h2
          variants={blurReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-8 text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.95]"
        >
          {ABOUT.headline[0]}
          <br />
          <span className="inline-block ml-8 md:ml-16">&mdash; {ABOUT.headline[1]}</span>
        </motion.h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {ABOUT.features.map((feature, i) => (
            <FeatureCard
              key={i}
              title={feature.title}
              description={feature.description}
              index={i}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
