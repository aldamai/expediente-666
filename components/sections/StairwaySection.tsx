"use client";

import Reveal from "../Reveal";

const DOSSIER = [
  { k: "Guitarrista", v: "Jimmy Page" },
  { k: "Propiedad adquirida 1970", v: "Boleskine House (ex–Crowley)" },
  { k: "Librería privada", v: '"The Equinox" — esoterismo Crowleyano' },
  { k: "Símbolo grabado en disco", v: "Zoso — sello alquímico de Saturno" },
];

export default function StairwaySection() {
  return (
    <div className="w-full max-w-5xl">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.4),transparent_40%,rgba(120,0,0,0.2))] pointer-events-none" />

      <Reveal>
        <div className="inline-block font-mono text-[11px] tracking-[0.3em] text-accent uppercase pb-3 mb-4 border-b border-accent/30">
          03 · EL CASO &quot;STAIRWAY TO HEAVEN&quot;
        </div>
      </Reveal>
      <Reveal delay={200}>
        <h2 className="font-serif text-[clamp(2rem,4vw,3.8rem)] leading-[1.05] mb-6">
          1971 · Led Zeppelin IV
        </h2>
      </Reveal>
      <Reveal delay={400}>
        <p className="text-base leading-relaxed mb-6 max-w-[62ch]">
          En enero de 1982, el DJ cristiano <strong>Michael Mills</strong> denuncia
          en cadena nacional que la canción más famosa del rock contiene, al ser
          reproducida al revés, un mensaje explícito.
        </p>
      </Reveal>

      <Reveal delay={600}>
        <figure className="border border-accent/40 bg-black/60 backdrop-blur-sm">
          <figcaption className="flex items-baseline justify-between gap-4 px-4 py-3 border-b border-accent/30 font-mono text-[11px] tracking-[0.25em] uppercase">
            <span className="text-accent">
              EXHIBIT B · &quot;If there&apos;s a bustle in your hedgerow…&quot;
            </span>
            <span className="text-ink-dim hidden md:inline">
              Reproducción invertida
            </span>
          </figcaption>

          <video
            src="/video/Stairway%20to%20Heaven%20backwards.mp4"
            controls
            preload="metadata"
            playsInline
            className="block w-full max-h-[55vh] bg-black"
          />

          <div className="px-4 py-4 border-t border-accent/20 bg-paper text-paper-ink">
            <span className="block font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-2">
              Transcripción al revés
            </span>
            <p className="font-serif text-sm leading-relaxed italic">
              &quot;Oh, here&apos;s to my sweet{" "}
              <span className="text-accent font-bold not-italic">Satan</span>.
              <br />
              The one whose little path would make me sad, whose power is{" "}
              <span className="text-accent font-bold not-italic">Satan</span>.
              <br />
              He&apos;ll give you, give you{" "}
              <span className="text-accent font-bold not-italic">666</span>.&quot;
            </p>
          </div>
        </figure>
      </Reveal>

      <Reveal delay={1100}>
        <div className="grid grid-cols-2 gap-0 mt-6 border border-white/10">
          {DOSSIER.map((d, i) => (
            <div
              key={i}
              className="p-4 border-r border-b border-white/8 font-mono text-xs last:border-r-0"
            >
              <span className="block text-ink-dim text-[10px] tracking-[0.2em] uppercase mb-1">
                {d.k}
              </span>
              <span className="text-ink">{d.v}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
