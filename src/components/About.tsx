"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const stats = [
  { value: "150+", label: "Projects Delivered" },
  { value: "12", label: "Years of Impact" },
  { value: "40+", label: "Cultural Partners" },
  { value: "8", label: "Countries Reached" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-32 md:py-44 overflow-hidden"
    >
      {/* Top border */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a84c]/20 to-transparent" />

      {/* Floating accent orb */}
      <motion.div
        style={{ y: parallaxY }}
        className="absolute -right-32 top-1/4 w-[500px] h-[500px] bg-[#c9a84c]/[0.03] rounded-full blur-[150px] pointer-events-none"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Text content */}
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-[#c9a84c] text-xs uppercase tracking-[0.35em] block mb-4"
            >
              Our Story
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05]"
            >
              Where Art Meets
              <br />
              <span className="text-gradient-gold italic">Purpose</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 space-y-6"
            >
              <p className="text-[#8a8a8a] text-lg leading-relaxed">
                SunnyBlu was born from a simple belief: creativity should serve a
                greater purpose. Founded in Brooklyn, we&apos;re a collective of
                artists, designers, and strategists who believe that bold visual
                storytelling can move culture forward.
              </p>
              <p className="text-[#8a8a8a] text-lg leading-relaxed">
                We partner with organizations, brands, and movements that are
                shaping a more equitable world — crafting identities, campaigns,
                and experiences that don&apos;t just look beautiful, but{" "}
                <span className="text-[#c9a84c]">mean something</span>.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-10"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 text-[#c9a84c] text-sm uppercase tracking-[0.2em] font-medium"
              >
                <span>Start a Conversation</span>
                <span className="inline-block w-8 h-[1px] bg-[#c9a84c] group-hover:w-14 transition-all duration-500" />
              </a>
            </motion.div>
          </div>

          {/* Right — Visual element + Stats */}
          <div>
            {/* Abstract visual block */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative aspect-[4/5] mb-16"
            >
              {/* Layered abstract composition */}
              <div className="absolute inset-0 border border-[#c9a84c]/10" />
              <div className="absolute inset-4 border border-[#c9a84c]/20" />
              <div className="absolute inset-8 bg-gradient-to-br from-[#c9a84c]/[0.06] to-transparent" />

              {/* Interior pattern */}
              <div
                className="absolute inset-12 opacity-[0.04]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, #c9a84c 0, #c9a84c 1px, transparent 0, transparent 20px)",
                }}
              />

              {/* Center focal point */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="w-32 h-32 border border-[#c9a84c]/30 rotate-45" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-[#c9a84c]/10 rotate-45" />
                  </div>
                </div>
              </div>

              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[#c9a84c]/40" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[#c9a84c]/40" />

              {/* Text overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="text-[10px] uppercase tracking-[0.4em] text-[#c9a84c]/40">
                  Est. 2014 &middot; Brooklyn, NY
                </div>
              </div>
            </motion.div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                  className="group"
                >
                  <div className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-gradient-gold">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-[#8a8a8a] text-sm uppercase tracking-[0.15em]">
                    {stat.label}
                  </div>
                  <div className="mt-3 w-8 h-[1px] bg-[#c9a84c]/30 group-hover:w-full transition-all duration-700" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
