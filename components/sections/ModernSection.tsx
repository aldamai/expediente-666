"use client";

import { motion } from "framer-motion";
import Reveal from "../Reveal";

const CASES = [
  {
    year: "1998",
    title: "Britney Spears",
    subtitle: '"…Baby One More Time"',
    text: (
      <>
        Al invertir el verso &quot;with you I lose my mind, give me a sign&quot; —{" "}
        <mark className="bg-accent/25 text-[#ffd7d7] px-1 border-b border-accent">
          &quot;Sleep with me, I&apos;m not too young.&quot;
        </mark>{" "}
        Britney tenía 16 años.
      </>
    ),
  },
  {
    year: "1953",
    title: "El cambio del",
    subtitle: "440 Hz",
    text: (
      <>
        Antes de 1953, afinaciones globales variaban entre 409–457 Hz. Un tratado
        internacional impuso <b>A=440 Hz</b>. Investigadores alegan vínculos con
        la Fundación <span className="redact">████████████</span> y efectos de
        agitación psicológica.
      </>
    ),
  },
  {
    year: "HOY",
    title: "Monarch Programming",
    subtitle: "y Pop",
    text: (
      <>
        Rupturas públicas de artistas jóvenes (Britney 2007, Amanda Bynes,
        Kanye). Gestos rituales repetidos en performances. La teoría del{" "}
        <em>Monarch Programming</em> conecta MKUltra con la industria del
        entretenimiento moderno.
      </>
    ),
  },
];

const DEATHS = [
  "Kurt Cobain ✝ 1994",
  "Chris Cornell ✝ 2017",
  "Chester Bennington ✝ 2017",
  "Avicii ✝ 2018",
];

export default function ModernSection() {
  return (
    <div className="w-full max-w-6xl">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_30%,rgba(180,30,90,0.12),transparent_70%)] pointer-events-none" />

      <Reveal>
        <div className="inline-block font-mono text-[11px] tracking-[0.3em] text-accent uppercase pb-3 mb-4 border-b border-accent/30">
          08 · LA TÉCNICA NO SE EXTINGUIÓ — EVOLUCIONÓ
        </div>
      </Reveal>
      <Reveal delay={200}>
        <h2 className="font-serif text-[clamp(2rem,4vw,3.8rem)] leading-[1.05] mb-8 max-w-[24ch]">
          Pop adolescente. Frecuencias alteradas.
          <br />
          <span className="text-accent italic">Mismo patrón.</span>
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-6">
        {CASES.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6, borderTopColor: "#ffffff" }}
            transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
            viewport={{ once: true }}
            className="bg-[rgba(15,10,10,0.85)] border border-white/8 border-t-2 border-t-accent p-6 text-sm leading-relaxed cursor-default"
          >
            <div className="font-mono text-[11px] text-accent tracking-[0.3em] mb-3">
              {c.year}
            </div>
            <div className="font-serif text-xl leading-tight mb-3.5 text-ink">
              {c.title}
              <br />
              <em>{c.subtitle}</em>
            </div>
            <p className="text-ink-dim text-[0.9rem]">{c.text}</p>
          </motion.div>
        ))}
      </div>

      <Reveal delay={1000}>
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-10 font-mono text-[13px] text-ink-dim tracking-wider">
          {DEATHS.map((d, i) => (
            <span key={i} className="flex items-center gap-3">
              {i > 0 && <span className="text-accent">·</span>}
              <span>{d}</span>
            </span>
          ))}
        </div>
      </Reveal>
      <Reveal delay={1300}>
        <p className="text-center italic mt-4 text-ink-dim text-[0.95rem] max-w-[70ch] mx-auto">
          Todos artistas que — según quienes los conocían —{" "}
          <u className="decoration-accent">planeaban hablar públicamente</u> sobre
          la industria antes de morir.
        </p>
      </Reveal>
    </div>
  );
}
