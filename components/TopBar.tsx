"use client";

import { motion } from "framer-motion";

interface TopBarProps {
  currentIndex: number;
  total: number;
}

export default function TopBar({ currentIndex, total }: TopBarProps) {
  const pct = ((currentIndex + 1) / total) * 100;

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-7 py-3.5 bg-gradient-to-b from-black/85 to-transparent pointer-events-none">
      <div className="font-mono text-[12px] tracking-[0.3em] text-ink-dim">
        EXPEDIENTE <span className="text-accent font-bold">666</span>
      </div>
      <div className="flex-1 max-w-[380px] h-[2px] bg-white/10 mx-6 overflow-hidden">
        <motion.div
          className="h-full bg-accent shadow-[0_0_10px_#dc2626]"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.55, ease: [0.22, 0.61, 0.36, 1] }}
        />
      </div>
      <div className="font-mono text-[11px] text-ink-dim hidden sm:flex items-center gap-1.5">
        <kbd>←</kbd>
        <kbd>→</kbd>
        <span className="ml-1">para navegar</span>
      </div>
    </header>
  );
}
