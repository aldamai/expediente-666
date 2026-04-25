"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useAudioEngine, { type Direction } from "@/hooks/useAudioEngine";
import Waveform from "./Waveform";
import { cn } from "@/lib/cn";

interface AudioPlayerProps {
  url: string;
  title: string;
  subtitle?: string;
  /** Optional transcription revealed when playing reversed */
  reverseTranscript?: React.ReactNode;
  compact?: boolean;
  className?: string;
}

export default function AudioPlayer({
  url,
  title,
  subtitle,
  reverseTranscript,
  compact = false,
  className,
}: AudioPlayerProps) {
  const {
    play,
    pause,
    resume,
    stop,
    unlock,
    playingKey,
    pausedKey,
    getAnalyser,
  } = useAudioEngine();
  const [tick, setTick] = useState(0);
  const wasPlayingRef = useRef(false);
  const interludeActiveRef = useRef(false);

  const keyFwd = `${url}::fwd`;
  const keyRev = `${url}::rev`;

  const playingFwd = playingKey === keyFwd;
  const playingRev = playingKey === keyRev;
  const pausedFwd = pausedKey === keyFwd;
  const pausedRev = pausedKey === keyRev;

  const isPlaying = playingFwd || playingRev;
  const isPaused = pausedFwd || pausedRev;
  const showRevTranscript = playingRev || pausedRev;

  const handleFwd = async () => {
    try {
      if (playingFwd) pause();
      else if (pausedFwd) await resume();
      else await play({ url, direction: "fwd" });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn("[audio] fwd action failed:", err);
    }
    setTick((t) => t + 1);
  };

  const handleRev = async () => {
    try {
      if (playingRev) pause();
      else if (pausedRev) await resume();
      else await play({ url, direction: "rev" });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn("[audio] rev action failed:", err);
    }
    setTick((t) => t + 1);
  };

  // Unlock the AudioContext on the global Iniciar gesture.
  useEffect(() => {
    const onUnlock = () => {
      unlock();
    };
    window.addEventListener("expediente:unlock-audio", onUnlock);
    return () => window.removeEventListener("expediente:unlock-audio", onUnlock);
  }, [unlock]);

  // Listen for narration interludes targeting this player.
  useEffect(() => {
    const onStart = async (e: Event) => {
      const detail = (e as CustomEvent<{ url: string; direction: Direction }>).detail;
      if (!detail || detail.url !== url) return;
      interludeActiveRef.current = true;
      try {
        await play({ url, direction: detail.direction });
        setTick((t) => t + 1);
      } catch (err) {
        // Audio context creation / play() blocked (e.g. fullscreen + stale
        // gesture). Don't let it bubble — release the interlude so narration
        // keeps moving and the deck doesn't stall.
        // eslint-disable-next-line no-console
        console.warn("[interlude] play failed:", err);
        interludeActiveRef.current = false;
        window.dispatchEvent(
          new CustomEvent("expediente:interlude-end", { detail: { url } })
        );
      }
    };
    window.addEventListener("expediente:interlude-start", onStart);
    return () =>
      window.removeEventListener("expediente:interlude-start", onStart);
  }, [url, play]);

  // When playback ends, if it was triggered by an interlude, signal the end.
  useEffect(() => {
    if (isPlaying) {
      wasPlayingRef.current = true;
      return;
    }
    if (wasPlayingRef.current && !isPaused) {
      wasPlayingRef.current = false;
      if (interludeActiveRef.current) {
        interludeActiveRef.current = false;
        window.dispatchEvent(
          new CustomEvent("expediente:interlude-end", { detail: { url } })
        );
      }
    }
  }, [isPlaying, isPaused, url]);

  // Stop on section change so we don't keep playing after navigating away.
  useEffect(() => {
    const onSection = () => {
      interludeActiveRef.current = false;
      stop();
    };
    window.addEventListener("expediente:section-change", onSection);
    return () =>
      window.removeEventListener("expediente:section-change", onSection);
  }, [stop]);

  return (
    <div
      className={cn(
        "relative ticks bg-gradient-to-b from-[rgba(15,10,10,0.92)] to-[rgba(25,10,10,0.92)]",
        "border border-accent/35 shadow-[0_10px_40px_rgba(0,0,0,0.55)]",
        compact ? "p-4" : "p-6",
        className
      )}
    >
      <div className="flex justify-between items-baseline gap-4 flex-wrap mb-3.5">
        <div className="font-mono text-[12px] tracking-[0.12em] uppercase text-ink">
          {title}
        </div>
        {subtitle && (
          <div className="font-mono text-[11px] text-ink-dim">{subtitle}</div>
        )}
      </div>

      <Waveform
        key={tick}
        analyser={getAnalyser()}
        active={isPlaying}
        height={compact ? 70 : 80}
        className="border border-accent/20 bg-black"
      />

      <div className="flex gap-2 flex-wrap mt-3.5">
        <PlayBtn
          label={
            playingFwd ? "❚❚ PAUSAR" : pausedFwd ? "▶ REANUDAR" : "▶ NORMAL"
          }
          active={playingFwd}
          paused={pausedFwd}
          onClick={handleFwd}
          variant="default"
        />
        <PlayBtn
          label={
            playingRev ? "❚❚ PAUSAR" : pausedRev ? "▶ REANUDAR" : "◀ AL REVÉS"
          }
          active={playingRev}
          paused={pausedRev}
          onClick={handleRev}
          variant="reverse"
        />
        <button
          onClick={stop}
          disabled={!isPlaying && !isPaused}
          className={cn(
            "font-mono text-[11px] tracking-wider uppercase px-4 py-2.5 bg-transparent border cursor-pointer font-bold transition-colors",
            "text-ink-dim border-ink-dim hover:bg-ink-dim hover:text-black",
            !isPlaying && !isPaused && "opacity-40 cursor-not-allowed hover:bg-transparent hover:text-ink-dim"
          )}
        >
          ■ STOP
        </button>
      </div>

      <AnimatePresence>
        {showRevTranscript && reverseTranscript && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: 14 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden"
          >
            <div className="paper-doc p-5 border-l-[6px] border-accent relative">
              <div className="font-mono text-[10px] tracking-[0.25em] text-neutral-500 mb-2">
                TRANSCRIPCIÓN DEL AUDIO INVERTIDO
              </div>
              <div className="font-serif text-lg italic leading-snug text-paper-ink">
                {reverseTranscript}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PlayBtn({
  label,
  active,
  paused,
  onClick,
  variant = "default",
}: {
  label: string;
  active: boolean;
  paused: boolean;
  onClick: () => void;
  variant?: "default" | "reverse";
}) {
  const color =
    variant === "reverse"
      ? "border-accent text-accent hover:bg-accent hover:text-black"
      : "border-ink text-ink hover:bg-ink hover:text-black";
  return (
    <button
      onClick={onClick}
      className={cn(
        "font-mono text-[11px] tracking-wider uppercase px-4 py-2.5 bg-transparent border cursor-pointer font-bold transition-colors",
        color,
        active &&
          "!bg-accent !text-white !border-accent shadow-[0_0_18px_rgba(220,38,38,0.6)] animate-pulse-red",
        paused && "!border-gold !text-gold"
      )}
    >
      {label}
    </button>
  );
}
