"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Play, X } from "lucide-react";
import VimeoEmbed from "./VimeoEmbed";

const categories = ["All", "Branding", "Film", "Digital", "Campaign"];

const projects = [
  {
    title: "Roots & Revival",
    category: "Branding",
    description:
      "Cultural heritage brand identity for a Pan-African arts collective",
    year: "2025",
    color: "#c9a84c",
    size: "large",
    vimeoId: "824804225",
  },
  {
    title: "Voices Unheard",
    category: "Film",
    description:
      "Documentary series highlighting grassroots activism in urban communities",
    year: "2025",
    color: "#7a9e7e",
    size: "small",
    vimeoId: "783455878",
  },
  {
    title: "The Equity Index",
    category: "Digital",
    description:
      "Interactive data platform visualizing social equity metrics across cities",
    year: "2024",
    color: "#8b7ec8",
    size: "small",
    vimeoId: "727951677",
  },
  {
    title: "Liberation Type",
    category: "Branding",
    description:
      "Custom typeface and identity system for a social justice publishing house",
    year: "2024",
    color: "#c97a4c",
    size: "large",
    vimeoId: "848057132",
  },
  {
    title: "Rise Together",
    category: "Campaign",
    description:
      "Multi-platform advocacy campaign for youth empowerment across 5 cities",
    year: "2024",
    color: "#4c8ec9",
    size: "small",
    vimeoId: "810510834",
  },
  {
    title: "Spectrum Gallery",
    category: "Digital",
    description:
      "Immersive virtual exhibition platform for emerging BIPOC artists",
    year: "2023",
    color: "#c94c7a",
    size: "small",
    vimeoId: "793745722",
  },
];

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("All");
  const [expandedVideo, setExpandedVideo] = useState<string | null>(null);

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative py-32 md:py-44 noise-overlay"
    >
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a84c]/20 to-transparent" />

      {/* Background orb */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#c9a84c]/[0.02] rounded-full blur-[200px] pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 md:mb-24">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-[#c9a84c] text-xs uppercase tracking-[0.35em] block mb-4"
            >
              Selected Work
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl lg:text-7xl font-bold"
            >
              Projects That
              <br />
              <span className="text-gradient-gold italic">Move Culture</span>
            </motion.h2>
          </div>
        </div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap gap-3 mb-16"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 text-xs uppercase tracking-[0.2em] border transition-all duration-500 ${
                activeFilter === cat
                  ? "border-[#c9a84c] bg-[#c9a84c] text-[#0a0a0a]"
                  : "border-white/10 text-[#8a8a8a] hover:border-[#c9a84c]/40 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`group relative ${
                  project.size === "large" ? "md:col-span-2" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden border border-white/[0.05] hover:border-[#c9a84c]/20 transition-all duration-700 ${
                    project.size === "large"
                      ? "aspect-[21/9]"
                      : "aspect-[16/10]"
                  }`}
                >
                  {/* Vimeo video embed (background) */}
                  <div className="absolute inset-0 bg-[#111]">
                    <div className="absolute inset-0 scale-[1.02] group-hover:scale-100 transition-transform duration-700">
                      <VimeoEmbed
                        vimeoId={project.vimeoId}
                        title={project.title}
                        className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity duration-700 pointer-events-none"
                      />
                    </div>

                    {/* Gradient overlays on top of video */}
                    <div
                      className="absolute inset-0 opacity-60 group-hover:opacity-40 transition-opacity duration-700"
                      style={{
                        background: `linear-gradient(135deg, #0a0a0a 0%, ${project.color}15 50%, #0a0a0a 100%)`,
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />

                    {/* Geometric elements */}
                    <div
                      className="absolute top-8 right-8 w-24 h-24 border opacity-10 group-hover:opacity-30 group-hover:rotate-[15deg] transition-all duration-700"
                      style={{ borderColor: project.color }}
                    />
                    <div
                      className="absolute bottom-12 left-12 w-16 h-16 opacity-5 group-hover:opacity-15 transition-all duration-700"
                      style={{ background: project.color }}
                    />

                    {/* Grid lines */}
                    <div
                      className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-700"
                      style={{
                        backgroundImage: `linear-gradient(${project.color}40 1px, transparent 1px), linear-gradient(90deg, ${project.color}40 1px, transparent 1px)`,
                        backgroundSize: "60px 60px",
                      }}
                    />
                  </div>

                  {/* Content overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <span
                            className="text-[10px] uppercase tracking-[0.3em] font-medium"
                            style={{ color: project.color }}
                          >
                            {project.category}
                          </span>
                          <span className="text-[#8a8a8a]/40 text-xs">
                            {project.year}
                          </span>
                        </div>
                        <h3 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl lg:text-4xl font-bold text-white group-hover:text-[#e4c76b] transition-colors duration-500">
                          {project.title}
                        </h3>
                        <p className="mt-3 text-[#8a8a8a] text-sm md:text-base max-w-lg leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                          {project.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        {/* Play button */}
                        <button
                          onClick={() => setExpandedVideo(project.vimeoId)}
                          className="hidden md:flex items-center justify-center w-12 h-12 border border-white/10 group-hover:border-[#c9a84c]/60 hover:bg-[#c9a84c] transition-all duration-500 cursor-pointer"
                          aria-label={`Play ${project.title} video`}
                        >
                          <Play
                            size={16}
                            className="text-white/40 group-hover:text-white hover:text-[#0a0a0a] transition-colors duration-500 ml-0.5"
                          />
                        </button>
                        {/* Arrow link */}
                        <div className="hidden md:flex items-center justify-center w-12 h-12 border border-white/10 group-hover:border-[#c9a84c] group-hover:bg-[#c9a84c] transition-all duration-500 cursor-pointer">
                          <ArrowUpRight
                            size={18}
                            className="text-white/40 group-hover:text-[#0a0a0a] transition-colors duration-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Fullscreen video modal */}
      <AnimatePresence>
        {expandedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-[#0a0a0a]/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
            onClick={() => setExpandedVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[1200px]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setExpandedVideo(null)}
                className="absolute -top-12 right-0 text-white/60 hover:text-white transition-colors duration-300 flex items-center gap-2"
                aria-label="Close video"
              >
                <span className="text-xs uppercase tracking-[0.2em]">
                  Close
                </span>
                <X size={18} />
              </button>

              {/* Video player */}
              <div className="border border-white/10">
                <VimeoEmbed
                  vimeoId={expandedVideo}
                  title="Project video"
                  autoplay
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
