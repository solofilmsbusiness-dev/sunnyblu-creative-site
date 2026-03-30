"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-32 md:py-44 noise-overlay overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a84c]/20 to-transparent" />

      {/* Large ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[#c9a84c]/[0.03] rounded-full blur-[200px] pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
          {/* Left — CTA */}
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-[#c9a84c] text-xs uppercase tracking-[0.35em] block mb-4"
            >
              Get In Touch
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05]"
            >
              Let&apos;s Create
              <br />
              <span className="text-gradient-gold italic">Something Bold</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 text-[#8a8a8a] text-lg leading-relaxed max-w-md"
            >
              Have a project that needs bold creative direction? We&apos;d love to
              hear about it. Every great collaboration starts with a conversation.
            </motion.p>

            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-12 space-y-6"
            >
              <a
                href="mailto:hello@sunnyblu.co"
                className="group flex items-center gap-4"
              >
                <div className="w-12 h-12 border border-[#c9a84c]/30 flex items-center justify-center group-hover:bg-[#c9a84c] group-hover:border-[#c9a84c] transition-all duration-500">
                  <Mail
                    size={18}
                    className="text-[#c9a84c] group-hover:text-[#0a0a0a] transition-colors duration-500"
                  />
                </div>
                <div>
                  <div className="text-white text-sm group-hover:text-[#e4c76b] transition-colors duration-300">
                    hello@sunnyblu.co
                  </div>
                  <div className="text-[#8a8a8a] text-xs mt-0.5">
                    New business inquiries
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 border border-[#c9a84c]/30 flex items-center justify-center">
                  <MapPin size={18} className="text-[#c9a84c]" />
                </div>
                <div>
                  <div className="text-white text-sm">Brooklyn, New York</div>
                  <div className="text-[#8a8a8a] text-xs mt-0.5">
                    Working globally
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-12 flex gap-6"
            >
              {["Instagram", "Behance", "LinkedIn", "Vimeo"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="group flex items-center gap-1 text-[#8a8a8a] text-xs uppercase tracking-[0.15em] hover:text-[#c9a84c] transition-colors duration-300"
                >
                  {social}
                  <ArrowUpRight
                    size={10}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right — Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="group">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-[#8a8a8a] block mb-3">
                    Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-white/10 pb-3 text-white text-sm focus:outline-none focus:border-[#c9a84c] transition-colors duration-500 placeholder:text-[#8a8a8a]/40"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-[0.3em] text-[#8a8a8a] block mb-3">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full bg-transparent border-b border-white/10 pb-3 text-white text-sm focus:outline-none focus:border-[#c9a84c] transition-colors duration-500 placeholder:text-[#8a8a8a]/40"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.3em] text-[#8a8a8a] block mb-3">
                  Project Type
                </label>
                <select className="w-full bg-transparent border-b border-white/10 pb-3 text-white text-sm focus:outline-none focus:border-[#c9a84c] transition-colors duration-500 appearance-none cursor-pointer">
                  <option value="" className="bg-[#0a0a0a]">
                    Select a service
                  </option>
                  <option value="branding" className="bg-[#0a0a0a]">
                    Brand Identity
                  </option>
                  <option value="film" className="bg-[#0a0a0a]">
                    Film &amp; Motion
                  </option>
                  <option value="campaign" className="bg-[#0a0a0a]">
                    Campaign Design
                  </option>
                  <option value="digital" className="bg-[#0a0a0a]">
                    Digital Experience
                  </option>
                  <option value="strategy" className="bg-[#0a0a0a]">
                    Cultural Strategy
                  </option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.3em] text-[#8a8a8a] block mb-3">
                  Tell Us About Your Project
                </label>
                <textarea
                  rows={5}
                  className="w-full bg-transparent border-b border-white/10 pb-3 text-white text-sm focus:outline-none focus:border-[#c9a84c] transition-colors duration-500 placeholder:text-[#8a8a8a]/40 resize-none"
                  placeholder="What's the vision?"
                />
              </div>

              <button
                type="submit"
                className="group relative w-full sm:w-auto px-12 py-4 bg-[#c9a84c] text-[#0a0a0a] text-sm uppercase tracking-[0.2em] font-semibold overflow-hidden transition-transform duration-300 hover:scale-[1.02]"
              >
                <span className="relative z-10">Send Message</span>
                <div className="absolute inset-0 bg-[#e4c76b] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
