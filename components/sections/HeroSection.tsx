"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useState } from "react";
import AIScannerHUD from "../AIScannerHUD";
import Typewriter from "../Typewriter";
import { useDeck } from "@/lib/deckContext";

export default function HeroSection() {
  const [scannerDone, setScannerDone] = useState(false);
  const { started, currentSectionId, narrationStepIndex } = useDeck();
  const handleScannerComplete = useCallback(() => setScannerDone(true), []);

  // Reveal the headline once the scanner finishes OR the narration has
  // reached step 3 ("Sesenta y nueve por ciento de ellas mienten"), whichever
  // happens first — so the spotlight has an element to highlight + scroll to.
  const isHero = currentSectionId === "hero";
  const showHeadline =
    scannerDone || (isHero && narrationStepIndex >= 2);
  const showSubtitle = isHero && narrationStepIndex >= 3;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(100,0,0,0.22),transparent_60%)] pointer-events-none" />

      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(140,0,0,0.18),transparent_70%)] pointer-events-none"
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        initial={{ opacity: 0, rotate: 0, scale: 0.6 }}
        animate={{ opacity: 0.85, rotate: -8, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="absolute top-24 left-8 md:left-16 font-mono text-[11px] tracking-[0.35em] text-accent border-2 border-accent px-4 py-2 animate-stamp-pulse z-10"
      >
        CLASIFICADO · NO DIVULGAR
      </motion.div>

      <div className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-[11px] tracking-[0.35em] text-accent uppercase mb-6 text-center"
        >
          Archivos independientes · Investigación global
        </motion.p>

        <AnimatePresence mode="wait">
          {!showHeadline ? (
            <motion.div
              key="hero-scanner"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              data-step="hero-1"
              data-step-alias="hero-2"
              className="w-full flex justify-center"
            >
              <AIScannerHUD
                onComplete={handleScannerComplete}
                autoStart={started}
              />
            </motion.div>
          ) : (
            <motion.div
              key="hero-headline"
              initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-center"
            >
              <h1
                data-step="hero-3"
                className="font-serif font-bold leading-[1.05] text-[clamp(2.4rem,5.5vw,5.5rem)]"
              >
                <span className="block">312,847 canciones.</span>
                <span className="block text-accent italic">69.3% mienten.</span>
              </h1>
              {showSubtitle && (
                <p
                  data-step="hero-4"
                  className="mt-6 font-serif italic text-lg md:text-xl text-ink-dim max-w-[55ch] mx-auto"
                >
                  <Typewriter
                    text="Quieres creer que es coincidencia."
                    delay={400}
                    speed={32}
                  />
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="absolute bottom-10 left-16 font-mono text-[10px] text-ink-dim opacity-60 hidden md:block">
        ▶ señal de fondo: ruido blanco invertido
      </div>
    </div>
  );
}
