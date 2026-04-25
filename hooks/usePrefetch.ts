"use client";

import { useEffect, useState } from "react";

interface PrefetchState {
  loaded: number;
  total: number;
  ready: boolean;
  failed: string[];
}

/**
 * Warms the HTTP cache for a list of URLs in parallel. Each URL is fetched
 * fully (so the bytes land in the browser cache) and counted on completion.
 * `ready` flips true when every URL has finished — successfully or not.
 */
export default function usePrefetch(urls: string[]): PrefetchState {
  const [loaded, setLoaded] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState<string[]>([]);
  const total = urls.length;

  useEffect(() => {
    if (typeof window === "undefined" || total === 0) {
      setReady(true);
      return;
    }

    let active = true;
    const localFailed: string[] = [];

    const tick = () => {
      if (!active) return;
      setLoaded((n) => n + 1);
    };

    const promises = urls.map((url) =>
      fetch(url, { cache: "force-cache", credentials: "same-origin" })
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          // Drain the body so the cache stores the full payload.
          return res.blob();
        })
        .then(() => {
          tick();
        })
        .catch(() => {
          localFailed.push(url);
          tick();
        })
    );

    Promise.allSettled(promises).then(() => {
      if (!active) return;
      setFailed(localFailed);
      setReady(true);
    });

    return () => {
      active = false;
    };
  }, [urls, total]);

  return { loaded, total, ready, failed };
}
