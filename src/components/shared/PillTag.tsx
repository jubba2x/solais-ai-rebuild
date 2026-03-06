"use client";

import { motion } from "framer-motion";
import { clipReveal } from "@/lib/animations";

interface PillTagProps {
  label: string;
  stepNumber?: string;
  variant?: "light" | "dark";
}

export default function PillTag({ label, stepNumber, variant = "light" }: PillTagProps) {
  return (
    <motion.div
      variants={clipReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={`inline-flex items-center gap-2 px-4 py-1.5 border text-[10px] tracking-[0.2em] uppercase ${
        variant === "dark"
          ? "bg-text-light/10 border-text-light/20 text-text-light"
          : "bg-pill-bg border-pill-border text-accent"
      }`}
    >
      {stepNumber && <span className="font-bold">{stepNumber}</span>}
      <span>{label}</span>
    </motion.div>
  );
}
