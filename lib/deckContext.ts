"use client";

import { createContext, useContext } from "react";

export interface DeckContextValue {
  started: boolean;
  currentSectionId: string;
  /** Current narration step index within the active section (0-based). */
  narrationStepIndex: number;
  /** Total narration steps in the active section. */
  narrationStepCount: number;
}

export const DeckContext = createContext<DeckContextValue>({
  started: false,
  currentSectionId: "",
  narrationStepIndex: 0,
  narrationStepCount: 1,
});

export function useDeck() {
  return useContext(DeckContext);
}
