"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/cn";

interface FullscreenVideoProps {
  src: string;
  poster?: string;
  ctaLabel?: string;
  className?: string;
  onEnded?: () => void;
}

/**
 * Video that — on user click — plays AND requests fullscreen in the same
 * gesture (browsers require it). Exits fullscreen automatically on end.
 */
export default function FullscreenVideo({
  src,
  poster,
  ctaLabel = "▶ VER EVIDENCIA EN PANTALLA COMPLETA",
  className,
  onEnded,
}: FullscreenVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [showCta, setShowCta] = useState(true);

  const playFullscreen = useCallback(async () => {
    const v = videoRef.current;
    if (!v) return;
    setShowCta(false);
    try {
      v.muted = false;
      await v.play();
    } catch {
      /* autoplay blocked — user already clicked, should be fine */
    }
    // Request fullscreen on the WHOLE PAGE so when the clip ends we stay in
    // fullscreen and the rest of the deck (transcript, next sections) is
    // visible. User exits with ESC.
    const target = document.documentElement;
    const req =
      target.requestFullscreen ||
      (target as HTMLElement & {
        webkitRequestFullscreen?: () => Promise<void>;
      }).webkitRequestFullscreen;
    if (req) {
      try {
        await req.call(target);
      } catch {
        /* fullscreen blocked or not supported — keep playing inline */
      }
    }
  }, []);

  const interludeActiveRef = useRef(false);

  const handleEnded = useCallback(() => {
    // Keep fullscreen on intentionally — user exits with ESC. The next
    // narration step will appear within the fullscreened wrapper.
    setShowCta(true);
    if (interludeActiveRef.current) {
      interludeActiveRef.current = false;
      window.dispatchEvent(
        new CustomEvent("expediente:interlude-end", { detail: { url: src } })
      );
    }
    onEnded?.();
  }, [onEnded, src]);

  // Inline play (no fullscreen) — used when triggered programmatically by an
  // interlude where we don't have a fresh user gesture for fullscreen API.
  const playInline = useCallback(async (rate: number = 1) => {
    const v = videoRef.current;
    if (!v) return;
    setShowCta(false);
    try {
      v.muted = false;
      v.currentTime = 0;
      v.playbackRate = rate;
      await v.play();
    } catch {
      /* autoplay blocked */
    }
  }, []);

  // Listen for narration interludes targeting this video.
  useEffect(() => {
    const onStart = (e: Event) => {
      const detail = (e as CustomEvent<{ url: string; rate?: number }>).detail;
      if (!detail || detail.url !== src) return;
      interludeActiveRef.current = true;
      playInline(detail.rate ?? 1);
    };
    window.addEventListener("expediente:interlude-start", onStart);
    return () =>
      window.removeEventListener("expediente:interlude-start", onStart);
  }, [src, playInline]);

  // Stop + reset on section change.
  useEffect(() => {
    const onSection = () => {
      const v = videoRef.current;
      if (v && !v.paused) {
        v.pause();
        v.currentTime = 0;
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        setShowCta(true);
      }
      interludeActiveRef.current = false;
    };
    window.addEventListener("expediente:section-change", onSection);
    return () =>
      window.removeEventListener("expediente:section-change", onSection);
  }, []);

  // Detect manual fullscreen exit so the CTA reappears
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement && videoRef.current?.paused) {
        setShowCta(true);
      }
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  return (
    <div ref={wrapRef} className={cn("relative bg-black", className)}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        controls
        preload="metadata"
        playsInline
        onEnded={handleEnded}
        className="block w-full max-h-[40vh] bg-black"
      />

      <AnimatePresence>
        {showCta && (
          <motion.button
            type="button"
            onClick={playFullscreen}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 backdrop-blur-[2px] text-accent font-mono text-[12px] tracking-[0.3em] uppercase hover:bg-black/40 transition-colors group"
          >
            <span className="border-2 border-accent px-6 py-3 group-hover:bg-accent group-hover:text-black transition-colors animate-pulse-red">
              {ctaLabel}
            </span>
            <span className="mt-3 text-[9px] text-ink-dim tracking-[0.2em] normal-case">
              auto-cierra al finalizar
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
