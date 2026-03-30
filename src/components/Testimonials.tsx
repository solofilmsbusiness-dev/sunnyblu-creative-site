"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "SunnyBlu didn't just design our brand — they gave our movement a visual language that people instantly feel connected to. The work transcends aesthetics.",
    name: "Dr. Jasmine Carter",
    title: "Executive Director, The Equity Collective",
  },
  {
    quote:
      "Working with this team was transformative. They understood our mission before we could fully articulate it, and translated it into something powerful and beautiful.",
    name: "Marcus Williams",
    title: "Founder, Liberation Press",
  },
  {
    quote:
      "Every frame, every pixel, every word — intentional. SunnyBlu operates at a level where creativity and cultural intelligence are inseparable.",
    name: "Priya Mehta",
    title: "Creative Lead, RISE NYC",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-44 overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a84c]/20 to-transparent" />

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0d0d0a] to-[#0a0a0a]" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#c9a84c]/[0.02] rounded-full blur-[180px] pointer-events-none" />

      <div className="relative z-10 max-w-[1000px] mx-auto px-6 md:px-12">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-4 mb-16"
        >
          <div className="w-12 h-[1px] bg-[#c9a84c]/30" />
          <span className="text-[#c9a84c] text-xs uppercase tracking-[0.35em]">
            What They Say
          </span>
          <div className="w-12 h-[1px] bg-[#c9a84c]/30" />
        </motion.div>

        {/* Quote icon */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center mb-10"
        >
          <Quote
            size={40}
            className="text-[#c9a84c]/20"
            strokeWidth={1}
          />
        </motion.div>

        {/* Testimonial content */}
        <div className="relative min-h-[280px] md:min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <p className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl lg:text-3xl text-white/90 leading-relaxed italic">
                &ldquo;{testimonials[current].quote}&rdquo;
              </p>
              <div className="mt-10">
                <div className="text-white text-sm font-medium">
                  {testimonials[current].name}
                </div>
                <div className="text-[#c9a84c]/60 text-xs uppercase tracking-[0.15em] mt-1">
                  {testimonials[current].title}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6 mt-12">
          <button
            onClick={prev}
            className="w-10 h-10 border border-white/10 hover:border-[#c9a84c] flex items-center justify-center transition-all duration-500"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={16} className="text-[#8a8a8a]" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-8 h-[2px] transition-all duration-500 ${
                  i === current ? "bg-[#c9a84c]" : "bg-white/10"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 border border-white/10 hover:border-[#c9a84c] flex items-center justify-center transition-all duration-500"
            aria-label="Next testimonial"
          >
            <ChevronRight size={16} className="text-[#8a8a8a]" />
          </button>
        </div>
      </div>
    </section>
  );
}
