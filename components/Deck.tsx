"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SECTIONS } from "@/lib/sections";
import useKeyboardNav from "@/hooks/useKeyboardNav";
import TopBar from "./TopBar";
import DotNav from "./DotNav";
import HelpHint from "./HelpHint";

import HeroSection from "./sections/HeroSection";
import CrowleySection from "./sections/CrowleySection";
import BeatlesSection from "./sections/BeatlesSection";
import StairwaySection from "./sections/StairwaySection";
import HotelSection from "./sections/HotelSection";
import JudasPriestSection from "./sections/JudasPriestSection";
import PMRCSection from "./sections/PMRCSection";
import MKUltraSection from "./sections/MKUltraSection";
import ModernSection from "./sections/ModernSection";
import ClosingSection from "./sections/ClosingSection";

const SECTION_COMPONENTS = [
  HeroSection,
  CrowleySection,
  BeatlesSection,
  StairwaySection,
  HotelSection,
  JudasPriestSection,
  PMRCSection,
  MKUltraSection,
  ModernSection,
  ClosingSection,
];

export default function Deck() {
  const deckRef = useRef<HTMLElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const goTo = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(SECTIONS.length - 1, idx));
    sectionRefs.current[clamped]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  useKeyboardNav({
    onNext: () => goTo(currentIndex + 1),
    onPrev: () => goTo(currentIndex - 1),
    onHome: () => goTo(0),
    onEnd: () => goTo(SECTIONS.length - 1),
    onReset: () => goTo(0),
  });

  // Observe sections to update current index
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

  return (
    <>
      <TopBar currentIndex={currentIndex} total={SECTIONS.length} />
      <DotNav currentIndex={currentIndex} onJump={goTo} />
      <HelpHint />

      <main
        ref={deckRef}
        className="deck-scroll scroll-snap-y overflow-y-scroll h-screen"
      >
        {SECTION_COMPONENTS.map((Section, i) => (
          <section
            key={SECTIONS[i].id}
            id={SECTIONS[i].id}
            ref={(el) => {
              sectionRefs.current[i] = el;
            }}
            className="scroll-snap-start min-h-screen relative overflow-hidden flex items-center justify-center px-6 md:px-20 pt-24 pb-16"
          >
            <Section />
          </section>
        ))}
      </main>
    </>
  );
}
