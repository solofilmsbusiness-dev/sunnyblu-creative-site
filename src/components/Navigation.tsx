"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Play } from "lucide-react";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [reelHover, setReelHover] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Play/pause reel preview on hover
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reelHover) {
      video.play().catch(() => {});
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [reelHover]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 md:px-12 py-5">
          {/* Logo */}
          <a href="#" className="relative group">
            <span className="font-[family-name:var(--font-playfair)] text-2xl font-bold tracking-tight">
              <span className="text-gradient-gold">Sunny</span>
              <span className="text-white">Blu</span>
            </span>
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#c9a84c] transition-all duration-500 group-hover:w-full" />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {/* Reel preview thumbnail */}
            <div
              className="relative group/reel cursor-pointer"
              onMouseEnter={() => setReelHover(true)}
              onMouseLeave={() => setReelHover(false)}
            >
              <div className="flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-[#8a8a8a] hover:text-white transition-colors duration-300">
                <Play size={12} className="text-[#c9a84c]" />
                <span className="text-[10px]">Reel</span>
              </div>

              {/* Hover video preview */}
              <AnimatePresence>
                {reelHover && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className="absolute top-full mt-3 left-1/2 -translate-x-1/2 w-[240px] overflow-hidden border border-white/10 shadow-2xl shadow-black/60"
                  >
                    <div className="relative aspect-video bg-[#111]">
                      <video
                        ref={videoRef}
                        muted
                        playsInline
                        loop
                        className="absolute inset-0 w-full h-full object-cover"
                        aria-hidden="true"
                      >
                        <source src="/reel.webm" type="video/webm" />
                        <source src="/reel.mp4" type="video/mp4" />
                      </video>
                      {/* Fallback gradient if no video */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#c9a84c]/20 via-[#111] to-[#0a0a0a]" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-8 h-8 border border-[#c9a84c]/50 rounded-full flex items-center justify-center bg-[#0a0a0a]/40 backdrop-blur-sm">
                          <Play
                            size={10}
                            className="text-[#c9a84c] ml-0.5"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="bg-[#0a0a0a] px-3 py-2 border-t border-white/5">
                      <span className="text-[9px] uppercase tracking-[0.25em] text-[#8a8a8a]">
                        2026 Commercial Reel
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="w-[1px] h-4 bg-white/10" />

            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative text-sm uppercase tracking-[0.2em] text-[#8a8a8a] hover:text-white transition-colors duration-300 group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#c9a84c] transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
            <a
              href="#contact"
              className="ml-4 px-6 py-2.5 border border-[#c9a84c]/40 text-[#c9a84c] text-sm uppercase tracking-[0.15em] hover:bg-[#c9a84c] hover:text-[#0a0a0a] transition-all duration-500"
            >
              Let&apos;s Talk
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden relative z-50 text-white"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-40 bg-[#0a0a0a] flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="font-[family-name:var(--font-playfair)] text-4xl text-white hover:text-[#c9a84c] transition-colors duration-300"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="mt-4 px-8 py-3 border border-[#c9a84c] text-[#c9a84c] text-lg tracking-[0.15em] uppercase hover:bg-[#c9a84c] hover:text-[#0a0a0a] transition-all duration-500"
              >
                Let&apos;s Talk
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
