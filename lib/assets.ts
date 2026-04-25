import { SECTIONS } from "./sections";

const STATIC_VIDEOS = [
  "/video/matrix-open-matte.mp4",
  "/video/luisito-talking.mp4",
  "/video/stairway-backwards.mp4",
  "/video/punto-de-vista.mp4",
  "/video/mib-neuralyzer.mp4",
  "/video/alien-conspiracy.mp4",
  "/video/v-for-vendetta.mp4",
  "/video/jfk-oval-office.mp4",
  "/video/elmo-robin-williams.mp4",
  "/video/clockwork-orange-ludovico.mp4",
];

const STATIC_IMAGES = [
  "/peppers-crowley.png",
  "/hotel-california-satan.png",
];

const EXTRA_AUDIO = [
  // In-page sample players that aren't part of the narration list.
  "/audio/turn-me-on.m4a",
  "/audio/hotel.mp3",
];

/**
 * Every asset the deck will reach during a full run. Used by `usePrefetch`
 * to warm the browser cache before the user clicks Iniciar Expediente.
 */
export function getAllAssets(): string[] {
  const set = new Set<string>();

  for (const section of SECTIONS) {
    if (section.audio) set.add(section.audio);
    if (section.audios) section.audios.forEach((u) => set.add(u));
    if (section.interludes) {
      Object.values(section.interludes).forEach((it) => set.add(it.url));
    }
    if (section.narratorVideo) set.add(section.narratorVideo);
  }

  STATIC_VIDEOS.forEach((u) => set.add(u));
  STATIC_IMAGES.forEach((u) => set.add(u));
  EXTRA_AUDIO.forEach((u) => set.add(u));

  return Array.from(set);
}
