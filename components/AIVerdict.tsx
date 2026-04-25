"use client";

import { motion } from "framer-motion";
import StatCounter from "./StatCounter";
import { cn } from "@/lib/cn";

interface AIVerdictProps {
  match: number;
  baseline: number;
  trials: number;
  phrase: string;
  model?: string;
  className?: string;
}

export default function AIVerdict({
  match,
  baseline,
  trials,
  phrase,
  model = "WAV2VEC-REV-3.1",
  className,
}: AIVerdictProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true, amount: 0.3 }}
      className={cn(
        "relative bg-black border border-emerald-500/40 shadow-[0_0_30px_rgba(16,185,129,0.15)] font-mono",
        className
      )}
    >
      <div className="flex items-center gap-2 px-4 py-2 border-b border-emerald-500/30 bg-emerald-950/40">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-[10px] tracking-[0.25em] text-emerald-300 uppercase">
          ANÁLISIS NEURAL · {model}
        </span>
        <span className="ml-auto text-[10px] text-emerald-500/60">
          INFERENCE · OK
        </span>
      </div>

      <div className="p-5 md:p-6">
        <div className="text-[10px] tracking-[0.2em] text-emerald-400/80 uppercase mb-1">
          Frase candidata detectada
        </div>
        <div className="font-serif italic text-lg md:text-xl text-emerald-100 mb-5 leading-snug">
          &ldquo;{phrase}&rdquo;
        </div>

        <div className="flex items-end gap-6 flex-wrap">
          <div>
            <div className="text-[9px] tracking-[0.25em] text-emerald-400/70 uppercase mb-1">
              Match
            </div>
            <div className="text-[clamp(2.5rem,5vw,4rem)] leading-none text-emerald-300 font-bold">
              <StatCounter to={match} decimals={1} suffix="%" duration={1.8} />
            </div>
          </div>
          <div className="border-l border-emerald-500/30 pl-6">
            <div className="text-[9px] tracking-[0.25em] text-emerald-400/70 uppercase mb-1">
              Azar esperado
            </div>
            <div className="text-2xl text-ink-dim line-through decoration-accent">
              {baseline.toFixed(1)}%
            </div>
          </div>
        </div>

        <div className="mt-5 pt-3 border-t border-emerald-500/20 grid grid-cols-2 md:grid-cols-3 gap-3 text-[10px] text-emerald-300/70">
          <div>
            <span className="text-emerald-500/60">trials:</span>{" "}
            <span className="text-emerald-200">{trials.toLocaleString()}</span>
          </div>
          <div>
            <span className="text-emerald-500/60">IC:</span>{" "}
            <span className="text-emerald-200">95%</span>
          </div>
          <div>
            <span className="text-emerald-500/60">p-value:</span>{" "}
            <span className="text-emerald-200">&lt; 0.001</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
