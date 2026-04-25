"use client";

import { useEffect } from "react";

interface Options {
  onNext: () => void;
  onPrev: () => void;
  onHome: () => void;
  onEnd: () => void;
  onReset: () => void;
}

export default function useKeyboardNav({
  onNext,
  onPrev,
  onHome,
  onEnd,
  onReset,
}: Options) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLElement &&
        e.target.matches("input, textarea")
      )
        return;

      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
        case " ":
          e.preventDefault();
          onNext();
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          e.preventDefault();
          onPrev();
          break;
        case "Home":
          e.preventDefault();
          onHome();
          break;
        case "End":
          e.preventDefault();
          onEnd();
          break;
        case "r":
        case "R":
          onReset();
          break;
        case "f":
        case "F":
          if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen?.();
          } else {
            document.exitFullscreen?.();
          }
          break;
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onNext, onPrev, onHome, onEnd, onReset]);
}
