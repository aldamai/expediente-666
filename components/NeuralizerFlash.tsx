"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface NeuralizerFlashProps {
  trigger: boolean;
  onComplete?: () => void;
  reducedMotion?: boolean;
}

/** Full-screen white flash overlay (Men in Black neuralyzer). */
export default function NeuralizerFlash({
  trigger,
  onComplete,
  reducedMotion = false,
}: NeuralizerFlashProps) {
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(reducedMotion);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const m = window.matchMedia("(prefers-reduced-motion: reduce)");
      setReduced(reducedMotion || m.matches);
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (!trigger) return;
    setVisible(true);
    const total = reduced ? 1500 : 1000; // 80ms ramp + 120ms hold + 800ms fade
    const t = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, total);
    return () => clearTimeout(t);
  }, [trigger, reduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="flash"
          className="fixed inset-0 bg-white pointer-events-none"
          style={{ zIndex: 9999, willChange: "opacity" }}
          initial={{ opacity: 0 }}
          animate={
            reduced
              ? { opacity: [0, 0.95, 0.95, 0] }
              : { opacity: [0, 1, 1, 0] }
          }
          transition={
            reduced
              ? { duration: 1.5, times: [0, 0.4, 0.6, 1], ease: "easeInOut" }
              : { duration: 1, times: [0, 0.08, 0.2, 1], ease: "easeOut" }
          }
        />
      )}
    </AnimatePresence>
  );
}
