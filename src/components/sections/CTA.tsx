"use client";

import { motion } from "framer-motion";
import { CTA as CTA_DATA } from "@/lib/constants";
import { blurReveal, fadeUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function CTA() {
  return (
    <section
      id="contact"
      className="relative py-32 md:py-40 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 50%, rgba(107,45,62,0.08) 0%, transparent 70%)",
      }}
    >
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: headline + body */}
          <div>
            <motion.h2
              variants={blurReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.95]"
            >
              {CTA_DATA.headline[0]}
              <br />
              <span className="inline-block ml-8 md:ml-16">
                &mdash; {CTA_DATA.headline[1]}
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-8 text-xs md:text-sm leading-relaxed tracking-wide max-w-md opacity-70"
            >
              {CTA_DATA.body}
            </motion.p>

            {/* Steps recap */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-12 flex flex-col gap-4"
            >
              {CTA_DATA.steps.map((step, i) => (
                <motion.div
                  key={i}
                  variants={staggerItem}
                  className="flex items-center gap-4"
                >
                  <span className="flex items-center justify-center w-8 h-8 border border-accent/30 text-[10px] font-bold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs tracking-[0.15em] uppercase">{step}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center"
          >
            <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-[9px] tracking-[0.3em] uppercase opacity-50">
                    FIRST NAME
                  </label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-grid py-3 text-sm tracking-wide focus:border-accent focus:outline-none transition-colors"
                    placeholder="John"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[9px] tracking-[0.3em] uppercase opacity-50">
                    LAST NAME
                  </label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-grid py-3 text-sm tracking-wide focus:border-accent focus:outline-none transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[9px] tracking-[0.3em] uppercase opacity-50">
                  EMAIL
                </label>
                <input
                  type="email"
                  className="w-full bg-transparent border-b border-grid py-3 text-sm tracking-wide focus:border-accent focus:outline-none transition-colors"
                  placeholder="john@company.com"
                />
              </div>

              <button
                type="submit"
                className="mt-4 w-full py-4 bg-text text-text-light text-xs tracking-[0.2em] uppercase hover:bg-accent transition-colors duration-300"
              >
                {CTA_DATA.cta}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
