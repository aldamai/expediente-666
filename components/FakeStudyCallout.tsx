"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface FakeStudyCalloutProps {
  institution: string;
  year: string;
  sample?: string;
  finding: ReactNode;
  doi?: string;
  className?: string;
}

export default function FakeStudyCallout({
  institution,
  year,
  sample,
  finding,
  doi,
  className,
}: FakeStudyCalloutProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true, amount: 0.3 }}
      className={cn(
        "relative paper-doc p-5 md:p-6 ticks max-w-2xl",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, rotate: 0, scale: 0.7 }}
        whileInView={{ opacity: 0.9, rotate: 4, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        viewport={{ once: true }}
        className="absolute -top-3 -right-2 md:right-4 font-mono text-[9px] tracking-[0.25em] text-accent border-2 border-accent px-2.5 py-1 bg-paper"
      >
        PEER-REVIEWED
      </motion.div>

      <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-paper-ink/70 mb-2 pb-2 border-b border-paper-ink/30 flex flex-wrap gap-x-3 gap-y-1">
        <span className="font-bold text-paper-ink">{institution}</span>
        <span>·</span>
        <span>{year}</span>
        {sample && (
          <>
            <span>·</span>
            <span>n = {sample}</span>
          </>
        )}
      </div>

      <div className="font-serif text-base md:text-lg text-paper-ink leading-snug">
        {finding}
      </div>

      {doi && (
        <div className="mt-3 pt-2 border-t border-dashed border-paper-ink/30 font-mono text-[9px] text-paper-ink/60">
          DOI: {doi}
        </div>
      )}
    </motion.div>
  );
}
