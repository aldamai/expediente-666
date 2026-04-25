"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import Typewriter from "../Typewriter";

export default function HeroSection() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      {/* Radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(100,0,0,0.22),transparent_60%)] pointer-events-none" />

      {/* Static noise pulsing */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(140,0,0,0.25),transparent_70%)] pointer-events-none"
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Scanning red line */}
      <motion.div
        className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent pointer-events-none"
        initial={{ top: "-5%", opacity: 0 }}
        animate={{ top: "105%", opacity: [0, 1, 1, 0] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "linear",
          delay: 1,
        }}
      />

      {/* Classified stamp */}
      <motion.div
        initial={{ opacity: 0, rotate: 0, scale: 0.6 }}
        animate={{ opacity: 0.85, rotate: -8, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="absolute top-24 left-8 md:left-16 font-mono text-[11px] tracking-[0.35em] text-accent border-2 border-accent px-4 py-2 animate-stamp-pulse z-10"
      >
        CLASIFICADO · NO DIVULGAR
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-4xl px-4">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-mono text-[11px] tracking-[0.35em] text-accent uppercase mb-6"
        >
          Archivos independientes · Investigación de campo
        </motion.p>

        <h1 className="font-serif font-bold leading-[1.05] text-balance text-[clamp(2.4rem,5.5vw,5.5rem)]">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="block"
          >
            Están grabando mensajes
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="block"
          >
            en tu música.
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="block text-accent italic"
          >
            Y solo los oyes{" "}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="block text-accent italic"
          >
            al reproducirla <em className="not-italic underline">al revés</em>.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.2 }}
          className="mt-8 text-xl text-ink-dim max-w-2xl mx-auto"
        >
          Una técnica centenaria. Un juicio federal. Un programa de la CIA.
          <br />
          <Typewriter
            text="Lo que sigue no es teoría — es documentación pública."
            delay={2800}
            speed={40}
            className="text-ink"
          />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 0.6, y: 0 }}
          transition={{ duration: 0.8, delay: 3.5 }}
          className="mt-16 font-mono text-[11px] tracking-[0.25em] text-ink-dim"
        >
          <div>PRESIONA → PARA CONTINUAR</div>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="arrow-down mx-auto mt-3 text-ink-dim"
          />
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-16 font-mono text-[10px] text-ink-dim opacity-60 hidden md:block">
        ▶ señal de fondo: ruido blanco invertido
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 3.5 }}
        className="absolute bottom-10 right-16 z-20 flex items-center gap-3"
      >
        <button
          onClick={toggle}
          aria-label={playing ? "Pausar narración" : "Reproducir narración"}
          className={`group flex items-center gap-3 border border-accent/60 px-4 py-2 font-mono text-[11px] tracking-[0.25em] uppercase transition-colors ${
            playing
              ? "bg-accent text-bg animate-pulse-red"
              : "bg-black/60 text-accent hover:bg-accent hover:text-bg"
          }`}
        >
          <span aria-hidden>{playing ? "❚❚" : "▶"}</span>
          <span>Narración · 00</span>
        </button>
        <audio
          ref={audioRef}
          src="/audio/00.mp3"
          preload="auto"
          onEnded={() => setPlaying(false)}
        />
      </motion.div>
    </div>
  );
}
