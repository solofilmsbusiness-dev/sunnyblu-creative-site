"use client";

import { motion } from "framer-motion";

const words = [
  "Brand Identity",
  "Film & Motion",
  "Art Direction",
  "Cultural Strategy",
  "Digital Experience",
  "Campaign Design",
  "Social Impact",
  "Visual Storytelling",
];

export default function Marquee() {
  return (
    <div className="relative py-8 overflow-hidden border-y border-white/[0.03]">
      <motion.div
        animate={{ x: [0, -2400] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="flex whitespace-nowrap gap-0"
      >
        {[...words, ...words, ...words, ...words].map((word, i) => (
          <span key={i} className="flex items-center">
            <span className="text-sm md:text-base uppercase tracking-[0.25em] text-white/10 font-medium px-8">
              {word}
            </span>
            <span className="w-1.5 h-1.5 bg-[#c9a84c]/20 rotate-45 flex-shrink-0" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
