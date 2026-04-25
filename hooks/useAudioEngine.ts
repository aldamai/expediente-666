"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { placeholderBuffer, reverseBuffer } from "@/lib/audioUtils";

export type Direction = "fwd" | "rev";

interface PlayArgs {
  url: string;
  direction: Direction;
}

/**
 * Web Audio engine with URL caching + reverse caching.
 * Returns play/stop + an AnalyserNode for visualization.
 */
export default function useAudioEngine() {
  const ctxRef = useRef<AudioContext | null>(null);
  const bufferCache = useRef(new Map<string, AudioBuffer>());
  const reverseCache = useRef(new Map<string, AudioBuffer>());
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  const [playingKey, setPlayingKey] = useState<string | null>(null);

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      const AC =
        (window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext);
      ctxRef.current = new AC();
    }
    return ctxRef.current;
  }, []);

  const loadBuffer = useCallback(
    async (url: string): Promise<AudioBuffer> => {
      const ctx = getCtx();
      if (bufferCache.current.has(url)) return bufferCache.current.get(url)!;
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const arr = await res.arrayBuffer();
        const buf = await ctx.decodeAudioData(arr);
        bufferCache.current.set(url, buf);
        return buf;
      } catch {
        console.warn(`[audio] "${url}" no disponible — usando placeholder.`);
        const buf = placeholderBuffer(ctx, 4);
        bufferCache.current.set(url, buf);
        return buf;
      }
    },
    [getCtx]
  );

  const stop = useCallback(() => {
    if (sourceRef.current) {
      try {
        sourceRef.current.stop();
      } catch {}
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    setPlayingKey(null);
  }, []);

  const play = useCallback(
    async ({ url, direction }: PlayArgs) => {
      const ctx = getCtx();
      if (ctx.state === "suspended") await ctx.resume();
      stop();

      const baseBuf = await loadBuffer(url);
      let buf = baseBuf;
      if (direction === "rev") {
        if (!reverseCache.current.has(url)) {
          reverseCache.current.set(url, reverseBuffer(ctx, baseBuf));
        }
        buf = reverseCache.current.get(url)!;
      }

      const src = ctx.createBufferSource();
      src.buffer = buf;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      const gain = ctx.createGain();
      gain.gain.value = 0.9;

      src.connect(analyser);
      analyser.connect(gain);
      gain.connect(ctx.destination);

      src.onended = () => {
        if (sourceRef.current === src) stop();
      };

      sourceRef.current = src;
      analyserRef.current = analyser;
      setPlayingKey(`${url}::${direction}`);
      src.start();
    },
    [getCtx, loadBuffer, stop]
  );

  useEffect(() => {
    return () => stop();
  }, [stop]);

  return {
    play,
    stop,
    playingKey,
    getAnalyser: () => analyserRef.current,
  };
}
