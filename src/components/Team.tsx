"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const team = [
  {
    name: "Amara Osei",
    role: "Founder & Creative Director",
    bio: "Visionary artist and strategist with 15 years shaping cultural brands.",
    initial: "AO",
  },
  {
    name: "Malik Jefferson",
    role: "Head of Film & Motion",
    bio: "Award-winning filmmaker telling stories that communities see themselves in.",
    initial: "MJ",
  },
  {
    name: "Sofia Reyes",
    role: "Design Director",
    bio: "Brand architect turning purpose-driven missions into visual languages.",
    initial: "SR",
  },
  {
    name: "Kai Nakamura",
    role: "Digital Lead",
    bio: "Technologist building immersive experiences at the edge of art and code.",
    initial: "KN",
  },
];

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      id="team"
      className="relative py-32 md:py-44 overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a84c]/20 to-transparent" />

      {/* Ambient light */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#c9a84c]/[0.02] rounded-full blur-[180px] pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-20 md:mb-28">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[#c9a84c] text-xs uppercase tracking-[0.35em] block mb-4"
          >
            The Collective
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl lg:text-7xl font-bold"
          >
            The Minds
            <br />
            <span className="text-gradient-gold italic">Behind the Work</span>
          </motion.h2>
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 * i }}
              className="group relative border border-white/[0.05] hover:border-[#c9a84c]/20 transition-all duration-700"
            >
              {/* Abstract portrait area */}
              <div className="relative aspect-[3/4] overflow-hidden bg-[#111]">
                {/* Gradient identity */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#c9a84c]/[0.04] via-transparent to-[#c9a84c]/[0.02] group-hover:from-[#c9a84c]/[0.08] group-hover:to-[#c9a84c]/[0.04] transition-all duration-700" />

                {/* Monogram */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-[family-name:var(--font-playfair)] text-7xl md:text-8xl font-bold text-white/[0.04] group-hover:text-[#c9a84c]/[0.12] transition-all duration-700 select-none">
                    {member.initial}
                  </span>
                </div>

                {/* Decorative lines */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#0a0a0a] to-transparent" />

                {/* Corner accent */}
                <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-[#c9a84c]/0 group-hover:border-[#c9a84c]/30 transition-all duration-700" />
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-white group-hover:text-[#e4c76b] transition-colors duration-500">
                  {member.name}
                </h3>
                <p className="mt-1 text-[#c9a84c]/70 text-xs uppercase tracking-[0.15em]">
                  {member.role}
                </p>
                <p className="mt-3 text-[#8a8a8a] text-sm leading-relaxed">
                  {member.bio}
                </p>
                <div className="mt-4 w-0 h-[1px] bg-[#c9a84c] group-hover:w-8 transition-all duration-700" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
