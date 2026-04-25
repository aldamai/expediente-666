"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface SpectrogramProps {
  /** Positions (0-100) where supposed phonetic peaks appear */
  peaks: number[];
  label?: string;
  height?: number;
  className?: string;
}

export default function Spectrogram({
  peaks,
  label,
  height = 140,
  className,
}: SpectrogramProps) {
  // Build a stable noise floor + amplified peaks
  const bars = Array.from({ length: 100 }, (_, i) => {
    const noise = 0.18 + pseudoNoise(i) * 0.22;
    const peakBoost = peaks.reduce((acc, p) => {
      const d = Math.abs(i - p);
      return d < 3 ? acc + (1 - d / 3) * 0.7 : acc;
    }, 0);
    return Math.min(1, noise + peakBoost);
  });

  return (
    <div className={cn("relative bg-black border border-accent/30", className)}>
      {label && (
        <div className="absolute top-0 left-0 right-0 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-accent uppercase border-b border-accent/30 bg-black/80 z-10 flex justify-between">
          <span>{label}</span>
          <span className="text-ink-dim">FFT 2048 · 22kHz</span>
        </div>
      )}

      <div className="relative pt-7" style={{ height }}>
        <svg
          viewBox={`0 0 100 ${height - 28}`}
          preserveAspectRatio="none"
          className="w-full"
          style={{ height: height - 28 }}
        >
          <defs>
            <linearGradient id="specGrad" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#7f1414" stopOpacity="0.2" />
              <stop offset="60%" stopColor="#dc2626" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ffb3b3" stopOpacity="0.95" />
            </linearGradient>
          </defs>

          {bars.map((b, i) => {
            const h = b * (height - 36);
            const isPeak = peaks.some((p) => Math.abs(i - p) < 3);
            return (
              <motion.rect
                key={i}
                x={i + 0.1}
                y={height - 28 - h}
                width={0.8}
                height={h}
                fill={isPeak ? "#ff3a3a" : "url(#specGrad)"}
                initial={{ scaleY: 0, opacity: 0 }}
                whileInView={{ scaleY: 1, opacity: 1 }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + (i / 100) * 1.2,
                  ease: "easeOut",
                }}
                viewport={{ once: true }}
                style={{ transformOrigin: `${i + 0.5}px ${height - 28}px` }}
              />
            );
          })}

          {/* Peak markers */}
          {peaks.map((p, i) => (
            <motion.line
              key={`m-${i}`}
              x1={p + 0.5}
              x2={p + 0.5}
              y1={0}
              y2={height - 28}
              stroke="#dc2626"
              strokeWidth="0.15"
              strokeDasharray="1,1"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.55 }}
              transition={{ delay: 1.6 + i * 0.1, duration: 0.4 }}
              viewport={{ once: true }}
            />
          ))}
        </svg>

        {/* Scan line */}
        <motion.div
          className="absolute top-7 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-accent to-transparent shadow-[0_0_10px_rgba(220,38,38,0.9)]"
          initial={{ left: "0%", opacity: 0 }}
          whileInView={{ left: "100%", opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2.4, delay: 0.4, ease: "linear" }}
          viewport={{ once: true }}
        />
      </div>

      {/* Frequency axis */}
      <div className="px-3 py-1 border-t border-accent/20 font-mono text-[8px] text-ink-dim flex justify-between">
        <span>0 Hz</span>
        <span>5.5 kHz</span>
        <span>11 kHz</span>
        <span>16.5 kHz</span>
        <span>22 kHz</span>
      </div>
    </div>
  );
}

function pseudoNoise(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}
