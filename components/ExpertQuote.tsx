"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface ExpertQuoteProps {
  name: string;
  credential: string;
  year?: string;
  quote: string;
  variant?: "expert" | "witness";
  className?: string;
}

export default function ExpertQuote({
  name,
  credential,
  year,
  quote,
  variant = "expert",
  className,
}: ExpertQuoteProps) {
  const labelColor = variant === "expert" ? "text-accent" : "text-gold";
  const label = variant === "expert" ? "TESTIMONIO PERICIAL" : "FUENTE DIRECTA";

  return (
    <motion.figure
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true, amount: 0.3 }}
      className={cn(
        "relative bg-[rgba(15,10,10,0.85)] border-l-[3px] border-accent ticks p-5 md:p-6",
        className
      )}
    >
      <div
        className={cn(
          "font-mono text-[10px] tracking-[0.25em] uppercase mb-3",
          labelColor
        )}
      >
        ▮ {label}
      </div>

      <blockquote className="font-serif italic text-lg md:text-xl leading-snug text-ink mb-4">
        &ldquo;{quote}&rdquo;
      </blockquote>

      <figcaption className="flex items-center gap-3 pt-3 border-t border-white/10">
        <div className="w-10 h-10 rounded-full border border-ink-dim/50 bg-black flex items-center justify-center shrink-0">
          <svg viewBox="0 0 32 32" className="w-7 h-7">
            <circle cx="16" cy="12" r="5" fill="none" stroke="#8a8178" strokeWidth="1.2" />
            <path
              d="M6 28 Q16 18 26 28"
              fill="none"
              stroke="#8a8178"
              strokeWidth="1.2"
            />
          </svg>
        </div>
        <div className="font-mono text-[11px] leading-tight">
          <div className="text-ink font-bold tracking-wide">{name}</div>
          <div className="text-ink-dim">{credential}</div>
          {year && <div className="text-ink-dim/70 text-[10px] mt-0.5">{year}</div>}
        </div>
      </figcaption>
    </motion.figure>
  );
}
