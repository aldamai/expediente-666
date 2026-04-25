"use client";

import { createContext, useContext } from "react";

export interface DeckContextValue {
  started: boolean;
  currentSectionId: string;
}

export const DeckContext = createContext<DeckContextValue>({
  started: false,
  currentSectionId: "",
});

export function useDeck() {
  return useContext(DeckContext);
}
