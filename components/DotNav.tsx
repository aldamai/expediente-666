"use client";

import { SECTIONS } from "@/lib/sections";
import { cn } from "@/lib/cn";

interface DotNavProps {
  currentIndex: number;
  onJump: (idx: number) => void;
}

export default function DotNav({ currentIndex, onJump }: DotNavProps) {
  return (
    <nav
      className="fixed right-5 top-1/2 -translate-y-1/2 z-[100] hidden md:flex flex-col gap-3"
      aria-label="Navegación de secciones"
    >
      {SECTIONS.map((s, i) => {
        const active = i === currentIndex;
        return (
          <button
            key={s.id}
            onClick={() => onJump(i)}
            className="group relative p-1"
            aria-label={`Ir a sección ${s.number} — ${s.title}`}
          >
            <span
              className={cn(
                "block w-2 h-2 rounded-full transition-all",
                active
                  ? "bg-accent scale-150 shadow-[0_0_10px_#dc2626]"
                  : "bg-white/20 group-hover:bg-ink-dim group-hover:scale-125"
              )}
            />
            <span
              className={cn(
                "absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap",
                "font-mono text-[10px] tracking-widest uppercase transition-opacity duration-200",
                active
                  ? "opacity-100 text-accent"
                  : "opacity-0 group-hover:opacity-80 text-ink-dim"
              )}
            >
              {s.number} · {s.title}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
