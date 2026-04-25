"use client";

import { motion } from "framer-motion";

export default function ClosingSection() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-[radial-gradient(ellipse_at_center,#1a0808_0%,#000_70%)]">
      {/* Pulsing center glow */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-accent/10 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-4xl px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="font-serif font-bold text-[clamp(3rem,7vw,7rem)] leading-[1.05] mb-6"
        >
          Ahora que <span className="text-accent italic">lo sabes</span>…
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="font-serif text-[clamp(1.5rem,3vw,2.4rem)] leading-normal my-6 max-w-[40ch] mx-auto text-[#ddd4be]"
        >
          la próxima vez que pongas tu playlist favorita en Spotify,
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
          className="font-serif text-[clamp(1.5rem,3vw,2.4rem)] leading-normal my-6 max-w-[40ch] mx-auto text-[#ddd4be]"
        >
          la próxima vez que un algoritmo te{" "}
          <em className="text-gold not-italic">recomiende</em> una canción,
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 1.5 }}
          viewport={{ once: true }}
          className="font-serif italic font-semibold text-[clamp(1.6rem,3.2vw,2.8rem)] leading-normal my-8 max-w-[40ch] mx-auto text-accent"
        >
          ¿realmente sabes qué estás escuchando?
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
          viewport={{ once: true }}
          className="mt-20 font-mono text-xs tracking-[0.35em] text-ink-dim"
        >
          <div>— FIN DE LA TRANSMISIÓN —</div>
          <div className="mt-2 text-[10px] opacity-60">
            EXPEDIENTE 666 · ARCHIVOS INDEPENDIENTES
          </div>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60%" }}
            transition={{ duration: 1.2, delay: 3 }}
            viewport={{ once: true }}
            className="h-[1px] bg-accent mx-auto mt-6"
          />
        </motion.div>
      </div>
    </div>
  );
}
