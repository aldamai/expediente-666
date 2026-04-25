"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SECTIONS } from "@/lib/sections";
import { getAllAssets } from "@/lib/assets";
import { DeckContext } from "@/lib/deckContext";
import useKeyboardNav from "@/hooks/useKeyboardNav";
import useNarration from "@/hooks/useNarration";
import usePrefetch from "@/hooks/usePrefetch";
import TopBar from "./TopBar";
import DotNav from "./DotNav";
import HelpHint from "./HelpHint";
import NarrationControl from "./NarrationControl";
import AmbientVideoLayer from "./AmbientVideoLayer";
import NarratorPresence from "./NarratorPresence";
import StepSpotlight from "./StepSpotlight";

import HeroSection from "./sections/HeroSection";
import CrowleySection from "./sections/CrowleySection";
import BeatlesSection from "./sections/BeatlesSection";
import StairwaySection from "./sections/StairwaySection";
import HotelSection from "./sections/HotelSection";
import ProofSection from "./sections/ProofSection";
import MKUltraSection from "./sections/MKUltraSection";
import AgreementSection from "./sections/AgreementSection";
import ClosingSection from "./sections/ClosingSection";

const SECTION_COMPONENTS = [
  HeroSection,
  CrowleySection,
  BeatlesSection,
  StairwaySection,
  HotelSection,
  ProofSection,
  MKUltraSection,
  AgreementSection,
  ClosingSection,
];

export default function Deck() {
  const deckRef = useRef<HTMLElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [started, setStarted] = useState(false);

  // Warm the browser cache for every audio/video/image the deck will reach
  // before the user clicks Iniciar — no buffering hiccups during the show.
  const assets = useMemo(() => getAllAssets(), []);
  const prefetch = usePrefetch(assets);

  const goTo = useCallback(
    (idx: number, behavior: ScrollBehavior = "smooth") => {
      const clamped = Math.max(0, Math.min(SECTIONS.length - 1, idx));
      sectionRefs.current[clamped]?.scrollIntoView({
        behavior,
        block: "start",
      });
    },
    []
  );

  const advance = useCallback(() => {
    const next = currentIndex + 1;
    if (next >= SECTIONS.length) return;
    // Optimistically update currentIndex so useNarration starts the next
    // section's audio even if the IntersectionObserver lags after smooth
    // scroll (especially with proximity scroll-snap).
    setCurrentIndex(next);
    goTo(next);
  }, [currentIndex, goTo]);

  useKeyboardNav({
    onNext: () => goTo(currentIndex + 1),
    onPrev: () => goTo(currentIndex - 1),
    onHome: () => goTo(0),
    onEnd: () => goTo(SECTIONS.length - 1),
    onReset: () => goTo(0),
  });

  // Section observer for active index
  useEffect(() => {
    const root = deckRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            const idx = sectionRefs.current.indexOf(
              entry.target as HTMLElement
            );
            if (idx !== -1) setCurrentIndex(idx);
          }
        }
      },
      { root, threshold: [0.5] }
    );
    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Narration playback + auto-advance
  const narration = useNarration({
    currentIndex,
    started,
    onAdvance: advance,
  });

  const handleStart = useCallback(() => {
    // Trigger play() inside the user gesture so the browser allows autoplay.
    narration.unlock(0);
    // Tell every AudioPlayer to unlock its AudioContext while we're still in
    // the gesture, so interlude playback won't be blocked later.
    window.dispatchEvent(new Event("expediente:unlock-audio"));
    setStarted(true);
  }, [narration]);

  /**
   * Manual jump from DotNav: stop current narration, start the target's
   * narration immediately, and snap-scroll to it (no smooth animation so we
   * don't trigger intermediate sections via scroll-snap-stop).
   */
  const handleJump = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(SECTIONS.length - 1, idx));
      if (started) {
        narration.jumpTo(clamped);
      }
      // Optimistic: update current index immediately so the active dot reflects
      // the click — IntersectionObserver may not fire cleanly on instant scroll.
      setCurrentIndex(clamped);
      goTo(clamped, "auto");
    },
    [goTo, narration, started]
  );

  const currentSection = SECTIONS[currentIndex];
  const ambientActive = !currentSection.hideAmbient;
  const narratorVisible = started && currentIndex > 0 && currentIndex < SECTIONS.length - 1;

  // When section changes, broadcast so any in-section media (AudioPlayer,
  // FullscreenVideo, ClosingSection videos, etc.) stops + resets.
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("expediente:section-change", {
        detail: { sectionId: currentSection.id },
      })
    );
  }, [currentSection.id]);

  return (
    <DeckContext.Provider
      value={{
        started,
        currentSectionId: currentSection.id,
        narrationStepIndex: narration.stepIndex,
        narrationStepCount: narration.stepCount,
      }}
    >
      <AmbientVideoLayer
        src={currentSection.ambientVideo || "/video/matrix-open-matte.mp4"}
        active={ambientActive}
        opacity={currentSection.ambientOpacity ?? 0.18}
        blendMode={currentSection.ambientBlend || "screen"}
      />

      <TopBar currentIndex={currentIndex} total={SECTIONS.length} />
      <DotNav currentIndex={currentIndex} onJump={handleJump} />
      <HelpHint />

      {started && (
        <NarrationControl
          paused={narration.paused}
          muted={narration.muted}
          duration={narration.duration}
          currentTime={narration.currentTime}
          stepIndex={narration.stepIndex}
          stepCount={narration.stepCount}
          onTogglePlay={narration.togglePlay}
          onToggleMute={narration.toggleMute}
          onSkip={narration.skipStep}
        />
      )}

      <NarratorPresence
        videoSrc={currentSection.narratorVideo || "/video/matrix-open-matte.mp4"}
        blend={currentSection.narratorBlend || "screen"}
        fit={currentSection.narratorFit || "cover"}
        caption={currentSection.narratorCaption}
        visible={narratorVisible}
      />

      <StepSpotlight
        sectionId={currentSection.id}
        stepIndex={narration.stepIndex}
        active={started}
      />

      <main
        ref={deckRef}
        className="deck-scroll scroll-snap-y overflow-y-scroll h-screen relative"
        style={{ zIndex: 2 }}
      >
        {SECTION_COMPONENTS.map((Section, i) => (
          <section
            key={SECTIONS[i].id}
            id={SECTIONS[i].id}
            ref={(el) => {
              sectionRefs.current[i] = el;
            }}
            className="scroll-snap-start min-h-screen relative overflow-hidden flex items-center justify-center px-6 md:px-20 pt-24 pb-32 md:pb-40"
          >
            <Section />
          </section>
        ))}
      </main>

      <StartOverlay
        show={!started}
        onStart={handleStart}
        prefetchLoaded={prefetch.loaded}
        prefetchTotal={prefetch.total}
        prefetchReady={prefetch.ready}
      />
    </DeckContext.Provider>
  );
}

function StartOverlay({
  show,
  onStart,
  prefetchLoaded,
  prefetchTotal,
  prefetchReady,
}: {
  show: boolean;
  onStart: () => void;
  prefetchLoaded: number;
  prefetchTotal: number;
  prefetchReady: boolean;
}) {
  const pct = prefetchTotal > 0
    ? Math.min(100, (prefetchLoaded / prefetchTotal) * 100)
    : 100;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[9990] flex items-center justify-center bg-black/85 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center max-w-[520px] px-8"
          >
            <div className="font-mono text-[10px] tracking-[0.4em] text-accent uppercase mb-6">
              ▮ EXPEDIENTE 666
            </div>
            <h1 className="font-serif text-[clamp(2rem,4vw,3.4rem)] leading-tight mb-4 text-ink">
              Una transmisión interceptada.
            </h1>
            <p className="font-serif italic text-base md:text-lg text-ink-dim mb-6 leading-snug">
              9 minutos. Audio en vivo. Avanza solo.
              <br />
              Pon el sonido al máximo.
            </p>

            {/* Prefetch progress */}
            <div className="mb-6 mx-auto max-w-[360px]">
              <div className="flex items-baseline justify-between font-mono text-[10px] tracking-[0.2em] text-ink-dim mb-1.5 uppercase">
                <span>{prefetchReady ? "archivos listos" : "precargando archivos"}</span>
                <span className="text-accent tabular-nums">
                  {prefetchLoaded} / {prefetchTotal}
                </span>
              </div>
              <div className="h-[3px] bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-accent transition-[width] duration-200"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>

            <button
              onClick={onStart}
              disabled={!prefetchReady}
              className={`group inline-flex items-center gap-3 border-2 px-8 py-4 font-mono text-[12px] tracking-[0.4em] uppercase transition-colors ${
                prefetchReady
                  ? "border-accent text-accent hover:bg-accent hover:text-black animate-pulse-red"
                  : "border-ink-dim/40 text-ink-dim/60 cursor-not-allowed"
              }`}
            >
              <span aria-hidden>▶</span>
              <span>
                {prefetchReady ? "Iniciar expediente" : "Cargando…"}
              </span>
            </button>
            <p className="mt-8 font-mono text-[10px] tracking-[0.25em] text-ink-dim/70">
              ↑↓ Avanzar manualmente · Space pausar · Esc reiniciar
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
