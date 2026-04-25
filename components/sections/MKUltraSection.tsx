"use client";

import { motion } from "framer-motion";
import Reveal from "../Reveal";

export default function MKUltraSection() {
  return (
    <div className="w-full max-w-5xl">
      <div className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(0deg,transparent_0_40px,rgba(0,0,0,0.15)_40px_41px),linear-gradient(135deg,rgba(0,30,20,0.2),transparent)] pointer-events-none" />

      <Reveal>
        <div className="inline-block font-mono text-[11px] tracking-[0.3em] text-accent uppercase pb-3 mb-4 border-b border-accent/30">
          07 · PROGRAMA MKULTRA · CIA · 1953-1973
        </div>
      </Reveal>
      <Reveal delay={200}>
        <h2 className="font-serif text-[clamp(2rem,4vw,3.8rem)] leading-[1.05] mb-8 max-w-[22ch]">
          Si el gobierno <span className="text-accent italic">admite</span>{" "}
          haberlo hecho…
        </h2>
      </Reveal>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
        className="relative paper-doc p-8 md:p-10 mx-auto max-w-3xl font-mono text-[0.95rem] leading-relaxed"
      >
        <motion.div
          initial={{ opacity: 0, rotate: 0 }}
          whileInView={{ opacity: 0.8, rotate: -6 }}
          transition={{ duration: 0.5, delay: 1.1 }}
          viewport={{ once: true }}
          className="absolute top-5 right-6 text-accent font-mono font-black text-xl tracking-[0.15em] border-[3px] border-accent px-3.5 py-1.5"
        >
          DECLASSIFIED
        </motion.div>

        <div className="font-bold text-xs tracking-[0.2em] pb-3 mb-4 border-b-2 border-paper-ink max-w-[65%]">
          CENTRAL INTELLIGENCE AGENCY · OFFICE OF SECURITY
        </div>

        <div className="space-y-3 text-paper-ink">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            viewport={{ once: true }}
          >
            MKUltra fue un programa{" "}
            <u className="decoration-accent">real y admitido</u> de la CIA, enfocado
            en <strong>control mental mediante drogas, hipnosis y estímulos
            sensoriales</strong>.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            viewport={{ once: true }}
          >
            El <strong>Subproyecto 54</strong> — &quot;Perfect Concussion&quot; —
            buscaba específicamente usar{" "}
            <mark className="bg-accent/25 text-paper-ink px-1.5">
              frecuencias sub-aurales
            </mark>{" "}
            (bajo el umbral consciente de la audición) para{" "}
            <span className="redact" title="Información clasificada">
              ████████
            </span>{" "}
            la memoria de sujetos experimentales.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.1 }}
            viewport={{ once: true }}
          >
            En <b>1973</b>, el director Richard Helms ordenó{" "}
            <u className="decoration-accent">destruir la mayoría de los archivos</u>{" "}
            antes de que el Congreso pudiera investigar. Lo que sabemos hoy son solo
            los documentos que sobrevivieron a la destrucción.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.3 }}
            viewport={{ once: true }}
          >
            Desclasificaciones adicionales: <b>2001, 2018, 2024, 2025</b>. El{" "}
            <em>National Security Archive</em> ha publicado{" "}
            <b>+1,200 documentos</b> relacionados.
          </motion.p>
          <div className="mt-5 pt-3 border-t border-dashed border-neutral-400 text-[10px] text-neutral-600 tracking-[0.1em]">
            SOURCE: Senate Intelligence Committee Hearings, 95th Congress / CIA FOIA
            Reading Room
          </div>
        </div>
      </motion.div>

      <Reveal delay={1400}>
        <p className="font-serif text-xl md:text-2xl leading-snug max-w-[70ch] mx-auto mt-8 text-center text-[#ddd4be] italic">
          Si la agencia más secreta del planeta experimentaba con frecuencias
          subliminales para <u className="decoration-accent">borrar memoria</u>…
          ¿qué hace suponer que la industria discográfica, cuyo negocio literal{" "}
          <em className="not-italic text-accent">es</em> la manipulación emocional,{" "}
          <strong className="not-italic text-ink">
            no adoptaría técnicas similares?
          </strong>
        </p>
      </Reveal>
    </div>
  );
}
