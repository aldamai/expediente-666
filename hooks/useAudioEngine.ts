"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { placeholderBuffer, reverseBuffer } from "@/lib/audioUtils";

export type Direction = "fwd" | "rev";

interface PlayArgs {
  url: string;
  direction: Direction;
  /** Optional starting offset in seconds (used by resume). */
  offset?: number;
}

/**
 * Web Audio engine with URL caching + reverse caching.
 * Supports play / pause / resume / stop. Web Audio sources can't be paused
 * natively, so pause() records the offset and stop()s the source; resume()
 * starts a new source at that offset.
 */
export default function useAudioEngine() {
  const ctxRef = useRef<AudioContext | null>(null);
  const bufferCache = useRef(new Map<string, AudioBuffer>());
  const reverseCache = useRef(new Map<string, AudioBuffer>());
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  // Playback bookkeeping for pause/resume
  const startedAtRef = useRef(0);     // ctx.currentTime when current source started
  const startedFromRef = useRef(0);   // the offset we passed to src.start()
  const pausedRef = useRef<{
    url: string;
    direction: Direction;
    offset: number;
  } | null>(null);

  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [pausedKey, setPausedKey] = useState<string | null>(null);

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      try {
        const AC =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        ctxRef.current = new AC();
      } catch (err) {
        // Some browsers block AudioContext creation in restrictive contexts
        // (fullscreen quirks, autoplay policies). Re-throw a tagged error so
        // callers can decide how to recover.
        // eslint-disable-next-line no-console
        console.warn("[audio] AudioContext creation failed:", err);
        throw err;
      }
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
        // eslint-disable-next-line no-console
        console.warn(`[audio] "${url}" no disponible — usando placeholder.`);
        const buf = placeholderBuffer(ctx, 4);
        bufferCache.current.set(url, buf);
        return buf;
      }
    },
    [getCtx]
  );

  /** Tear down the current source without touching paused-state. */
  const teardownSource = useCallback(() => {
    if (sourceRef.current) {
      try {
        sourceRef.current.onended = null;
        sourceRef.current.stop();
      } catch {
        /* already stopped */
      }
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    teardownSource();
    pausedRef.current = null;
    setPlayingKey(null);
    setPausedKey(null);
  }, [teardownSource]);

  const play = useCallback(
    async ({ url, direction, offset = 0 }: PlayArgs) => {
      let ctx: AudioContext;
      try {
        ctx = getCtx();
        if (ctx.state === "suspended") await ctx.resume();
      } catch (err) {
        // eslint-disable-next-line no-console
        console.warn("[audio] play() ctx unavailable:", err);
        return;
      }
      teardownSource();
      pausedRef.current = null;
      setPausedKey(null);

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

      const key = `${url}::${direction}`;
      src.onended = () => {
        // Only auto-clear if we're still the active source AND not paused.
        if (sourceRef.current === src && !pausedRef.current) {
          stop();
        }
      };

      sourceRef.current = src;
      analyserRef.current = analyser;
      startedAtRef.current = ctx.currentTime;
      startedFromRef.current = offset;
      setPlayingKey(key);
      // start(when, offset)
      src.start(0, Math.max(0, Math.min(offset, buf.duration - 0.05)));
    },
    [getCtx, loadBuffer, stop, teardownSource]
  );

  const pause = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx || !sourceRef.current || !playingKey) return;
    const elapsed = ctx.currentTime - startedAtRef.current;
    const offset = Math.max(0, startedFromRef.current + elapsed);
    const [url, direction] = playingKey.split("::") as [string, Direction];
    pausedRef.current = { url, direction, offset };
    teardownSource();
    setPlayingKey(null);
    setPausedKey(playingKey);
  }, [playingKey, teardownSource]);

  const resume = useCallback(async () => {
    const p = pausedRef.current;
    if (!p) return;
    await play({ url: p.url, direction: p.direction, offset: p.offset });
  }, [play]);

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  /**
   * Resume the AudioContext within a user gesture so subsequent play() calls
   * (triggered programmatically) won't be blocked by the browser.
   */
  const unlock = useCallback(async () => {
    const ctx = getCtx();
    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        /* gesture too stale — best-effort */
      }
    }
  }, [getCtx]);

  return {
    play,
    pause,
    resume,
    stop,
    unlock,
    playingKey,
    pausedKey,
    getAnalyser: () => analyserRef.current,
  };
}
