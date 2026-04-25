"use client";

import { cn } from "@/lib/cn";

interface NarrationControlProps {
  paused: boolean;
  muted: boolean;
  duration: number;
  currentTime: number;
  stepIndex: number;
  stepCount: number;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onSkip: () => void;
  className?: string;
}

export default function NarrationControl({
  paused,
  muted,
  duration,
  currentTime,
  stepIndex,
  stepCount,
  onTogglePlay,
  onToggleMute,
  onSkip,
  className,
}: NarrationControlProps) {
  const pct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      className={cn(
        "fixed top-5 right-5 z-50 flex items-center gap-2 bg-black/80 border border-accent/40 px-3 py-2 backdrop-blur-sm shadow-[0_0_20px_rgba(0,0,0,0.6)]",
        className
      )}
    >
      <button
        onClick={onTogglePlay}
        aria-label={paused ? "Reanudar narración" : "Pausar narración"}
        className="font-mono text-[12px] text-accent hover:text-white transition-colors px-1.5"
      >
        {paused ? "▶" : "❚❚"}
      </button>
      <button
        onClick={onToggleMute}
        aria-label={muted ? "Activar audio" : "Silenciar"}
        className="font-mono text-[11px] text-ink-dim hover:text-ink transition-colors px-1.5"
      >
        {muted ? "🔇" : "🔊"}
      </button>
      <div className="hidden md:flex items-center gap-2 ml-1">
        <div className="w-24 h-[3px] bg-white/15 rounded overflow-hidden">
          <div
            className="h-full bg-accent transition-[width] duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="font-mono text-[10px] text-ink-dim tabular-nums">
          {fmt(currentTime)} / {fmt(duration)}
        </span>
        {stepCount > 1 && (
          <span className="font-mono text-[10px] text-accent tabular-nums border-l border-white/15 pl-2 ml-1">
            paso {stepIndex + 1}/{stepCount}
          </span>
        )}
      </div>
      <button
        onClick={onSkip}
        aria-label="Saltar al siguiente paso"
        className="font-mono text-[11px] text-ink-dim hover:text-accent transition-colors px-1.5 border-l border-white/15 ml-1 pl-2"
      >
        ⏭
      </button>
    </div>
  );
}

function fmt(s: number) {
  if (!Number.isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const ss = Math.floor(s % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${ss}`;
}
