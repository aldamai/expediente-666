"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import StatCounter from "./StatCounter";
import { cn } from "@/lib/cn";

const BOOT_LINES = [
  "> conectando: spotify.api.global ............. OK",
  "> conectando: apple.music.archive ............ OK",
  "> conectando: youtube.audio.cdn .............. OK",
  "> inicializando modelo: WAV2VEC-REV-3.1 ...... OK",
  "> dataset: 312,847 archivos · 1960-2024",
  "> analizando inversiones espectrales .........",
];

const SAMPLE_TITLES = [
  "Beatles — Revolution 9",
  "Led Zeppelin — Stairway to Heaven",
  "Eagles — Hotel California",
  "Pink Floyd — Empty Spaces",
  "Britney Spears — …Baby One More Time",
  "Queen — Another One Bites the Dust",
  "ELO — Eldorado",
  "Black Sabbath — Trashed",
  "Prince — Darling Nikki",
  "Madonna — Like a Prayer",
  "Tool — Ænema",
  "Marilyn Manson — Coma White",
  "Slayer — Hell Awaits",
  "Iron Maiden — The Number of the Beast",
  "Rush — Anthem",
  "Bowie — Ashes to Ashes",
];

interface AIScannerHUDProps {
  onComplete?: () => void;
  className?: string;
  autoStart?: boolean;
}

export default function AIScannerHUD({
  onComplete,
  className,
  autoStart = true,
}: AIScannerHUDProps) {
  const [progress, setProgress] = useState(0);
  const [bootIdx, setBootIdx] = useState(0);
  const [titleIdx, setTitleIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!autoStart) return;
    const start = performance.now();
    const dur = 4500;
    let raf = 0;
    const loop = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      setProgress(t * 100);
      if (t < 1) raf = requestAnimationFrame(loop);
      else {
        setDone(true);
        onComplete?.();
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [autoStart, onComplete]);

  useEffect(() => {
    if (!autoStart) return;
    const i = setInterval(
      () => setBootIdx((p) => (p < BOOT_LINES.length ? p + 1 : p)),
      450
    );
    return () => clearInterval(i);
  }, [autoStart]);

  useEffect(() => {
    if (!autoStart) return;
    const i = setInterval(
      () => setTitleIdx((p) => (p + 1) % SAMPLE_TITLES.length),
      280
    );
    return () => clearInterval(i);
  }, [autoStart]);

  const clampedProgress = Math.max(0, Math.min(100, progress));
  const filled = Math.max(0, Math.min(28, Math.floor((clampedProgress / 100) * 28)));
  const bar = "█".repeat(filled) + "░".repeat(28 - filled);
  const processed = Math.floor((clampedProgress / 100) * 312847);

  return (
    <div
      className={cn(
        "relative w-full max-w-[760px] bg-black/95 border border-emerald-500/40 shadow-[0_0_60px_rgba(16,185,129,0.18)] font-mono text-emerald-300",
        className
      )}
    >
      <div className="flex items-center gap-2 px-3 py-1.5 border-b border-emerald-500/30 bg-emerald-950/40">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-[10px] tracking-[0.25em] text-emerald-300 uppercase">
          ▮ EXPEDIENTE 666 · ANÁLISIS GLOBAL · TERMINAL
        </span>
        <span className="ml-auto text-[10px] text-emerald-500/60 hidden md:inline">
          conn · secure
        </span>
      </div>

      <div className="p-4 md:p-5 text-[12px] md:text-[13px] leading-[1.6]">
        <div className="space-y-0.5 min-h-[150px]">
          {BOOT_LINES.slice(0, bootIdx).map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className={cn(
                i === BOOT_LINES.length - 1 ? "text-emerald-200" : "text-emerald-400/80"
              )}
            >
              {line}
            </motion.div>
          ))}

          {bootIdx >= BOOT_LINES.length && !done && (
            <div className="text-emerald-300/80 mt-1 truncate">
              <span className="text-emerald-500/70">&gt; </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={titleIdx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.12 }}
                  className="italic"
                >
                  procesando: {SAMPLE_TITLES[titleIdx]}
                </motion.span>
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Progress */}
        <div className="mt-4 pt-3 border-t border-emerald-500/20">
          <div className="flex items-baseline justify-between text-[11px] text-emerald-400/80 mb-1">
            <span>archivos procesados</span>
            <span className="text-emerald-200 tabular-nums">
              {processed.toLocaleString()} / 312,847
            </span>
          </div>
          <div className="text-emerald-400 text-[14px] tracking-[0.05em]">
            [{bar}] {progress.toFixed(0)}%
          </div>
        </div>

        {/* Final state */}
        <AnimatePresence>
          {done && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-4 pt-3 border-t border-accent/40 space-y-1"
            >
              <div className="text-accent font-bold tracking-wide animate-pulse">
                &gt; ANÁLISIS COMPLETO
              </div>
              <div className="text-emerald-200">
                &gt; anomalías acústicas detectadas:{" "}
                <span className="text-accent font-bold">
                  <StatCounter
                    to={216789}
                    duration={1.5}
                    suffix=" archivos"
                  />
                </span>
              </div>
              <div className="text-emerald-200">
                &gt; tasa de incidencia:{" "}
                <span className="text-accent font-bold text-[16px]">
                  <StatCounter to={69.3} decimals={1} duration={1.8} suffix="%" />
                </span>
              </div>
              <div className="text-accent/80 italic mt-2 text-[11px]">
                &gt; recomendación: divulgación inmediata · rev 666.0
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
