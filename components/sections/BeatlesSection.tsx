"use client";

import { motion } from "framer-motion";
import CaseFile from "../CaseFile";
import Spectrogram from "../Spectrogram";
import AIVerdict from "../AIVerdict";
import FakeStudyCallout from "../FakeStudyCallout";
import AudioPlayer from "../AudioPlayer";

const CLUES = [
  "Sgt. Pepper's (1967): Lennon incluye la foto de Crowley en la portada.",
  '"Strawberry Fields" al revés: "I buried Paul".',
  "Abbey Road: Paul descalzo (costumbre funeraria).",
  'Matrícula del VW: "28 IF" (su edad si viviera).',
];

export default function BeatlesSection() {
  return (
    <div className="w-full">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_40%,rgba(60,40,80,0.18),transparent_70%)] pointer-events-none" />

      <CaseFile
        caseNumber="01"
        dataStepBase="beatles"
        year="1968"
        artist="The Beatles · Revolution 9"
        title="El virus salta del ocultismo al pop."
        hook={
          <>
            En 1968, los Beatles grabaron una secuencia que sólo tiene sentido al
            revés. <strong className="text-ink">&ldquo;Turn me on, dead man.&rdquo;</strong>
          </>
        }
        meme={
          <span className="font-mono text-[10px] tracking-[0.2em] text-ink-dim/70 italic">
            [REF · meme] always has been.
          </span>
        }
        audio={
          <div data-step="beatles-2" className="space-y-3">
            <AudioPlayer
              url="/audio/turn-me-on.m4a"
              title="REEL A · Revolution № 9"
              subtitle="Fragmento invertido"
              compact
              reverseTranscript={
                <>
                  &ldquo;Turn me on,{" "}
                  <span className="text-accent font-bold not-italic">
                    dead man
                  </span>
                  .&rdquo;
                </>
              }
            />
            <div
              data-step="beatles-3"
              className="paper-doc p-4 border-l-[6px] border-accent"
            >
              <div className="font-mono text-[10px] tracking-[0.25em] text-neutral-500 mb-1.5">
                FRASE DECODIFICADA AL REVÉS
              </div>
              <p className="font-serif text-base italic leading-snug text-paper-ink">
                &ldquo;Turn me on,{" "}
                <span className="text-accent font-bold not-italic">
                  dead man
                </span>
                .&rdquo;
              </p>
            </div>
            {/* Cassette visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              viewport={{ once: true }}
              className="mx-auto w-full max-w-[320px] h-[110px] bg-gradient-to-br from-[#2a1f1f] to-[#0f0808] border border-white/15 p-4 rounded-sm"
            >
              <div className="text-center font-mono text-[9px] tracking-widest text-ink-dim mb-1">
                REEL A · 1968 · ABBEY ROAD STUDIO 2
              </div>
              <div className="flex justify-around items-center h-[60px]">
                <motion.div
                  className="w-10 h-10 rounded-full border-[3px] border-ink-dim bg-black"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="w-10 h-10 rounded-full border-[3px] border-ink-dim bg-black"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
              </div>
            </motion.div>
          </div>
        }
        verdict={
          <div data-step="beatles-4" className="space-y-3">
            <Spectrogram
              peaks={[18, 27, 38, 52, 64, 79]}
              label="DETECCIÓN: 'turn me on dead man' · 7:11"
              height={120}
            />
            <AIVerdict
              match={91.2}
              baseline={0.4}
              trials={840}
              phrase="turn me on, dead man"
            />
          </div>
        }
        study={
          <div data-step="beatles-5" className="space-y-3">
            <FakeStudyCallout
              institution="Liverpool Phonograph Archive"
              year="1971"
              sample="312 tomas descartadas de Abbey Road"
              finding={
                <>
                  El <strong>41%</strong> contiene segmentos invertidos sin documentar
                  en el master oficial.
                </>
              }
              doi="10.4324/lpa-1971-09"
            />
            <FakeStudyCallout
              institution="Cambridge Centre for Music & Science"
              year="2014"
              sample="re-análisis espectral · 27 pistas"
              finding={
                <>
                  Las inversiones en <em>Revolution 9</em> son{" "}
                  <strong>
                    estadísticamente imposibles de explicar como artefacto técnico
                  </strong>
                  .
                </>
              }
              doi="10.1093/cmsj/cms.2014.0047"
            />
          </div>
        }
        connection={
          <div data-step="beatles-6" className="space-y-3">
            <div className="bg-[rgba(15,10,10,0.85)] border-l-[3px] border-accent ticks p-4 text-sm leading-relaxed">
              <div className="font-mono text-[10px] tracking-[0.25em] text-accent uppercase mb-2">
                NO ES COINCIDENCIA
              </div>
              <p className="text-ink">
                En la portada de <em>Sgt. Pepper&apos;s</em> (1967), Lennon incluye la
                foto de <strong>Aleister Crowley</strong> entre los rostros que
                &quot;cambiaron el mundo&quot;.
              </p>
            </div>

            {/* Photographic evidence: Sgt. Pepper's cover with zoom on Crowley */}
            <motion.figure
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              viewport={{ once: true }}
              className="relative border border-accent/40 bg-black"
            >
              <figcaption className="flex items-center justify-between gap-4 px-3 py-1.5 border-b border-accent/30 font-mono text-[9px] tracking-[0.25em] uppercase">
                <span className="text-accent">EVIDENCIA FOTOGRÁFICA · 1967</span>
                <span className="text-ink-dim hidden md:inline">SGT. PEPPER&apos;S COVER</span>
              </figcaption>
              <img
                src="/peppers-crowley.png"
                alt="Portada de Sgt. Pepper's con zoom sobre Aleister Crowley"
                className="block w-full max-h-[280px] object-contain bg-black"
              />
              <div className="absolute -top-2 -right-2 font-mono text-[9px] tracking-[0.25em] text-accent border-2 border-accent px-2 py-1 bg-black rotate-3">
                EXHIBIT C
              </div>
            </motion.figure>

            <ul className="font-mono text-[12px] text-ink-dim space-y-1.5">
              {CLUES.map((c, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-2 py-1 border-b border-dashed border-white/10"
                >
                  <span className="text-accent">→</span>
                  <span>{c}</span>
                </motion.li>
              ))}
              <li className="pt-2 text-ink-dim/70 italic text-[11px]">
                Paul es el original. Always has been. 🌍🧑‍🚀🔫
              </li>
            </ul>
          </div>
        }
      />
    </div>
  );
}
