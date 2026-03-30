"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-8 border-t border-white/[0.05]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Top section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-16">
          {/* Logo */}
          <div>
            <span className="font-[family-name:var(--font-playfair)] text-3xl font-bold tracking-tight">
              <span className="text-gradient-gold">Sunny</span>
              <span className="text-white">Blu</span>
            </span>
            <p className="mt-3 text-[#8a8a8a] text-sm max-w-xs leading-relaxed">
              A creative agency at the intersection of art, culture, and social
              impact.
            </p>
          </div>

          {/* Back to top */}
          <motion.a
            href="#"
            whileHover={{ y: -4 }}
            className="mt-8 md:mt-0 group flex items-center gap-3 text-[#8a8a8a] text-xs uppercase tracking-[0.2em] hover:text-[#c9a84c] transition-colors duration-300"
          >
            <span>Back to Top</span>
            <div className="w-10 h-10 border border-white/10 group-hover:border-[#c9a84c] flex items-center justify-center transition-all duration-500">
              <ArrowUp size={14} />
            </div>
          </motion.a>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#c9a84c] mb-4">
              Navigation
            </h4>
            <div className="space-y-3">
              {["Work", "Services", "About", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block text-[#8a8a8a] text-sm hover:text-white transition-colors duration-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#c9a84c] mb-4">
              Services
            </h4>
            <div className="space-y-3">
              {[
                "Brand Identity",
                "Film & Motion",
                "Campaign Design",
                "Digital Experience",
              ].map((link) => (
                <span
                  key={link}
                  className="block text-[#8a8a8a] text-sm"
                >
                  {link}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#c9a84c] mb-4">
              Social
            </h4>
            <div className="space-y-3">
              {["Instagram", "Behance", "LinkedIn", "Vimeo"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block text-[#8a8a8a] text-sm hover:text-white transition-colors duration-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#c9a84c] mb-4">
              Contact
            </h4>
            <div className="space-y-3">
              <span className="block text-[#8a8a8a] text-sm">
                hello@sunnyblu.co
              </span>
              <span className="block text-[#8a8a8a] text-sm">
                Brooklyn, NY
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.05] flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-[#8a8a8a]/40 text-xs tracking-wider">
            &copy; 2026 SunnyBlu Creative Agency. All rights reserved.
          </span>
          <span className="text-[#8a8a8a]/20 text-[10px] uppercase tracking-[0.3em]">
            Designed with purpose
          </span>
        </div>
      </div>
    </footer>
  );
}
