"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import PillTag from "@/components/shared/PillTag";
import { STEPS } from "@/lib/constants";
import { blurReveal, fadeUp } from "@/lib/animations";

const Scene = dynamic(() => import("@/components/three/Scene"), { ssr: false });

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-32 md:py-40 overflow-hidden">
      {/* Floating 3D cubes background */}
      <div className="absolute inset-0 opacity-40">
        <Scene variant="steps" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12">
        {STEPS.map((step, i) => (
          <motion.div
            key={step.number}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className={`relative ${i > 0 ? "mt-24 md:mt-32" : ""}`}
          >
            {/* Large watermark number */}
            <div
              className="absolute -top-8 md:-top-16 right-0 md:right-12 text-[8rem] md:text-[14rem] font-bold text-text/[0.03] leading-none select-none pointer-events-none"
              aria-hidden="true"
            >
              {step.number}
            </div>

            <div className="relative">
              <PillTag label={`${step.label} ||`} stepNumber={step.number} />

              <motion.h3
                variants={blurReveal}
                className="mt-6 text-3xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight"
              >
                {step.title}
              </motion.h3>

              <motion.p
                variants={fadeUp}
                className="mt-6 text-xs md:text-sm leading-relaxed tracking-wide max-w-lg opacity-70"
              >
                {step.description}
              </motion.p>
            </div>

            {/* Divider line */}
            {i < STEPS.length - 1 && (
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="mt-16 md:mt-20 h-px bg-grid origin-left"
              />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
