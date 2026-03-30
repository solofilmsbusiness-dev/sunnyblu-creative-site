"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen flex items-center justify-center overflow-hidden noise-overlay"
    >
      {/* Video background */}
      <motion.div className="absolute inset-0" style={{ scale }}>
        {/* Fallback gradient base (always rendered) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#111] to-[#0a0a0a]" />

        {/* Fallback image */}
        {!videoLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1a1510] to-[#0a0a0a]" />
        )}

        {/* Looping video background */}
        {!videoError && (
          <video
            autoPlay
            loop
            muted
            playsInline
            onCanPlayThrough={() => setVideoLoaded(true)}
            onError={() => setVideoError(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] ${
              videoLoaded ? "opacity-40" : "opacity-0"
            }`}
            poster=""
            aria-hidden="true"
          >
            {/* Replace these with your actual reel files in /public */}
            <source src="/reel.webm" type="video/webm" />
            <source src="/reel.mp4" type="video/mp4" />
          </video>
        )}

        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 via-[#0a0a0a]/40 to-[#0a0a0a]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/60 via-transparent to-[#0a0a0a]/60" />

        {/* Cinematic gold light leak */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#c9a84c]/[0.04] rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#c9a84c]/[0.03] rounded-full blur-[120px]" />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-[1100px] mx-auto px-6 md:px-12 text-center"
      >
        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="w-12 h-[1px] bg-[#c9a84c]" />
          <span className="text-[#c9a84c] text-xs uppercase tracking-[0.35em] font-medium">
            Art &middot; Design &middot; Social Impact
          </span>
          <div className="w-12 h-[1px] bg-[#c9a84c]" />
        </motion.div>

        {/* Main Heading */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-playfair)] text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] font-bold leading-[0.9] tracking-tight"
          >
            <span className="block text-white">We Craft</span>
          </motion.h1>
        </div>
        <div className="overflow-hidden mt-2">
          <motion.h1
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-playfair)] text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] font-bold leading-[0.9] tracking-tight"
          >
            <span className="text-gradient-gold italic">Bold</span>{" "}
            <span className="text-white">Narratives</span>
          </motion.h1>
        </div>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-8 text-lg md:text-xl text-[#8a8a8a] max-w-[600px] mx-auto leading-relaxed"
        >
          A creative agency at the intersection of art, culture, and social
          change. We design experiences that move communities forward.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <a
            href="#work"
            className="group relative px-10 py-4 bg-[#c9a84c] text-[#0a0a0a] text-sm uppercase tracking-[0.2em] font-semibold overflow-hidden transition-transform duration-300 hover:scale-105"
          >
            <span className="relative z-10">View Our Work</span>
            <div className="absolute inset-0 bg-[#e4c76b] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </a>
          <a
            href="#about"
            className="group px-10 py-4 border border-white/20 text-white text-sm uppercase tracking-[0.2em] hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all duration-500"
          >
            Our Story
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#8a8a8a]">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="text-[#c9a84c]" />
        </motion.div>
      </motion.div>

      {/* Side text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2"
      >
        <span
          className="text-[10px] uppercase tracking-[0.4em] text-[#8a8a8a]/40"
          style={{ writingMode: "vertical-rl" }}
        >
          SunnyBlu Creative Agency &copy; 2026
        </span>
      </motion.div>
    </section>
  );
}
