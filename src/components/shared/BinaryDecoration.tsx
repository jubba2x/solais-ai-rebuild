"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BINARY_STRINGS } from "@/lib/constants";

interface BinaryItem {
  text: string;
  x: number;
  y: number;
  speed: number;
  opacity: number;
  size: number;
}

export default function BinaryDecoration() {
  const [items, setItems] = useState<BinaryItem[]>([]);

  useEffect(() => {
    const generated = BINARY_STRINGS.map((text, i) => ({
      text,
      x: 10 + Math.random() * 80,
      y: 5 + (i / BINARY_STRINGS.length) * 90,
      speed: 15 + Math.random() * 25,
      opacity: 0.06 + Math.random() * 0.1,
      size: 10 + Math.random() * 4,
    }));
    setItems(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {items.map((item, i) => (
        <motion.span
          key={i}
          className="absolute font-mono text-accent/20 select-none"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            fontSize: `${item.size}px`,
            opacity: item.opacity,
          }}
          animate={{
            y: [0, -30, 0],
          }}
          transition={{
            duration: item.speed,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {item.text}
        </motion.span>
      ))}
    </div>
  );
}
