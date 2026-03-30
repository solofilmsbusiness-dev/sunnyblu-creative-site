"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

interface VimeoEmbedProps {
  vimeoId: string;
  title?: string;
  autoplay?: boolean;
  className?: string;
}

export default function VimeoEmbed({
  vimeoId,
  title = "Video",
  autoplay = false,
  className = "",
}: VimeoEmbedProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Lazy load: only load iframe when visible
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const params = new URLSearchParams({
    autopause: "0",
    quality: "auto",
    responsive: "1",
    dnt: "1",
    ...(autoplay
      ? { autoplay: "1", muted: "1", background: "1" }
      : { autoplay: "0" }),
  });

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* 16:9 aspect ratio container */}
      <div className="relative w-full overflow-hidden" style={{ paddingTop: "56.25%" }}>
        {/* Shimmer loading state */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-[#111] flex items-center justify-center">
            <div className="absolute inset-0 shimmer" />
            <div className="relative z-10 flex flex-col items-center gap-3">
              <div className="w-12 h-12 border border-[#c9a84c]/30 rounded-full flex items-center justify-center">
                <div className="w-0 h-0 border-l-[10px] border-l-[#c9a84c]/60 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent ml-1" />
              </div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#8a8a8a]">
                Loading
              </span>
            </div>
          </div>
        )}

        {shouldLoad && (
          <motion.iframe
            initial={{ opacity: 0 }}
            animate={{ opacity: isLoaded ? 1 : 0 }}
            transition={{ duration: 0.6 }}
            src={`https://player.vimeo.com/video/${vimeoId}?${params.toString()}`}
            title={title}
            className="absolute inset-0 w-full h-full"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            onLoad={() => setIsLoaded(true)}
          />
        )}
      </div>
    </div>
  );
}
