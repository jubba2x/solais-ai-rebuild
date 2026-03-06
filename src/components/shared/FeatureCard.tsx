"use client";

import { motion } from "framer-motion";
import { staggerItem } from "@/lib/animations";

interface FeatureCardProps {
  title: string;
  description: string;
  index?: number;
}

export default function FeatureCard({ title, description }: FeatureCardProps) {
  return (
    <motion.div
      variants={staggerItem}
      className="group relative border border-grid p-8 bg-bg/50 backdrop-blur-sm hover:border-accent/30 transition-colors duration-500"
    >
      <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/[0.03] transition-colors duration-500" />
      <h3 className="relative text-sm font-bold tracking-[0.15em] uppercase mb-4">
        {title}
      </h3>
      <p className="relative text-xs leading-relaxed tracking-wide opacity-70">
        {description}
      </p>
    </motion.div>
  );
}
