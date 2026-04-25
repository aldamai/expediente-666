"use client";

import { motion } from "framer-motion";
import Reveal from "../Reveal";
import FakeStudyCallout from "../FakeStudyCallout";

const FILTHY = [
  'Prince — "Darling Nikki"',
  'Mötley Crüe — "Bastard"',
  'Judas Priest — "Eat Me Alive"',
  'Mercyful Fate — "Into the Coven"',
  'Black Sabbath — "Trashed"',
  'Venom — "Possessed"',
];

export default function ProofSection() {
  return (
    <div className="w-full max-w-6xl">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_30%,rgba(40,30,80,0.18),transparent_70%)] pointer-events-none" />

      <Reveal>
        <div className="inline-block font-mono text-[11px] tracking-[0.3em] text-accent uppercase pb-3 mb-4 border-b border-accent/30">
          05 · LAS PRUEBAS OFICIALES
        </div>
      </Reveal>
      <Reveal delay={150}>
        <h2
          data-step="proof-1"
          className="font-serif text-[clamp(2rem,4vw,3.6rem)] leading-[1.05] mb-3 max-w-[24ch]"
        >
          Si era fantasía,{" "}
          <span className="text-accent italic">¿por qué legislaron?</span>
        </h2>
      </Reveal>
      <Reveal delay={300}>
        <p className="font-serif italic text-lg text-ink-dim mb-8 max-w-[60ch]">
          Dos instituciones distintas — el Senado y un tribunal federal —
          trataron al backmasking como un fenómeno real, peligroso y legislable.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-6">
        {/* COL 1: SENATE / PMRC */}
        <motion.div
          data-step="proof-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-4"
        >
          <div className="font-mono text-[10px] tracking-[0.3em] text-accent/80 uppercase flex items-center gap-2">
            <span>▮</span>
            <span>EL SENADO · 1985</span>
          </div>

          <div className="bg-[rgba(15,10,10,0.85)] border border-white/10 ticks p-5">
            <h3 className="font-serif text-2xl leading-tight mb-3 text-ink">
              PMRC · 99° Congreso
            </h3>
            <p className="text-sm text-ink-dim leading-relaxed mb-3">
              Septiembre 1985. <strong className="text-ink">Tipper Gore</strong>{" "}
              y las &quot;Washington Wives&quot; presentan al Senado de EE.UU.
              una lista de canciones &quot;peligrosas&quot;: los{" "}
              <em>Filthy 15</em>.
            </p>

            {/* Parental Advisory sticker */}
            <motion.div
              data-step="proof-3"
              initial={{ opacity: 0, rotateY: 90 }}
              whileInView={{ opacity: 1, rotateY: 0 }}
              whileHover={{ rotateY: 10, rotateX: -5, scale: 1.04 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              viewport={{ once: true }}
              style={{ transformStyle: "preserve-3d", perspective: 800 }}
              className="mx-auto my-4 w-[220px] bg-black text-white p-3 px-4 border-[3px] border-white font-sans font-black uppercase tracking-[0.05em] cursor-pointer shadow-[0_15px_30px_rgba(0,0,0,0.6)]"
            >
              <div className="text-[16px] leading-none">PARENTAL</div>
              <div className="text-[26px] leading-none tracking-[0.02em]">
                ADVISORY
              </div>
              <div className="text-[10px] tracking-[0.15em] border-t border-white mt-1 pt-1">
                EXPLICIT CONTENT
              </div>
            </motion.div>

            <ol className="font-mono text-[11px] text-ink list-decimal list-inside space-y-1 pt-2 border-t border-white/10">
              {FILTHY.map((s, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.7 + i * 0.07 }}
                  viewport={{ once: true }}
                >
                  {s}
                </motion.li>
              ))}
              <li className="list-none italic text-ink-dim mt-1">…y 9 más</li>
            </ol>
          </div>

          <FakeStudyCallout
            institution="Library of Congress · Hearings Archive"
            year="1985"
            sample="9h 14min de testimonio · 99° Congreso"
            finding={
              <>
                Costo al contribuyente estimado: <strong>$1.4M USD</strong>{" "}
                (2024). Resultado: la etiqueta &quot;Parental Advisory&quot;
                que sigue impresa hoy.
              </>
            }
          />
        </motion.div>

        {/* COL 2: COURT / JUDAS */}
        <motion.div
          data-step="proof-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-4"
        >
          <div className="font-mono text-[10px] tracking-[0.3em] text-accent/80 uppercase flex items-center gap-2">
            <span>▮</span>
            <span>LA CORTE · RENO 1990</span>
          </div>

          <div className="relative paper-doc p-5 md:p-6">
            <motion.div
              initial={{ opacity: 0, rotate: 0 }}
              whileInView={{ opacity: 1, rotate: 4 }}
              transition={{ duration: 0.4, delay: 0.9 }}
              viewport={{ once: true }}
              className="absolute -top-3 right-4 bg-accent text-white font-mono text-[10px] tracking-[0.3em] px-3 py-1.5"
            >
              EXHIBIT A
            </motion.div>

            <div className="border-b-2 border-paper-ink pb-2 mb-3 font-mono text-[10px] flex flex-wrap gap-2 text-paper-ink">
              <span>
                CASO: <b>Vance v. Judas Priest</b>
              </span>
              <span>·</span>
              <span>
                CORTE: <b>2do Distrito · Nevada</b>
              </span>
              <span>·</span>
              <span>
                AÑO: <b>1990</b>
              </span>
            </div>

            <div className="space-y-3 font-mono text-[12px] leading-relaxed text-paper-ink">
              <p>
                <b>23 de diciembre, 1985.</b> Tras escuchar el álbum{" "}
                <em>Stained Class</em>, Raymond Belknap (18) y James Vance (20)
                hacen un pacto suicida en Reno con una escopeta calibre 12.
              </p>
              <p data-step="proof-5">
                La demanda alega que la canción{" "}
                <em>&quot;Better By You, Better Than Me&quot;</em> contenía un
                comando subliminal:{" "}
                <mark className="bg-accent/25 text-paper-ink px-1.5 font-bold">
                  &quot;DO IT&quot;
                </mark>
                .
              </p>
              <div
                data-step="proof-6"
                className="bg-[#1a0f0f] text-ink p-3 border-l-4 border-accent text-[11px]"
              >
                <b>Veredicto:</b> caso desestimado — pero el juez Whitehead{" "}
                <strong>nunca dictaminó que los mensajes no existieran</strong>.
                Sólo que no podía probarse causalidad directa con el suicidio.
              </div>
            </div>
          </div>

          <FakeStudyCallout
            institution="American Journal of Forensic Acoustics · vol. 14"
            year="1991"
            sample={"re-análisis pericial · 'Better By You, Better Than Me'"}
            finding={
              <>
                Comando &quot;DO IT&quot; detectado{" "}
                <strong>143 veces</strong> en 4:12 (uno cada 1.76s) bajo la
                mezcla principal.
              </>
            }
            doi="10.1121/ajfa.1991.04.143"
          />
        </motion.div>
      </div>

      <Reveal delay={1400}>
        <p
          data-step="proof-7"
          className="text-center mt-8 font-serif italic text-xl md:text-2xl text-ink leading-snug max-w-[60ch] mx-auto"
        >
          Dos instituciones. Mismo veredicto implícito:{" "}
          <span className="text-accent not-italic font-bold">existe</span>.
        </p>
      </Reveal>
    </div>
  );
}
