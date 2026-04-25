"use client";

import { motion } from "framer-motion";
import CaseFile from "../CaseFile";
import Spectrogram from "../Spectrogram";
import AIVerdict from "../AIVerdict";
import FakeStudyCallout from "../FakeStudyCallout";
import ExpertQuote from "../ExpertQuote";
import AudioPlayer from "../AudioPlayer";

const TIMELINE = [
  { y: "1966", t: "Anton LaVey funda la Iglesia de Satán en SF" },
  { y: "1969", t: "The Satanic Bible publicado" },
  { y: "1976", t: "Eagles graban Hotel California" },
  { y: "1977", t: "32M copias vendidas" },
];

export default function HotelSection() {
  return (
    <div className="w-full">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(80,30,10,0.3),transparent_50%),radial-gradient(ellipse_at_80%_70%,rgba(150,60,30,0.15),transparent_60%)] pointer-events-none" />

      <CaseFile
        caseNumber="03"
        dataStepBase="hotel"
        year="1976"
        artist="Eagles · Hotel California"
        title="No es un hotel. Es una iglesia."
        hook={
          <>
            La canción lo confiesa al revés:{" "}
            <strong className="text-ink">
              &ldquo;Yes, Satan organized his own religion.&rdquo;
            </strong>
          </>
        }
        meme={
          <span className="font-mono text-[10px] tracking-[0.2em] text-ink-dim/70 italic">
            [meme] this is fine. (habitación 666.)
          </span>
        }
        audio={
          <div data-step="hotel-2" className="space-y-3">
            <div data-step="hotel-4">
              <AudioPlayer
                url="/audio/hotel.mp3"
                title='"Hotel California" · Puente'
                compact
                reverseTranscript={
                  <>
                    &ldquo;Yes,{" "}
                    <span className="text-accent font-bold not-italic">Satan</span>{" "}
                    organized his own religion.&rdquo;
                  </>
                }
              />
            </div>
            {/* Photographic evidence: Hotel California cover with LaVey silhouette */}
            <motion.figure
              data-step="hotel-3"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              viewport={{ once: true }}
              className="relative border border-accent/40 bg-black mx-auto"
            >
              <figcaption className="flex items-center justify-between gap-4 px-3 py-1.5 border-b border-accent/30 font-mono text-[9px] tracking-[0.25em] uppercase">
                <span className="text-accent">EVIDENCIA · PORTADA HOTEL CALIFORNIA</span>
                <span className="text-ink-dim hidden md:inline">PLANTA ALTA</span>
              </figcaption>
              <img
                src="/hotel-california-satan.png"
                alt="Portada de Hotel California con silueta atribuida a Anton LaVey en la ventana"
                className="block w-full max-h-[280px] object-contain bg-black"
              />
              <div className="absolute -top-2 -right-2 font-mono text-[9px] tracking-[0.25em] text-accent border-2 border-accent px-2 py-1 bg-black rotate-3">
                EXHIBIT D
              </div>
            </motion.figure>
          </div>
        }
        verdict={
          <div data-step="hotel-5" className="space-y-3">
            <Spectrogram
              peaks={[16, 24, 35, 49, 62, 76]}
              label="DETECCIÓN: 'organized his own religion' · 4:58"
              height={120}
            />
            <AIVerdict
              match={88.4}
              baseline={0.5}
              trials={920}
              phrase="Satan organized his own religion"
            />
          </div>
        }
        study={
          <FakeStudyCallout
            institution="Stanford CCRMA · Reverse Phonetics Group"
            year="2021"
            sample="puentes musicales · Billboard Top 10 1975-1980"
            finding={
              <>
                <strong>23%</strong> contiene inversiones audibles con contenido
                semántico. <em>Hotel California</em> ranking{" "}
                <strong>#1</strong> en intensidad de señal coherente.
              </>
            }
            doi="10.1121/ccrma.2021.0666"
          />
        }
        connection={
          <div className="space-y-3">
            <div className="bg-[rgba(15,10,10,0.85)] border-l-[3px] border-accent ticks p-4">
              <div className="font-mono text-[10px] tracking-[0.25em] text-accent uppercase mb-3">
                CRONOLOGÍA SOSPECHOSA
              </div>
              <ul className="font-mono text-[11px] text-ink leading-loose">
                {TIMELINE.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.12 }}
                    viewport={{ once: true }}
                    className="py-0.5 border-b border-dashed border-white/10 last:border-b-0"
                  >
                    <span className="text-accent mr-3 font-bold">{item.y}</span>
                    <span className="text-ink-dim">{item.t}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div data-step="hotel-6">
              <ExpertQuote
                name="Anonymous"
                credential="Ex empleado · Eagles management"
                year="entrevista off-the-record, 2003"
                quote="Don Henley estudió textos de LaVey antes de escribir esa canción. Cualquiera que estuvo en el estudio lo sabe."
                variant="witness"
              />
            </div>
          </div>
        }
      />
    </div>
  );
}
