"use client";

import { motion } from "framer-motion";

interface TypewriterProps {
  text: string;
  delay?: number;
  speed?: number;
  className?: string;
}

/** Character-by-character reveal driven by Framer Motion stagger. */
export default function Typewriter({
  text,
  delay = 0,
  speed = 30,
  className,
}: TypewriterProps) {
  const chars = text.split("");
  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{
        staggerChildren: speed / 1000,
        delayChildren: delay / 1000,
      }}
      aria-label={text}
    >
      {chars.map((ch, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1 },
          }}
          aria-hidden
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </motion.span>
  );
}
