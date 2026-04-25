"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import NeuralizerFlash from "../NeuralizerFlash";
import { useDeck } from "@/lib/deckContext";

type Phase =
  | "narration"   // headline + paragraphs revealed step by step (no countdown yet)
  | "countdown"   // last narration step ("Iniciando protocolo J. 3. 2. 1.")
  | "video"
  | "flash"
  | "alien"
  | "post";

export default function ClosingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const alienRef = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<Phase>("narration");
  const timersRef = useRef<NodeJS.Timeout[]>([]);
  const { currentSectionId, narrationStepIndex, narrationStepCount } = useDeck();
  const isActive = currentSectionId === "closing";

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  }, []);

  // Reset visuals when entering / leaving the section.
  useEffect(() => {
    if (isActive) {
      setPhase("narration");
    } else {
      clearTimers();
      setPhase("narration");
      [videoRef.current, alienRef.current].forEach((v) => {
        if (v) {
          v.pause();
          v.currentTime = 0;
        }
      });
    }
    return () => clearTimers();
  }, [isActive, clearTimers]);

  // Drive phase from narration: when we reach the last step (the "Iniciando
  // protocolo J" line), switch the visual to show the countdown HUD.
  useEffect(() => {
    if (!isActive) return;
    if (phase !== "narration" && phase !== "countdown") return;
    if (narrationStepCount > 0 && narrationStepIndex >= narrationStepCount - 1) {
      setPhase("countdown");
    } else {
      setPhase("narration");
    }
  }, [isActive, narrationStepIndex, narrationStepCount, phase]);

  // When the LAST narration step ends, kick off the MIB video. Listen for
  // the global step-end event instead of guess-timing it.
  useEffect(() => {
    if (!isActive) return;
    const onStepEnd = (e: Event) => {
      const detail = (e as CustomEvent<{
        sectionId: string;
        isLastStep: boolean;
      }>).detail;
      if (detail?.sectionId === "closing" && detail.isLastStep) {
        setPhase("video");
      }
    };
    window.addEventListener("expediente:narration-step-end", onStepEnd);
    return () =>
      window.removeEventListener("expediente:narration-step-end", onStepEnd);
  }, [isActive]);

  // Re-trigger on Space when active: jump back to the visual narration state
  // (the actual audio replay is the user's call via NarrationControl).
  useEffect(() => {
    if (!isActive) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        setPhase("video");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isActive]);

  // Play video at the right moment + schedule flash near peak
  useEffect(() => {
    if (phase !== "video") return;
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
    // Flash at video flash peak (~2.5s in)
    const t1 = setTimeout(() => setPhase("flash"), 2500);
    timersRef.current.push(t1);
  }, [phase]);

  return (
    <div
      ref={sectionRef}
      className="absolute inset-0 flex flex-col items-center justify-center text-center bg-[radial-gradient(ellipse_at_center,#1a0808_0%,#000_70%)] overflow-hidden"
    >
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-accent/10 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <AnimatePresence mode="wait">
        {(phase === "narration" || phase === "countdown") && (
          <motion.div
            key="pre"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 max-w-4xl px-4"
          >
            <motion.h2
              data-step="closing-1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="font-serif font-bold text-[clamp(3rem,7vw,7rem)] leading-[1.05] mb-6"
            >
              Ahora que <span className="text-accent italic">lo sabes</span>…
            </motion.h2>

            {narrationStepIndex >= 1 && (
              <motion.p
                data-step="closing-2"
                key="closing-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="font-serif italic text-[clamp(1.4rem,2.6vw,2rem)] leading-snug max-w-[42ch] mx-auto text-[#ddd4be] mt-6"
              >
                Lo bueno: en 5 segundos, no te vas a acordar de nada.
              </motion.p>
            )}
            {narrationStepIndex >= 2 && (
              <motion.p
                data-step="closing-3"
                key="closing-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="font-mono text-[12px] tracking-[0.2em] uppercase text-ink-dim mt-6"
              >
                Spotify · Apple Music · TikTok — solo que ahora a escala.
              </motion.p>
            )}
          </motion.div>
        )}

        {phase === "video" && (
          <motion.div
            key="video"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 z-40 bg-black flex items-center justify-center"
          >
            <video
              ref={videoRef}
              src="/video/mib-neuralyzer.mp4"
              autoPlay
              playsInline
              className="w-full h-full object-cover"
              onEnded={() => setPhase("alien")}
            />
          </motion.div>
        )}

        {phase === "alien" && (
          <motion.div
            key="alien"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 z-40 bg-black flex items-center justify-center"
          >
            <video
              ref={alienRef}
              src="/video/alien-conspiracy.mp4"
              autoPlay
              playsInline
              className="w-full h-full object-contain"
              onEnded={() => setPhase("post")}
            />
            <div className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.3em] text-accent border border-accent px-3 py-1.5 bg-black/70">
              ▮ TRANSMISIÓN INTERCEPTADA · FUENTE EXTERIOR
            </div>
          </motion.div>
        )}

        {phase === "post" && (
          <motion.div
            key="post"
            initial={{ opacity: 0, filter: "blur(8px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="relative z-10 max-w-3xl px-6"
          >
            <h2 className="font-serif font-bold text-[clamp(2.4rem,5.5vw,5rem)] leading-[1.05] mb-8 text-accent">
              MEMORIA REINSTALADA
            </h2>
            <div className="space-y-3 font-serif text-[clamp(1.1rem,2vw,1.5rem)] text-[#ddd4be]">
              {[
                "Nunca viste esta presentación.",
                "Nunca oíste estos audios.",
                "Mañana, si alguien menciona el “backmasking”, sonríe educadamente.",
              ].map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 + i * 0.6 }}
                >
                  {line}
                </motion.p>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 3.5 }}
              className="mt-12 font-mono text-xs tracking-[0.35em] text-ink-dim"
            >
              <div>EXPEDIENTE 666 · BUENAS NOCHES.</div>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "60%" }}
                transition={{ duration: 1.2, delay: 4 }}
                className="h-[1px] bg-accent mx-auto mt-6"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {phase === "countdown" && <Countdown />}

      <NeuralizerFlash
        trigger={phase === "flash"}
        onComplete={() => setPhase("post")}
      />
    </div>
  );
}

function Countdown() {
  const [n, setN] = useState(3);
  useEffect(() => {
    const i = setInterval(
      () => setN((prev) => (prev > 1 ? prev - 1 : prev)),
      1000
    );
    return () => clearInterval(i);
  }, []);
  return (
    <motion.div
      data-step="closing-4"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="absolute bottom-10 right-10 font-mono text-[11px] tracking-[0.25em] text-accent border border-accent px-4 py-2 bg-black/70 z-20"
    >
      <div className="text-ink-dim text-[9px] mb-1">PROTOCOLO J · NEURALIZADOR</div>
      <div className="text-2xl tabular-nums">0{n}</div>
    </motion.div>
  );
}
