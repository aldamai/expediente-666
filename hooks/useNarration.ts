"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SECTIONS, type SectionMeta } from "@/lib/sections";

interface UseNarrationArgs {
  currentIndex: number;
  started: boolean;
  onAdvance: () => void;
}

function getAudioList(section: SectionMeta): string[] {
  if (section.audios && section.audios.length > 0) return section.audios;
  if (section.audio) return [section.audio];
  return [`/audio/${section.id}.mp3`];
}

/**
 * Drives a single global <audio> tag. Plays the section's narration list
 * sequentially; advances to the next section when the LAST file ends.
 * Falls back to section.time if audio is missing/blocked.
 *
 * Call `unlock(0)` from a user gesture to bypass autoplay policy.
 */
export default function useNarration({
  currentIndex,
  started,
  onAdvance,
}: UseNarrationArgs) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fallbackTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lastIndexRef = useRef<number>(-1);
  const targetIndexRef = useRef<number | null>(null);
  const stepRef = useRef<number>(0);
  const mutedRef = useRef(false);
  // Always-latest callback. The audio.onended closure was capturing a stale
  // onAdvance bound to the currentIndex at playStep() time — so jumping via
  // DotNav and then waiting for end-of-section advanced to the wrong index.
  const onAdvanceRef = useRef(onAdvance);
  useEffect(() => {
    onAdvanceRef.current = onAdvance;
  }, [onAdvance]);

  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [errored, setErrored] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [stepCount, setStepCount] = useState(1);

  // Lazy create the <audio> element once (client only)
  useEffect(() => {
    if (audioRef.current) return;
    const el = new Audio();
    el.preload = "auto";
    audioRef.current = el;
  }, []);

  const clearFallback = useCallback(() => {
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  /**
   * Pause narration and dispatch an interlude event. The matching media
   * component (AudioPlayer / FullscreenVideo) plays the sample and dispatches
   * `expediente:interlude-end` when done. Resolves on that event or after
   * `timeoutMs` as a safety cutoff.
   */
  const runInterlude = useCallback(
    (
      url: string,
      direction: "fwd" | "rev",
      rate: number,
      timeoutMs: number
    ) => {
      return new Promise<void>((resolve) => {
        let resolved = false;
        const finish = () => {
          if (resolved) return;
          resolved = true;
          window.removeEventListener(
            "expediente:interlude-end",
            onEnd as EventListener
          );
          clearTimeout(t);
          resolve();
        };
        const onEnd = (e: Event) => {
          const ev = e as CustomEvent<{ url: string }>;
          if (ev.detail?.url === url) finish();
        };
        window.addEventListener(
          "expediente:interlude-end",
          onEnd as EventListener
        );
        const t = setTimeout(finish, timeoutMs);
        window.dispatchEvent(
          new CustomEvent("expediente:interlude-start", {
            detail: { url, direction, rate },
          })
        );
      });
    },
    []
  );

  const playStep = useCallback(
    (sectionIndex: number, step: number) => {
      const audio = audioRef.current;
      if (!audio) return;
      const section = SECTIONS[sectionIndex];
      if (!section) return;
      const list = getAudioList(section);
      const isLastSection = sectionIndex >= SECTIONS.length - 1;
      const url = list[step];
      if (!url) return;

      clearFallback();
      setErrored(false);
      setCurrentTime(0);
      setDuration(0);
      stepRef.current = step;
      setStepIndex(step);
      setStepCount(list.length);

      const isLastStep = step >= list.length - 1;

      audio.onloadedmetadata = () => setDuration(audio.duration || 0);
      audio.ontimeupdate = () => setCurrentTime(audio.currentTime);
      audio.onpause = () => setPaused(true);
      audio.onplay = () => setPaused(false);
      audio.onended = () => {
        // Broadcast that this step finished, so sections (e.g. Closing) can
        // react in lockstep with the narration instead of using guess-timers.
        window.dispatchEvent(
          new CustomEvent("expediente:narration-step-end", {
            detail: {
              sectionId: section.id,
              sectionIndex,
              step,
              isLastStep,
              isLastSection,
            },
          })
        );
        // 1-based step number that just finished
        const interlude = section.interludes?.[step + 1];
        if (interlude) {
          runInterlude(
            interlude.url,
            interlude.direction || "fwd",
            interlude.rate ?? 1,
            interlude.timeoutMs ?? 60000
          ).finally(() => {
            if (!isLastStep) playStep(sectionIndex, step + 1);
            else if (!isLastSection) onAdvanceRef.current();
          });
          return;
        }
        if (!isLastStep) {
          playStep(sectionIndex, step + 1);
        } else if (!isLastSection) {
          onAdvanceRef.current();
        }
      };
      audio.onerror = () => {
        setErrored(true);
        // File missing → fall back to section timer (don't cascade through
        // every step rapid-fire if user hasn't recorded the audio yet).
        if (!isLastSection) {
          fallbackTimerRef.current = setTimeout(
            () => onAdvanceRef.current(),
            (section.time || 30) * 1000
          );
        }
      };

      audio.src = url;
      audio.muted = mutedRef.current;
      audio.currentTime = 0;
      audio
        .play()
        .then(() => setPaused(false))
        .catch((err) => {
          // eslint-disable-next-line no-console
          console.warn("[narration] play blocked or missing:", url, err?.name || err);
          setErrored(true);
          if (!isLastSection) {
            fallbackTimerRef.current = setTimeout(
              () => onAdvanceRef.current(),
              (section.time || 30) * 1000
            );
          }
        });
    },
    [clearFallback]
  );

  const playSectionFromStart = useCallback(
    (sectionIndex: number) => {
      lastIndexRef.current = sectionIndex;
      playStep(sectionIndex, 0);
    },
    [playStep]
  );

  // Auto-trigger when currentIndex changes
  useEffect(() => {
    if (!started) return;
    // Manual jump in progress: ignore intersection-observer updates that fire
    // for sections we're scrolling THROUGH; only react when we land.
    if (targetIndexRef.current !== null) {
      if (targetIndexRef.current === currentIndex) {
        targetIndexRef.current = null;
      }
      lastIndexRef.current = currentIndex;
      return;
    }
    if (lastIndexRef.current === currentIndex) return;
    playSectionFromStart(currentIndex);
  }, [started, currentIndex, playSectionFromStart]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearFallback();
      const a = audioRef.current;
      if (a) a.pause();
    };
  }, [clearFallback]);

  const unlock = useCallback(
    (index = 0) => {
      playSectionFromStart(index);
    },
    [playSectionFromStart]
  );

  /** Manual jump: stop current audio and start the target section's narration. */
  const jumpTo = useCallback(
    (index: number) => {
      targetIndexRef.current = index;
      playSectionFromStart(index);
    },
    [playSectionFromStart]
  );

  const togglePlay = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  }, []);

  const toggleMute = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    a.muted = !a.muted;
    mutedRef.current = a.muted;
    setMuted(a.muted);
  }, []);

  const skipStep = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    // Force-end current step → onended logic decides next action
    a.currentTime = a.duration || 0;
    if (a.duration > 0) a.dispatchEvent(new Event("ended"));
  }, []);

  return {
    paused,
    muted,
    duration,
    currentTime,
    errored,
    stepIndex,
    stepCount,
    unlock,
    jumpTo,
    togglePlay,
    toggleMute,
    skipStep,
  };
}
