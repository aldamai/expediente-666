"use client";

import { motion } from "framer-motion";
import Reveal from "../Reveal";

const CLUES = [
  'Portada de Sgt. Pepper\'s (1967): Lennon incluye la foto de Crowley.',
  '"Strawberry Fields" al revés: "I buried Paul".',
  "Portada de Abbey Road: Paul sin zapatos (costumbre funeraria).",
  'Matrícula del Volkswagen: "28 IF" (edad que tendría si viviera).',
];

export default function BeatlesSection() {
  return (
    <div className="w-full max-w-6xl">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_40%,rgba(60,40,80,0.18),transparent_70%)] pointer-events-none" />

      <Reveal>
        <div className="inline-block font-mono text-[11px] tracking-[0.3em] text-accent uppercase pb-3 mb-4 border-b border-accent/30">
          02 · 1966 — 1969
        </div>
      </Reveal>
      <Reveal delay={200}>
        <h2 className="font-serif text-[clamp(2rem,4vw,3.8rem)] leading-[1.05] mb-10 max-w-[22ch]">
          El virus llega al pop:{" "}
          <span className="text-accent italic">Paul está muerto.</span>
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <Reveal delay={400}>
            <p className="text-base leading-relaxed">
              Durante <em>Revolver</em> (1966), los Beatles experimentan con cintas
              invertidas en &quot;Rain&quot;. Tres años después, en{" "}
              <em>Revolution 9</em>, aparece una secuencia que — al reproducirse al
              revés — los fans juran oír como:
            </p>
          </Reveal>

          {/* Stylized cassette tape */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="relative my-6 mx-auto w-[300px] h-[180px] bg-gradient-to-br from-[#2a1f1f] to-[#0f0808] border border-white/20 rounded-sm shadow-xl p-6"
          >
            <div className="text-center font-mono text-[10px] tracking-widest text-ink-dim mb-2">
              REEL A · 1968
            </div>
            <div className="flex justify-around items-center h-[90px]">
              <motion.div
                className="w-16 h-16 rounded-full border-4 border-ink-dim bg-black relative"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute inset-2 rounded-full border border-ink-dim/40" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-ink-dim" />
              </motion.div>
              <motion.div
                className="w-16 h-16 rounded-full border-4 border-ink-dim bg-black relative"
                animate={{ rotate: -360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute inset-2 rounded-full border border-ink-dim/40" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-ink-dim" />
              </motion.div>
            </div>
            <div className="text-center font-mono text-[10px] text-ink-dim mt-2 tracking-widest">
              REVOLUTION № 9
            </div>
          </motion.div>

          <Reveal delay={700}>
            <div className="font-serif text-[clamp(1.4rem,2.5vw,2.2rem)] italic leading-tight pl-5 border-l-4 border-accent my-8 text-[#ddd4be]">
              &quot;Turn me on, <span className="text-accent">dead man</span>.&quot;
            </div>
          </Reveal>

          <Reveal delay={900}>
            <p className="text-base leading-relaxed">
              Nace la leyenda <strong>Paul is Dead</strong>: McCartney habría muerto
              en un accidente en 1966 y habría sido reemplazado. La banda, según la
              teoría, dejó pistas en cada disco.
            </p>
          </Reveal>
        </div>

        <div>
          <Reveal delay={500}>
            <div className="relative ticks bg-[rgba(15,10,10,0.8)] border-l-[3px] border-accent p-5 text-sm leading-relaxed">
              <div className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase mb-2">
                NO ES COINCIDENCIA
              </div>
              <div>
                En la portada de <em>Sgt. Pepper&apos;s</em> (1967), John Lennon incluye
                la foto de <strong>Aleister Crowley</strong> entre los rostros
                &quot;que cambiaron el mundo&quot;. Los Beatles{" "}
                <u className="decoration-accent">sabían exactamente quién era él</u>{" "}
                — y qué enseñaba.
              </div>
            </div>
          </Reveal>

          <ul className="mt-6 font-mono text-[12px] text-[#c9c0b0]">
            {CLUES.map((clue, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.15 }}
                viewport={{ once: true }}
                className="py-2 border-b border-dashed border-white/10 flex gap-3"
              >
                <span className="text-accent font-bold">→</span>
                <span>{clue}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
