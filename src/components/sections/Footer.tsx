"use client";

import { motion } from "framer-motion";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function Footer() {
  return (
    <footer className="relative py-20 md:py-28 border-t border-grid">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-[1400px] mx-auto px-6 md:px-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand column */}
          <motion.div variants={staggerItem}>
            <h3 className="text-2xl font-bold tracking-[0.2em] uppercase">
              {SITE.name}
            </h3>
            <p className="mt-4 text-xs leading-relaxed tracking-wide opacity-50 max-w-xs">
              People don&apos;t search for information the way they used to. They ask
              questions, and AI answers.
            </p>
          </motion.div>

          {/* Explore column */}
          <motion.div variants={staggerItem}>
            <h4 className="text-[10px] tracking-[0.3em] uppercase opacity-40 mb-6">
              EXPLORE
            </h4>
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs tracking-[0.15em] uppercase opacity-70 hover:opacity-100 hover:text-accent transition-all duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Legal column */}
          <motion.div variants={staggerItem}>
            <h4 className="text-[10px] tracking-[0.3em] uppercase opacity-40 mb-6">
              LEGAL
            </h4>
            <div className="flex flex-col gap-3">
              <a href="#" className="text-xs tracking-[0.15em] uppercase opacity-70 hover:opacity-100 hover:text-accent transition-all duration-300">
                TERMS & CONDITIONS
              </a>
              <a href="#" className="text-xs tracking-[0.15em] uppercase opacity-70 hover:opacity-100 hover:text-accent transition-all duration-300">
                PRIVACY POLICY
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          variants={staggerItem}
          className="mt-16 pt-8 border-t border-grid flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase opacity-30">
            &copy; {new Date().getFullYear()} {SITE.name}. ALL RIGHTS RESERVED.
          </span>
          <span className="text-[10px] tracking-[0.2em] uppercase opacity-30">
            SITE BY THE START
          </span>
        </motion.div>
      </motion.div>
    </footer>
  );
}
