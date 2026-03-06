"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, SITE } from "@/lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        scrolled ? "bg-bg/90 backdrop-blur-md border-b border-grid" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
        <a href="#" className="text-lg font-bold tracking-[0.2em] uppercase">
          {SITE.name}
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1 text-xs tracking-[0.15em] uppercase">
          {NAV_LINKS.map((link, i) => (
            <span key={link.label} className="flex items-center">
              {i > 0 && <span className="mx-3 text-accent/40">/</span>}
              <a
                href={link.href}
                className="hover:text-accent transition-colors duration-300"
              >
                {link.label}
              </a>
            </span>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:flex items-center px-5 py-2.5 bg-text text-text-light text-xs tracking-[0.15em] uppercase hover:bg-accent transition-colors duration-300"
        >
          GET STARTED
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span className={`w-5 h-px bg-text transition-transform duration-300 ${menuOpen ? "rotate-45 translate-y-[3.5px]" : ""}`} />
          <span className={`w-5 h-px bg-text transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`w-5 h-px bg-text transition-transform duration-300 ${menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-bg/95 backdrop-blur-md border-b border-grid overflow-hidden"
          >
            <div className="flex flex-col px-6 py-6 gap-4 text-sm tracking-[0.15em] uppercase">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center px-5 py-3 bg-text text-text-light text-xs tracking-[0.15em] mt-2"
              >
                GET STARTED
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
