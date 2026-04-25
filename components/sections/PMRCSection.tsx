"use client";

import { motion } from "framer-motion";
import Reveal from "../Reveal";

const FILTHY = [
  'Prince — "Darling Nikki"',
  'Mötley Crüe — "Bastard"',
  'Judas Priest — "Eat Me Alive"',
  'Vanity — "Strap On Robbie Baby"',
  'Mercyful Fate — "Into the Coven"',
  'Black Sabbath — "Trashed"',
  'Venom — "Possessed"',
];

export default function PMRCSection() {
  return (
    <div className="w-full max-w-6xl grid md:grid-cols-[1.2fr_1fr] gap-10 items-center">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_50%,rgba(20,20,60,0.22),transparent_60%)] pointer-events-none" />

      <div>
        <Reveal>
          <div className="inline-block font-mono text-[11px] tracking-[0.3em] text-accent uppercase pb-3 mb-4 border-b border-accent/30">
            06 · INTERVENCIÓN GUBERNAMENTAL
          </div>
        </Reveal>
        <Reveal delay={200}>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.8rem)] leading-[1.05] mb-6">
            El Senado de EE.UU.
            <br />
            <span className="text-accent italic">convocó audiencias</span> por esto.
          </h2>
        </Reveal>
        <Reveal delay={400}>
          <p className="text-base leading-relaxed mb-4 max-w-[55ch]">
            En <b>septiembre de 1985</b>, el Senado abrió audiencias formales sobre
            contenido musical. El grupo de presión <strong>PMRC (Parents Music
            Resource Center)</strong>, fundado por <b>Tipper Gore</b> (esposa del
            futuro VP Al Gore), presentó una lista de canciones &quot;peligrosas&quot;:
            los <em>Filthy 15</em>.
          </p>
        </Reveal>
        <Reveal delay={600}>
          <p className="text-base leading-relaxed mb-6 max-w-[55ch]">
            Resultado institucional: nace la etiqueta{" "}
            <strong>&quot;Parental Advisory · Explicit Content&quot;</strong> que hoy
            sigue impresa en discos. Estados como <b>Arkansas y California</b>{" "}
            intentaron aprobar leyes{" "}
            <u className="decoration-accent">anti-backmasking específicas</u>.
          </p>
        </Reveal>
        <Reveal delay={800}>
          <div className="relative bg-[#0f0a0a] border-l-[3px] border-accent p-5 font-serif text-xl italic text-ink my-6">
            &quot;Si el backmasking era solo una fantasía cristiana — ¿por qué el
            Congreso legisló sobre él?&quot;
          </div>
        </Reveal>
      </div>

      <div>
        {/* 3D Flip Sticker */}
        <motion.div
          initial={{ opacity: 0, rotateY: 90, y: 30 }}
          whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
          whileHover={{ rotateY: 12, rotateX: -5, scale: 1.06 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          viewport={{ once: true }}
          style={{ transformStyle: "preserve-3d", perspective: 800 }}
          className="mx-auto mb-6 w-[280px] bg-black text-white p-4 px-5 border-[3px] border-white font-sans font-black uppercase tracking-[0.05em] cursor-pointer shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
        >
          <div className="text-[22px] leading-none">PARENTAL</div>
          <div className="text-[34px] leading-none tracking-[0.02em]">ADVISORY</div>
          <div className="text-[13px] tracking-[0.15em] border-t border-white mt-1 pt-1">
            EXPLICIT CONTENT
          </div>
        </motion.div>

        <Reveal delay={600}>
          <div className="bg-[rgba(15,10,10,0.8)] border border-white/10 p-5 font-mono text-xs">
            <div className="text-accent text-[11px] tracking-[0.3em] mb-2 pb-2 border-b border-accent/30">
              FILTHY 15 · EXTRACTO
            </div>
            <ol className="list-decimal list-inside text-ink leading-[1.9]">
              {FILTHY.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.8 + i * 0.08 }}
                  viewport={{ once: true }}
                >
                  {item}
                </motion.li>
              ))}
              <li className="list-none italic text-ink-dim mt-2">…y 8 más</li>
            </ol>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
