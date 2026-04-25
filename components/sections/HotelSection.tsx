"use client";

import { motion } from "framer-motion";
import Reveal from "../Reveal";
import AudioPlayer from "../AudioPlayer";

const TIMELINE = [
  { y: "1966", t: "Anton LaVey funda la Iglesia de Satán en SF" },
  { y: "1969", t: "Aparece The Satanic Bible" },
  { y: "1976", t: "Eagles graban Hotel California" },
  { y: "1977", t: "Lanzamiento. Vende 32M copias." },
];

export default function HotelSection() {
  return (
    <div className="w-full max-w-6xl grid md:grid-cols-[1.2fr_1fr] gap-10 items-center">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(80,30,10,0.3),transparent_50%),radial-gradient(ellipse_at_80%_70%,rgba(150,60,30,0.15),transparent_60%)] pointer-events-none" />

      <div>
        <Reveal>
          <div className="inline-block font-mono text-[11px] tracking-[0.3em] text-accent uppercase pb-3 mb-4 border-b border-accent/30">
            04 · &quot;HOTEL CALIFORNIA&quot; — 1976
          </div>
        </Reveal>
        <Reveal delay={200}>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.8rem)] leading-[1.05] mb-6">
            La canción no es sobre un hotel.
            <br />
            <span className="text-accent italic">Es sobre una iglesia.</span>
          </h2>
        </Reveal>
        <Reveal delay={400}>
          <p className="text-base leading-relaxed mb-6 max-w-[55ch]">
            El reverendo <strong>Paul Risley</strong> (Cornerstone Church, Wisconsin)
            denuncia en los 80s que el &quot;hotel&quot; del título es en realidad
            la casa de San Francisco donde{" "}
            <strong>Anton LaVey fundó la Iglesia de Satán en 1966</strong> — el mismo
            año en que, según la letra, el narrador &quot;llega a Hotel California&quot;.
          </p>
        </Reveal>

        {/* Interactive hotel window — hover reveals silhouette */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="relative mx-auto my-6 w-[260px] h-[200px] bg-[#0a0606] border border-[#333] shadow-2xl group cursor-pointer"
        >
          <div className="absolute top-2 left-2 right-2 text-center font-mono text-[9px] tracking-widest text-ink-dim">
            HOTEL · PORTADA · PLANTA ALTA
          </div>
          <div className="absolute inset-6 grid grid-cols-3 gap-1">
            {Array.from({ length: 9 }).map((_, i) => (
              <motion.div
                key={i}
                className="bg-[#1a0505] border border-[#222] relative overflow-hidden"
                whileHover={{ backgroundColor: "#dc2626" }}
                transition={{ duration: 0.15 }}
              >
                {i === 4 && (
                  <motion.div
                    className="absolute inset-0 bg-[#dc2626] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  >
                    {/* Silhouette */}
                    <svg viewBox="0 0 40 50" className="w-4/5 h-4/5">
                      <ellipse cx="20" cy="14" rx="8" ry="9" fill="#000" />
                      <path d="M8 50 Q20 28 32 50 Z" fill="#000" />
                      <path
                        d="M14 22 L26 22 L30 28 L10 28 Z"
                        fill="#000"
                      />
                    </svg>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
          <div className="absolute bottom-2 left-0 right-0 text-center font-mono text-[9px] text-ink-dim opacity-0 group-hover:opacity-80 transition-opacity duration-500">
            ← PASA EL CURSOR SOBRE LA VENTANA CENTRAL ↑
          </div>
        </motion.div>

        <Reveal delay={900}>
          <p className="text-base leading-relaxed text-ink-dim max-w-[55ch]">
            Al reproducirse al revés el puente de la canción, según los investigadores,
            se escucha: <em className="text-ink">&quot;Yes, Satan organized his own religion&quot;</em>.
          </p>
        </Reveal>
      </div>

      <div>
        <Reveal delay={600}>
          <AudioPlayer
            url="/audio/hotel.mp3"
            title='"Hotel California" · Puente'
            compact
            reverseTranscript={
              <>
                &quot;Yes,{" "}
                <span className="text-accent font-bold not-italic">Satan</span>{" "}
                organized his own religion.&quot;
              </>
            }
          />
        </Reveal>

        <Reveal delay={900}>
          <div className="relative ticks bg-[rgba(15,10,10,0.8)] border-l-[3px] border-accent p-5 mt-6">
            <div className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase mb-3">
              CRONOLOGÍA SOSPECHOSA
            </div>
            <ul className="font-mono text-xs text-ink leading-loose">
              {TIMELINE.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 1 + i * 0.15 }}
                  viewport={{ once: true }}
                  className="py-1 border-b border-dashed border-white/10 last:border-b-0"
                >
                  <span className="text-accent mr-3 font-bold">{item.y}</span>
                  {item.t}
                </motion.li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
