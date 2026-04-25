"use client";

import { motion } from "framer-motion";
import Reveal from "../Reveal";

export default function JudasPriestSection() {
  return (
    <div className="w-full max-w-5xl">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(180,0,0,0.18),transparent_30%,transparent_70%,rgba(180,0,0,0.18))] pointer-events-none" />

      <Reveal>
        <div className="inline-block font-mono text-[11px] tracking-[0.3em] text-accent uppercase pb-3 mb-4 border-b border-accent/30">
          05 · EXPEDIENTE JUDICIAL · RENO, NEVADA
        </div>
      </Reveal>
      <Reveal delay={200}>
        <h2 className="font-serif text-[clamp(2rem,4vw,3.8rem)] leading-[1.05] mb-8 max-w-[20ch]">
          Cuando un tribunal{" "}
          <span className="text-accent italic">federal</span> investigó una canción.
        </h2>
      </Reveal>

      <motion.div
        initial={{ opacity: 0, y: 30, rotate: 1 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.9, delay: 0.5 }}
        viewport={{ once: true }}
        className="relative paper-doc p-8 md:p-10 mx-auto max-w-3xl"
      >
        {/* EXHIBIT A stamp */}
        <motion.div
          initial={{ opacity: 0, rotate: 0 }}
          whileInView={{ opacity: 1, rotate: 3 }}
          transition={{ duration: 0.4, delay: 1.2 }}
          viewport={{ once: true }}
          className="absolute -top-3 right-6 bg-accent text-white font-mono text-[10px] tracking-[0.3em] px-3 py-1.5"
        >
          EXHIBIT A
        </motion.div>

        <div className="border-b-2 border-paper-ink pb-3 mb-4 font-mono text-xs flex justify-between flex-wrap gap-2.5">
          <div>
            CASO: <b>Vance v. Judas Priest / CBS Records</b>
          </div>
          <div>
            CORTE: <b>2do Distrito · Nevada</b>
          </div>
          <div>
            AÑO: <b>1990</b>
          </div>
        </div>

        <div className="space-y-3 text-paper-ink font-mono text-[0.95rem] leading-relaxed">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <strong>23 de diciembre, 1985.</strong> Tras escuchar durante horas el
            álbum <em>Stained Class</em> de Judas Priest, dos jóvenes —{" "}
            <b>Raymond Belknap (18)</b> y <b>James Vance (20)</b> — caminan a un
            parque infantil en Reno con una escopeta calibre 12.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.0 }}
            viewport={{ once: true }}
          >
            Belknap dispara primero.{" "}
            <span className="redact" title="Contenido clasificado">
              ████████████
            </span>{" "}
            Vance sobrevive con el rostro destruido. Fallece tres años después por
            complicaciones.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            viewport={{ once: true }}
          >
            La demanda alega que la canción{" "}
            <em>&quot;Better By You, Better Than Me&quot;</em> contenía un comando
            subliminal:{" "}
            <mark className="bg-accent/25 text-paper-ink px-1.5 animate-glitch font-bold">
              &quot;DO IT&quot;
            </mark>
            , repetido decenas de veces bajo la mezcla principal.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.4 }}
            viewport={{ once: true }}
            className="bg-[#eee2c1] p-4 px-5 border-l-4 border-accent my-4"
          >
            <div className="font-mono text-[11px] text-[#8a7744] mb-2">
              — Rob Halford, vocalista, bajo juramento:
            </div>
            <div className="font-serif text-xl italic">
              &quot;Si hubiéramos querido insertar mensajes, habríamos puesto
              &apos;compra más discos&apos;, no &apos;hazlo&apos;.&quot;
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.6 }}
            viewport={{ once: true }}
            className="bg-[#1a0f0f] text-ink p-4 px-5 border-l-4 border-accent mt-5 font-mono text-[0.9rem] leading-relaxed"
          >
            <b>Veredicto final:</b> el caso fue{" "}
            <u className="decoration-accent">desestimado</u> — pero el juez{" "}
            <em className="text-gold">Jerry Whitehead</em>{" "}
            <strong>nunca dictaminó que los mensajes no existieran</strong>. Dictaminó
            únicamente que no podía probarse causalidad directa con el suicidio.
          </motion.div>

          {/* handwritten signature */}
          <motion.svg
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 2.5, delay: 2 }}
            viewport={{ once: true }}
            viewBox="0 0 200 40"
            className="h-10 w-40 mt-4 ml-auto"
          >
            <motion.path
              d="M5 30 Q 20 5 35 20 T 65 25 Q 80 5 95 20 Q 110 30 130 15 Q 150 5 170 25"
              fill="none"
              stroke="#12100c"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 2 }}
              viewport={{ once: true }}
            />
          </motion.svg>
        </div>
      </motion.div>
    </div>
  );
}
