"use client";

import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  className?: string;
  as?: "div" | "span" | "p" | "h1" | "h2" | "h3" | "li" | "section";
  once?: boolean;
}

const variants: Variants = {
  hidden: (custom: { x: number; y: number }) => ({
    opacity: 0,
    y: custom.y,
    x: custom.x,
    filter: "blur(4px)",
  }),
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    filter: "blur(0px)",
  },
};

export default function Reveal({
  children,
  delay = 0,
  duration = 0.9,
  y = 18,
  x = 0,
  className,
  as = "div",
  once = true,
}: RevealProps) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      custom={{ x, y }}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.3 }}
      transition={{
        duration,
        delay: delay / 1000,
        ease: [0.22, 0.61, 0.36, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}
