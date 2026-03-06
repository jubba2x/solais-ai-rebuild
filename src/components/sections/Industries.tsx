"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import PillTag from "@/components/shared/PillTag";
import { INDUSTRIES } from "@/lib/constants";
import { blurReveal } from "@/lib/animations";

export default function Industries() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0.2, 0.8], ["0%", "-50%"]);

  return (
    <section
      id="industries"
      ref={sectionRef}
      className="relative py-32 md:py-40 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <PillTag label="INDUSTRIES ||" />

        <motion.h2
          variants={blurReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-8 text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight"
        >
          FIND YOUR INDUSTRY
        </motion.h2>
      </div>

      {/* Horizontal scroll carousel */}
      <div className="mt-16 overflow-hidden">
        <motion.div
          style={{ x }}
          className="flex gap-6 pl-6 md:pl-12"
        >
          {INDUSTRIES.map((industry, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative flex-shrink-0 w-[300px] md:w-[380px] border border-grid p-8 md:p-10 bg-bg/50 backdrop-blur-sm hover:border-accent/30 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/[0.03] transition-colors duration-500" />

              <span className="relative text-[9px] tracking-[0.3em] uppercase text-accent/60">
                {String(i + 1).padStart(2, "0")}
              </span>

              <h3 className="relative mt-4 text-lg md:text-xl font-bold uppercase tracking-[0.1em]">
                {industry.title}
              </h3>

              <p className="relative mt-4 text-xs leading-relaxed tracking-wide opacity-70">
                {industry.description}
              </p>

              <div className="relative mt-8 flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-accent group-hover:gap-3 transition-all duration-300">
                <span>LEARN MORE</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Edge gradient masks */}
      <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-bg to-transparent pointer-events-none z-10" />
    </section>
  );
}
