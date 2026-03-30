"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Palette, Film, Megaphone, PenTool, Globe, Sparkles } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Brand Identity",
    description:
      "Strategic visual systems that embody your mission and resonate with communities that matter.",
    number: "01",
  },
  {
    icon: Film,
    title: "Film & Motion",
    description:
      "Cinematic storytelling that captures authentic narratives and drives cultural conversation.",
    number: "02",
  },
  {
    icon: Megaphone,
    title: "Campaign Design",
    description:
      "Purpose-driven campaigns that amplify voices, spark dialogue, and inspire collective action.",
    number: "03",
  },
  {
    icon: PenTool,
    title: "Art Direction",
    description:
      "Bold creative vision that transforms abstract ideas into powerful visual experiences.",
    number: "04",
  },
  {
    icon: Globe,
    title: "Digital Experience",
    description:
      "Immersive web and interactive platforms that connect people to purpose through technology.",
    number: "05",
  },
  {
    icon: Sparkles,
    title: "Cultural Strategy",
    description:
      "Research-driven insights that position your brand at the intersection of culture and impact.",
    number: "06",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-32 md:py-44 noise-overlay"
    >
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a84c]/20 to-transparent" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 md:mb-28">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-[#c9a84c] text-xs uppercase tracking-[0.35em] block mb-4"
            >
              What We Do
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl lg:text-7xl font-bold"
            >
              Services Built
              <br />
              <span className="text-gradient-gold italic">for Impact</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 md:mt-0 text-[#8a8a8a] max-w-md text-lg leading-relaxed"
          >
            Every project is a chance to create something meaningful. We blend
            artistry with strategy to build work that matters.
          </motion.p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
          {services.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 * i }}
              className="group relative p-8 md:p-10 border border-white/[0.05] hover:border-[#c9a84c]/30 transition-all duration-700 cursor-pointer"
            >
              {/* Hover background */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#c9a84c]/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative z-10">
                {/* Number */}
                <span className="text-[#c9a84c]/20 text-sm font-mono tracking-wider">
                  {service.number}
                </span>

                {/* Icon */}
                <div className="mt-6 mb-6">
                  <service.icon
                    size={28}
                    className="text-[#c9a84c]/60 group-hover:text-[#c9a84c] transition-colors duration-500"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Title */}
                <h3 className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl font-semibold text-white mb-4 group-hover:text-[#e4c76b] transition-colors duration-500">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-[#8a8a8a] text-sm leading-relaxed group-hover:text-[#aaa] transition-colors duration-500">
                  {service.description}
                </p>

                {/* Bottom line */}
                <div className="mt-8 w-0 h-[1px] bg-[#c9a84c] group-hover:w-12 transition-all duration-700" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
