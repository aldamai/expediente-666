"use client";

import { useEffect, useRef, useState } from "react";

interface AmbientVideoLayerProps {
  src: string;
  active: boolean;
  opacity?: number;
  blendMode?: "screen" | "overlay" | "lighten";
}

export default function AmbientVideoLayer({
  src,
  active,
  opacity = 0.18,
  blendMode = "screen",
}: AmbientVideoLayerProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(m.matches);
    const onChange = () => setReduced(m.matches);
    m.addEventListener("change", onChange);
    return () => m.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (active && !reduced) v.play().catch(() => {});
    // Don't pause when inactive — easier to just hide via opacity transition.
  }, [active, reduced]);

  if (reduced) return null;

  return (
    <div
      aria-hidden
      className="fixed inset-0 pointer-events-none transition-opacity duration-700"
      style={{
        zIndex: 1,
        opacity: active ? opacity : 0,
        mixBlendMode: blendMode,
      }}
    >
      <video
        ref={ref}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      />
    </div>
  );
}
