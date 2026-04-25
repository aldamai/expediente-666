"use client";

import { useEffect } from "react";

interface StepSpotlightProps {
  sectionId: string;
  stepIndex: number;
  active: boolean;
}

/**
 * Adds a `step-active` class to the element with `data-step="{sectionId}-{N}"`
 * matching the current narration step. Scrolls it into view. CSS in
 * globals.css does the spotlight rendering.
 */
export default function StepSpotlight({
  sectionId,
  stepIndex,
  active,
}: StepSpotlightProps) {
  // Clear highlights on section change
  useEffect(() => {
    return () => {
      document.querySelectorAll(".step-active").forEach((n) =>
        n.classList.remove("step-active")
      );
    };
  }, [sectionId]);

  // Apply highlight on each step change
  useEffect(() => {
    if (!active) {
      document.querySelectorAll(".step-active").forEach((n) =>
        n.classList.remove("step-active")
      );
      return;
    }
    const selector = `[data-step="${sectionId}-${stepIndex + 1}"]`;
    const el = document.querySelector(selector) as HTMLElement | null;
    if (!el) return; // keep previous highlight if nothing matches this step

    document.querySelectorAll(".step-active").forEach((n) =>
      n.classList.remove("step-active")
    );
    el.classList.add("step-active");

    // Scroll the deck so the highlighted step is centered, but clamped to
    // the section's vertical bounds — never overshoot into the next section.
    const section = el.closest("section") as HTMLElement | null;
    const deck = section?.parentElement as HTMLElement | null;
    if (!section || !deck) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const deckRect = deck.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const sectionRect = section.getBoundingClientRect();
    const viewport = deck.clientHeight;

    const elTopInDeck = elRect.top - deckRect.top + deck.scrollTop;
    const sectionTopInDeck =
      sectionRect.top - deckRect.top + deck.scrollTop;
    const sectionBottomInDeck = sectionTopInDeck + section.offsetHeight;

    // Center the element vertically in the viewport
    let target = elTopInDeck + elRect.height / 2 - viewport / 2;

    // Clamp to section bounds
    if (section.offsetHeight > viewport) {
      target = Math.max(sectionTopInDeck, target);
      target = Math.min(sectionBottomInDeck - viewport, target);
    } else {
      // Section fits entirely in viewport — pin to section start
      target = sectionTopInDeck;
    }

    deck.scrollTo({ top: target, behavior: "smooth" });
  }, [sectionId, stepIndex, active]);

  return null;
}
