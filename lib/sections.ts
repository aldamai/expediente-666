export type InterludeDirection = "fwd" | "rev";

export interface Interlude {
  /** Path of the in-page sample to play (matches AudioPlayer `url` prop). */
  url: string;
  /** Playback direction. Defaults to 'fwd'. */
  direction?: InterludeDirection;
  /** Playback rate (1.0 default, 1.5 for faster, etc.). */
  rate?: number;
  /** Safety cutoff in ms — narration resumes even if no end event fires. */
  timeoutMs?: number;
}

export interface SectionMeta {
  id: string;
  number: string;
  title: string;
  /** Suggested time to present, in seconds (fallback if no audio narration). */
  time: number;
  /** Optional single narration audio path. */
  audio?: string;
  /**
   * Optional list of narration files played sequentially. The section advances
   * after the LAST one ends. Use this when a section is split into multiple
   * step-sized clips (e.g. 500-char TTS chunks).
   */
  audios?: string[];
  /**
   * After the Nth narration step ends (1-indexed), play this in-page audio
   * sample (the matching AudioPlayer takes over). Narration resumes when the
   * sample finishes — the next narration step plays after that.
   */
  interludes?: Record<number, Interlude>;
  /** Optional caption shown by the NarratorPresence panel. */
  narratorCaption?: string;
  /** Override the narrator-presence video for this section (e.g. a guest face). */
  narratorVideo?: string;
  /** Blend mode for the narrator video. Use 'normal' for opaque footage. */
  narratorBlend?: "screen" | "normal";
  /** Fit mode: 'cover' crops to fill (default), 'contain' fits whole frame. */
  narratorFit?: "cover" | "contain";
  /** If true, ambient background video layer is hidden in this section. */
  hideAmbient?: boolean;
  /** Override the ambient background video for this section. */
  ambientVideo?: string;
  /** Opacity for the ambient layer (0-1). Default 0.18. */
  ambientOpacity?: number;
  /** Blend mode for ambient. 'screen' clears black bg (default), 'normal' for opaque footage. */
  ambientBlend?: "screen" | "normal";
}

export const SECTIONS: SectionMeta[] = [
  {
    id: "hero",
    number: "00",
    title: "Transmisión",
    time: 30,
    audios: [
      "/audio/hero-1.mp3",
      "/audio/hero-2.mp3",
      "/audio/hero-3.mp3",
      "/audio/hero-4.mp3",
    ],
    narratorCaption:
      "Lo que estás por ver fue confirmado. La pregunta es: ¿lo recordarás?",
  },
  {
    id: "crowley",
    number: "01",
    title: "El Origen · 1913",
    time: 45,
    audios: [
      "/audio/crowley-1.mp3",
      "/audio/crowley-2.mp3",
      "/audio/crowley-3.mp3",
      "/audio/crowley-4.mp3",
    ],
    narratorCaption:
      "Empezó en 1913. Un mago. Un manual. Una orden: escuchar al revés.",
  },
  {
    id: "beatles",
    number: "02",
    title: "Caso 01 · Paul is Dead",
    time: 90,
    audios: [
      "/audio/beatles-1.mp3",
      "/audio/beatles-2.mp3",
      "/audio/beatles-3.mp3",
      "/audio/beatles-4.mp3",
      "/audio/beatles-5.mp3",
      "/audio/beatles-6.mp3",
    ],
    interludes: {
      // After step 3 narration ends, autoplay the reversed Revolution № 9
      // sample. Narration continues with step 4 when it finishes.
      3: { url: "/audio/turn-me-on.m4a", direction: "fwd" },
    },
    narratorCaption:
      "1968. El virus deja el ocultismo y entra al pop. La portada lo grita.",
    narratorVideo: "/video/v-for-vendetta.mp4",
    narratorBlend: "normal",
    narratorFit: "contain",
  },
  {
    id: "stairway",
    number: "03",
    title: "Caso 02 · Stairway",
    time: 90,
    audios: [
      "/audio/stairway-1.mp3",
      "/audio/stairway-2.mp3",
      "/audio/stairway-3.mp3",
      "/audio/stairway-4.mp3",
      "/audio/stairway-5.mp3",
      "/audio/stairway-6.mp3",
    ],
    interludes: {
      // After step 2 narration ends ("...vamos a escucharlo"), autoplay
      // the Stairway reverse video at 1.5x. Step 3 plays after it finishes.
      2: { url: "/video/stairway-backwards.mp4", rate: 1.5 },
    },
    narratorCaption:
      "El caso más documentado. Y la corte nunca dijo que no fuera real.",
    narratorVideo: "/video/luisito-talking.mp4",
    narratorBlend: "normal",
    narratorFit: "contain",
  },
  {
    id: "hotel",
    number: "04",
    title: "Caso 03 · Hotel California",
    time: 90,
    audios: [
      "/audio/hotel-1.mp3",
      "/audio/hotel-2.mp3",
      "/audio/hotel-3.mp3",
      "/audio/hotel-4.mp3",
      "/audio/hotel-5.mp3",
      "/audio/hotel-6.mp3",
    ],
    interludes: {
      // After step 4 narration ends, auto-play the Hotel California puente
      // reversed. Step 5 plays after it finishes.
      4: { url: "/audio/hotel.mp3", direction: "rev" },
    },
    narratorCaption:
      "Una iglesia disfrazada de hotel. La canción lo confiesa al revés.",
    narratorVideo: "/video/elmo-robin-williams.mp4",
    narratorBlend: "normal",
    narratorFit: "contain",
  },
  {
    id: "proof",
    number: "05",
    title: "Las Pruebas Oficiales",
    time: 75,
    audios: [
      "/audio/proof-1.mp3",
      "/audio/proof-2.mp3",
      "/audio/proof-3.mp3",
      "/audio/proof-4.mp3",
      "/audio/proof-5.mp3",
      "/audio/proof-6.mp3",
      "/audio/proof-7.mp3",
    ],
    hideAmbient: true,
    narratorCaption:
      "Si era fantasía, ¿por qué el Senado legisló y un tribunal los enjuició?",
  },
  {
    id: "mkultra",
    number: "06",
    title: "El Laboratorio · MKUltra",
    time: 60,
    audios: [
      "/audio/mkultra-1.mp3",
      "/audio/mkultra-2.mp3",
      "/audio/mkultra-3.mp3",
      "/audio/mkultra-4.mp3",
      "/audio/mkultra-5.mp3",
      "/audio/mkultra-6.mp3",
    ],
    // Override ambient: use Clockwork Orange Ludovico clip instead of Matrix.
    ambientVideo: "/video/clockwork-orange-ludovico.mp4",
    ambientOpacity: 1,
    ambientBlend: "normal",
    narratorCaption:
      "La CIA admitió tener la tecnología. La industria nunca dijo que no la copió.",
    narratorVideo: "/video/jfk-oval-office.mp4",
    narratorBlend: "normal",
    narratorFit: "contain",
  },
  {
    id: "agreement",
    number: "07",
    title: "Para los escépticos",
    time: 20,
    audios: ["/audio/agreement-1.mp3"],
    interludes: {
      // After the narration intro ends, play the meme video. Section advances
      // automatically when the video finishes.
      1: { url: "/video/punto-de-vista.mp4" },
    },
    narratorCaption:
      "Por si alguien tiene una opinión distinta sobre los hechos presentados.",
  },
  {
    id: "closing",
    number: "08",
    title: "Neuralizador",
    time: 45,
    audios: [
      "/audio/closing-1.mp3",
      "/audio/closing-2.mp3",
      "/audio/closing-3.mp3",
      "/audio/closing-4.mp3",
    ],
    narratorCaption:
      "Ya lo escuchaste. Pero no te preocupes — eso lo arreglamos en 5 segundos.",
  },
];
