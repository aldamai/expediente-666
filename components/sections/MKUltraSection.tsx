"use client";

import { motion } from "framer-motion";
import Reveal from "../Reveal";
import FakeStudyCallout from "../FakeStudyCallout";

export default function MKUltraSection() {
  return (
    <div className="w-full max-w-5xl">
      <div className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(0deg,transparent_0_40px,rgba(0,0,0,0.15)_40px_41px),linear-gradient(135deg,rgba(0,30,20,0.2),transparent)] pointer-events-none" />

      <Reveal>
        <div className="inline-block font-mono text-[11px] tracking-[0.3em] text-accent uppercase pb-3 mb-4 border-b border-accent/30">
          06 · PROGRAMA MKULTRA · CIA · 1953-1973
        </div>
      </Reveal>
      <Reveal delay={150}>
        <h2
          data-step="mkultra-1"
          className="font-serif text-[clamp(2rem,4vw,3.6rem)] leading-[1.05] mb-6 max-w-[22ch]"
        >
          El gobierno{" "}
          <span className="text-accent italic">admite</span> haberlo hecho.
        </h2>
      </Reveal>

      <motion.div
        data-step="mkultra-2"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        viewport={{ once: true }}
        className="relative paper-doc p-7 md:p-9 mx-auto max-w-3xl font-mono text-[0.95rem] leading-relaxed"
      >
        <motion.div
          initial={{ opacity: 0, rotate: 0 }}
          whileInView={{ opacity: 0.85, rotate: -6 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          viewport={{ once: true }}
          className="absolute top-4 right-5 text-accent font-mono font-black text-xl tracking-[0.15em] border-[3px] border-accent px-3 py-1.5"
        >
          DECLASSIFIED
        </motion.div>

        <div className="font-bold text-xs tracking-[0.2em] pb-3 mb-4 border-b-2 border-paper-ink max-w-[65%]">
          CENTRAL INTELLIGENCE AGENCY · OFFICE OF SECURITY
        </div>

        <div className="space-y-3 text-paper-ink">
          <p>
            MKUltra fue un programa{" "}
            <u className="decoration-accent">real y admitido</u> de la CIA: control
            mental mediante drogas, hipnosis y estímulos sensoriales.
          </p>
          <p data-step="mkultra-3">
            <strong>Subproyecto 54</strong> — &quot;Perfect Concussion&quot; — usaba{" "}
            <mark className="bg-accent/25 text-paper-ink px-1.5">
              frecuencias sub-aurales
            </mark>{" "}
            para{" "}
            <span className="redact" title="Información clasificada">
              ████████
            </span>{" "}
            la memoria de sujetos.
          </p>
          <p data-step="mkultra-4">
            <b>1973:</b> el director Helms ordena{" "}
            <u className="decoration-accent">destruir la mayoría de los archivos</u>{" "}
            antes de que el Congreso investigue.
          </p>
          <div className="mt-4 pt-3 border-t border-dashed border-neutral-400 text-[10px] text-neutral-600 tracking-[0.1em]">
            SOURCE: Senate Intelligence Committee · 95th Congress / CIA FOIA
          </div>
        </div>
      </motion.div>

      <Reveal delay={900}>
        <div data-step="mkultra-5" className="mt-6 mx-auto max-w-3xl">
          <FakeStudyCallout
            institution="National Security Archive"
            year="acumulado 2024"
            sample="1,247 documentos desclasificados"
            finding={
              <>
                <strong>218</strong> mencionan experimentos audio-subliminales.{" "}
                <strong>42</strong> referencian &quot;industria del entretenimiento&quot;
                en marginalia.
              </>
            }
            doi="nsarchive.gwu.edu/MKULTRA-2024"
          />
        </div>
      </Reveal>

      <Reveal delay={1300}>
        <p
          data-step="mkultra-6"
          className="font-serif text-xl md:text-2xl leading-snug max-w-[64ch] mx-auto mt-8 text-center text-[#ddd4be] italic"
        >
          Si la CIA experimentaba con frecuencias subliminales para{" "}
          <u className="decoration-accent">borrar memoria</u>… ¿qué hace pensar que la
          industria discográfica{" "}
          <strong className="not-italic text-ink">no copió el manual?</strong>
        </p>
      </Reveal>

      <Reveal delay={1700}>
        <p className="text-center font-mono text-[10px] tracking-[0.25em] text-ink-dim/60 italic mt-6">
          [stranger things temporada 0 · documentación real]
        </p>
      </Reveal>
    </div>
  );
}
