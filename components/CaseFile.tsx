"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { cn } from "@/lib/cn";

interface CaseFileProps {
  caseNumber: string;
  title: string;
  year: string;
  artist: string;
  hook: ReactNode;
  audio: ReactNode;
  verdict: ReactNode;
  study: ReactNode;
  connection: ReactNode;
  meme?: ReactNode;
  bgClass?: string;
  /** Adds data-step="{dataStepBase}-1" to the title — for narration spotlight. */
  dataStepBase?: string;
  /** Optional explicit data-step for the hook paragraph. */
  dataStepHook?: string;
}

const LAYER_LABELS = [
  { n: "01", t: "EL AUDIO" },
  { n: "02", t: "VEREDICTO IA" },
  { n: "03", t: "EL ESTUDIO" },
  { n: "04", t: "LA CONEXIÓN" },
];

export default function CaseFile({
  caseNumber,
  title,
  year,
  artist,
  hook,
  audio,
  verdict,
  study,
  connection,
  meme,
  bgClass,
  dataStepBase,
  dataStepHook,
}: CaseFileProps) {
  return (
    <div className={cn("w-full max-w-6xl", bgClass)}>
      {/* HEADER */}
      <Reveal>
        <div className="flex items-baseline gap-4 mb-3 flex-wrap">
          <div className="font-mono text-[11px] tracking-[0.3em] text-accent uppercase pb-2 border-b border-accent/30">
            CASO {caseNumber} · {year} · {artist}
          </div>
          {meme && <div className="ml-auto">{meme}</div>}
        </div>
      </Reveal>

      <Reveal delay={150}>
        <h2
          {...(dataStepBase ? { "data-step": `${dataStepBase}-1` } : {})}
          className="font-serif text-[clamp(2rem,4vw,3.6rem)] leading-[1.05] mb-2 text-ink"
        >
          {title}
        </h2>
      </Reveal>

      <Reveal delay={300}>
        <div
          {...(dataStepHook ? { "data-step": dataStepHook } : {})}
          className="font-serif italic text-lg md:text-xl text-ink-dim mb-8 max-w-[60ch] leading-snug"
        >
          {hook}
        </div>
      </Reveal>

      {/* LAYERS GRID */}
      <div className="grid md:grid-cols-2 gap-6">
        <Layer index={0} delay={400}>
          {audio}
        </Layer>
        <Layer index={1} delay={600}>
          {verdict}
        </Layer>
        <Layer index={2} delay={800}>
          {study}
        </Layer>
        <Layer index={3} delay={1000}>
          {connection}
        </Layer>
      </div>
    </div>
  );
}

function Layer({
  index,
  delay,
  children,
}: {
  index: number;
  delay: number;
  children: ReactNode;
}) {
  const meta = LAYER_LABELS[index];
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: delay / 1000 }}
      viewport={{ once: true, amount: 0.2 }}
      className="relative"
    >
      <div className="font-mono text-[10px] tracking-[0.3em] text-accent/70 uppercase mb-2 flex items-center gap-2">
        <span className="text-accent">▮</span>
        <span>CAPA {meta.n}</span>
        <span className="text-ink-dim/60">· {meta.t}</span>
      </div>
      {children}
    </motion.div>
  );
}
