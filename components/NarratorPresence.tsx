"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

interface NarratorPresenceProps {
  videoSrc: string;
  caption?: string;
  visible: boolean;
  blend?: "screen" | "normal";
  /** "cover" crops to fill, "contain" fits the whole frame (letterbox). */
  fit?: "cover" | "contain";
  className?: string;
}

export default function NarratorPresence({
  videoSrc,
  caption,
  visible,
  blend = "screen",
  fit = "cover",
  className,
}: NarratorPresenceProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(m.matches);
  }, []);

  // Reload + autoplay when the source changes (per-section video swap)
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.load();
    v.play().catch(() => {});
  }, [videoSrc]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.4 }}
          className={cn(
            "fixed bottom-4 left-4 z-30 hidden md:flex items-end gap-2 pointer-events-none",
            className
          )}
        >
          {minimized ? (
            <button
              type="button"
              onClick={() => setMinimized(false)}
              aria-label="Mostrar narrador"
              className="pointer-events-auto w-10 h-10 rounded-full border-2 border-accent bg-black/85 flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.4)] hover:scale-110 transition-transform"
            >
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            </button>
          ) : (
            <>
              <div className="relative w-[180px] h-[130px] border-2 border-accent shadow-[0_0_30px_rgba(220,38,38,0.35)] bg-black overflow-hidden">
                <div className="absolute top-0 left-0 right-0 px-2 py-1 bg-black/85 border-b border-accent/40 font-mono text-[8px] tracking-[0.2em] text-accent z-10 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                  <span>FUENTE · INTERCEPT</span>
                  <button
                    type="button"
                    onClick={() => setMinimized(true)}
                    aria-label="Minimizar narrador"
                    className="pointer-events-auto ml-auto text-accent hover:text-white text-[10px] leading-none px-1"
                  >
                    ─
                  </button>
                </div>
                {!reduced && (
                  <video
                    ref={ref}
                    src={videoSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className={cn(
                      "w-full h-full",
                      fit === "contain" ? "object-contain" : "object-cover"
                    )}
                    style={blend === "screen" ? { mixBlendMode: "screen" } : undefined}
                  />
                )}
                <div className="absolute bottom-1 left-2 right-2 flex gap-[1px] h-2 items-end">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 bg-accent/70"
                      animate={{ scaleY: [0.3, 1, 0.5, 0.8, 0.4] }}
                      transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        delay: i * 0.05,
                        ease: "easeInOut",
                      }}
                      style={{ transformOrigin: "bottom" }}
                    />
                  ))}
                </div>
              </div>

              {caption && (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={caption}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="max-w-[240px] mb-2 px-3 py-2 bg-black/85 border-l-2 border-accent font-serif italic text-xs text-ink leading-snug"
                  >
                    {caption}
                  </motion.div>
                </AnimatePresence>
              )}
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
