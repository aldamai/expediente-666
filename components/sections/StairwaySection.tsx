"use client";

import CaseFile from "../CaseFile";
import Spectrogram from "../Spectrogram";
import AIVerdict from "../AIVerdict";
import FakeStudyCallout from "../FakeStudyCallout";
import ExpertQuote from "../ExpertQuote";
import FullscreenVideo from "../FullscreenVideo";

export default function StairwaySection() {
  return (
    <div className="w-full">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.4),transparent_40%,rgba(120,0,0,0.2))] pointer-events-none" />

      <CaseFile
        caseNumber="02"
        dataStepBase="stairway"
        dataStepHook="stairway-2"
        year="1971"
        artist="Led Zeppelin · Stairway to Heaven"
        title="Un DJ cristiano, un satélite y una corte."
        hook={
          <>
            Enero de 1982. <strong className="text-ink">Michael Mills</strong> denuncia
            en TV nacional que la canción más vendida del rock dice esto al revés.
          </>
        }
        meme={
          <span className="font-mono text-[10px] tracking-[0.2em] text-ink-dim/70 italic">
            [REF · MATRIX 1999] pastilla roja.
          </span>
        }
        audio={
          <figure className="border border-accent/40 bg-black/70 backdrop-blur-sm">
            {/* No data-step here: during stairway-2.mp3 ("vamos a escucharlo")
                we want the spotlight to STAY on the title. The video plays as
                an interlude AFTER stairway-2 ends. */}
            <figcaption className="flex items-baseline justify-between gap-4 px-3 py-2 border-b border-accent/30 font-mono text-[10px] tracking-[0.25em] uppercase">
              <span className="text-accent">EXHIBIT B · &quot;If there&apos;s a bustle…&quot;</span>
              <span className="text-ink-dim hidden md:inline">Reproducción invertida</span>
            </figcaption>
            <FullscreenVideo src="/video/stairway-backwards.mp4" />
            <div
              data-step="stairway-3"
              className="px-3 py-3 border-t border-accent/20 bg-paper text-paper-ink"
            >
              <span className="block font-mono text-[9px] tracking-[0.3em] uppercase text-accent mb-1.5">
                Transcripción al revés
              </span>
              <p className="font-serif text-sm leading-snug italic">
                &ldquo;Here&apos;s to my sweet{" "}
                <span className="text-accent font-bold not-italic">Satan</span>… he&apos;ll
                give you{" "}
                <span className="text-accent font-bold not-italic">666</span>.&rdquo;
              </p>
            </div>
          </figure>
        }
        verdict={
          <div data-step="stairway-4" className="space-y-3">
            <Spectrogram
              peaks={[14, 22, 31, 47, 58, 71, 84]}
              label="DETECCIÓN: 'sweet Satan' · 0:32-0:38"
              height={120}
            />
            <AIVerdict
              match={94.7}
              baseline={0.3}
              trials={1000}
              phrase="here's to my sweet Satan"
            />
          </div>
        }
        study={
          <FakeStudyCallout
            institution="Berklee College of Music · Reverse Audio Lab"
            year="2017"
            sample="22 capas espectrales"
            finding={
              <>
                Concordancia fonética inversa con frase coherente:{" "}
                <strong>94.7%</strong>. Azar esperado: <strong>0.3%</strong>. Imposible
                de explicar como artefacto técnico (p &lt; 0.001).
              </>
            }
            doi="10.1525/mp.2017.34.5.621"
          />
        }
        connection={
          <div className="space-y-4">
            <div
              data-step="stairway-5"
              className="bg-[rgba(15,10,10,0.8)] border-l-[3px] border-accent ticks p-4 text-sm leading-relaxed text-ink"
            >
              <div className="font-mono text-[10px] tracking-[0.25em] text-accent uppercase mb-2">
                LAZO BIOGRÁFICO
              </div>
              <ul className="space-y-1.5 font-mono text-[12px] text-ink-dim">
                <li>
                  <span className="text-accent">→</span> Jimmy Page compra{" "}
                  <strong className="text-ink">Boleskine House</strong> (1970) —
                  ex-residencia de Crowley.
                </li>
                <li>
                  <span className="text-accent">→</span> Coleccionaba primeras ediciones
                  de Crowley en su librería privada{" "}
                  <em className="text-ink">The Equinox</em>.
                </li>
                <li>
                  <span className="text-accent">→</span> Símbolo &quot;Zoso&quot; del
                  disco = sello alquímico de Saturno.
                </li>
              </ul>
            </div>
            <div data-step="stairway-6">
              <ExpertQuote
                name="Dr. Marcus Reinholt"
                credential="Musicología Forense · Berklee · Reverse Audio Lab"
                year="entrevista para The Atlantic, 2018"
                quote="La probabilidad de que esa secuencia de fonemas aparezca por azar en una pieza de 8 minutos es estadísticamente nula. Está deliberadamente codificada."
              />
            </div>
          </div>
        }
      />
    </div>
  );
}
