"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const VIDEO_SRC = "/video/punto-de-vista.mp4";

export default function AgreementSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const interludeActiveRef = useRef(false);
  const [revealed, setRevealed] = useState(false);

  // Listen for the narration interlude event and play the video then. When it
  // ends, dispatch the end event so narration advances.
  useEffect(() => {
    const onStart = (e: Event) => {
      const detail = (e as CustomEvent<{ url: string }>).detail;
      if (!detail || detail.url !== VIDEO_SRC) return;
      const v = videoRef.current;
      if (!v) return;
      interludeActiveRef.current = true;
      setRevealed(true);
      // Center the video in the viewport before playing.
      v.scrollIntoView({ behavior: "smooth", block: "center" });
      v.muted = false;
      v.currentTime = 0;
      v.play().catch(() => {});
    };
    window.addEventListener("expediente:interlude-start", onStart);
    return () =>
      window.removeEventListener("expediente:interlude-start", onStart);
  }, []);

  const handleEnded = () => {
    if (interludeActiveRef.current) {
      interludeActiveRef.current = false;
      window.dispatchEvent(
        new CustomEvent("expediente:interlude-end", {
          detail: { url: VIDEO_SRC },
        })
      );
    }
  };

  // Stop + reset on section change so the meme doesn't keep playing.
  useEffect(() => {
    const onSection = () => {
      const v = videoRef.current;
      if (v && !v.paused) {
        v.pause();
        v.currentTime = 0;
      }
      interludeActiveRef.current = false;
      setRevealed(false);
    };
    window.addEventListener("expediente:section-change", onSection);
    return () =>
      window.removeEventListener("expediente:section-change", onSection);
  }, []);

  return (
    <div className="w-full max-w-5xl flex flex-col items-center">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(40,0,0,0.4),transparent_70%)] pointer-events-none" />

      <motion.div
        data-step="agreement-1"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-6"
      >
        <div className="inline-block font-mono text-[11px] tracking-[0.3em] text-accent uppercase pb-2 mb-3 border-b border-accent/30">
          07 · DESCARGO DE RESPONSABILIDAD
        </div>
        <h2 className="font-serif text-[clamp(1.6rem,3.2vw,2.8rem)] leading-[1.1] max-w-[30ch] mx-auto">
          Por si alguien tiene{" "}
          <span className="text-accent italic">una opinión distinta</span> sobre
          los hechos presentados:
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        viewport={{ once: true }}
        className="relative w-full max-w-[720px] border-2 border-accent shadow-[0_0_60px_rgba(220,38,38,0.3)] bg-black overflow-hidden"
      >
        <div className="flex items-center justify-between px-3 py-1.5 border-b border-accent/40 bg-black font-mono text-[10px] tracking-[0.2em] text-accent">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            EVIDENCIA SUPLEMENTARIA · CITACIÓN OFICIAL
          </span>
          <span className="text-ink-dim hidden md:inline">REC · 01:00:07</span>
        </div>
        <div className="relative bg-black">
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            controls={revealed}
            playsInline
            preload="auto"
            onEnded={handleEnded}
            className="block w-full max-h-[50vh] bg-black transition-[filter] duration-700"
            style={{
              filter: revealed ? "none" : "blur(28px) saturate(0.5)",
              transform: revealed ? "none" : "scale(1.05)",
            }}
          />
          {!revealed && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 pointer-events-none">
              <div className="font-mono text-[11px] tracking-[0.35em] text-accent border border-accent px-4 py-2 bg-black/85 animate-pulse">
                EVIDENCIA SELLADA · APERTURA AUTOMÁTICA
              </div>
            </div>
          )}
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        viewport={{ once: true }}
        className="mt-5 font-mono text-[11px] tracking-[0.2em] text-ink-dim text-center max-w-[60ch]"
      >
        — moción aprobada por unanimidad —
      </motion.p>
    </div>
  );
}
