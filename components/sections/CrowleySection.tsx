"use client";

import { motion } from "framer-motion";
import Reveal from "../Reveal";

export default function CrowleySection() {
  return (
    <div className="w-full max-w-6xl grid md:grid-cols-[1.2fr_1fr] gap-12 items-center relative">
      {/* BG effect */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(20,0,0,0.6)_0%,transparent_50%),radial-gradient(ellipse_at_20%_30%,rgba(120,30,30,0.15),transparent_60%)] pointer-events-none" />

      <div>
        <Reveal>
          <div className="inline-block font-mono text-[11px] tracking-[0.3em] text-accent uppercase pb-3 mb-4 border-b border-accent/30">
            01 · MARZO DE 1913
          </div>
        </Reveal>
        <Reveal delay={200}>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.8rem)] leading-[1.05] mb-6">
            No empezó con el rock.
            <br />
            <span className="text-accent italic">Empezó con un mago.</span>
          </h2>
        </Reveal>
        <Reveal delay={400}>
          <p className="text-lg leading-relaxed max-w-[55ch]">
            <strong>Aleister Crowley</strong> — autoproclamado &quot;la Bestia 666&quot;,
            el ocultista más notorio del siglo XX — publicó en 1913 su tratado{" "}
            <em className="text-gold">Magick (Liber ABA, Book 4)</em>.
          </p>
        </Reveal>
        <Reveal delay={700}>
          <blockquote className="font-serif text-xl md:text-2xl italic leading-snug text-gold/90 border-l-2 border-accent pl-6 my-8 max-w-[48ch]">
            &quot;Que [el discípulo] aprenda a escribir hacia atrás… a caminar hacia
            atrás… a{" "}
            <mark className="bg-accent/25 text-[#ffd7d7] px-1.5 border-b border-accent">
              escuchar discos fonográficos reproducidos al revés
            </mark>
            . Que imagine películas corriendo en reversa, y así entrenará su mente.&quot;
            <cite className="block mt-3 text-sm not-italic text-ink-dim font-mono">
              — A. Crowley, <em>Magick in Theory and Practice</em>, 1913
            </cite>
          </blockquote>
        </Reveal>
        <Reveal delay={1100}>
          <p className="text-base leading-relaxed max-w-[55ch] text-ink-dim">
            El propósito declarado: <strong className="text-ink">fortalecer la voluntad para
            asistir en rituales ocultos</strong>. Medio siglo después, la técnica migra
            de los salones de magos a los estudios de grabación más influyentes del mundo.
          </p>
        </Reveal>
      </div>

      <div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateZ: -3 }}
          whileInView={{ opacity: 1, scale: 1, rotateZ: 0 }}
          whileHover={{ rotateZ: 2, scale: 1.02 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative mx-auto w-[280px] h-[370px] border border-accent-dim p-2.5 bg-black shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
        >
          <div className="absolute -top-px -left-px -right-px py-1 px-2 bg-accent text-black text-[8px] font-mono tracking-[0.25em] z-10">
            ARCHIVO CONFIDENCIAL
          </div>
          <svg
            viewBox="0 0 200 260"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="pg" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#2a1a1a" />
                <stop offset="100%" stopColor="#0a0606" />
              </linearGradient>
              <filter id="portraitNoise">
                <feTurbulence baseFrequency="0.9" numOctaves="2" />
                <feColorMatrix values="0 0 0 0 0.5 0 0 0 0 0.2 0 0 0 0 0.2 0 0 0 0.3 0" />
              </filter>
            </defs>
            <rect width="200" height="260" fill="url(#pg)" />
            <rect width="200" height="260" filter="url(#portraitNoise)" opacity="0.3" />
            <circle cx="100" cy="95" r="42" fill="#1a0f0f" stroke="#5a2020" strokeWidth="1" />
            <path
              d="M50 260 Q100 140 150 260 Z"
              fill="#1a0f0f"
              stroke="#5a2020"
              strokeWidth="1"
            />
            <motion.circle
              cx="85"
              cy="90"
              r="3"
              fill="#dc2626"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.circle
              cx="115"
              cy="90"
              r="3"
              fill="#dc2626"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
            />
            <text
              x="100"
              y="245"
              textAnchor="middle"
              fontFamily="JetBrains Mono"
              fontSize="9"
              fill="#888"
            >
              ARCHIVO · 1913
            </text>
          </svg>
        </motion.div>

        <Reveal delay={900}>
          <div className="relative ticks mt-6 bg-[rgba(15,10,10,0.8)] border-l-[3px] border-accent p-5 backdrop-blur-sm text-sm leading-relaxed">
            <div className="font-mono text-[10px] tracking-[0.3em] text-accent uppercase mb-2">
              DATO VERIFICABLE
            </div>
            <div>
              Crowley compró en 1899 la mansión de <strong>Boleskine House</strong> (Escocia)
              para realizar el ritual Abramelin.{" "}
              <u className="decoration-accent underline-offset-2">
                En 1970 la compra su admirador más famoso: Jimmy Page de Led Zeppelin.
              </u>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
