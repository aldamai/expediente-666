export interface SectionMeta {
  id: string;
  number: string;
  title: string;
  /** Suggested time to present, in seconds */
  time: number;
}

export const SECTIONS: SectionMeta[] = [
  { id: "hero", number: "00", title: "Transmisión", time: 30 },
  { id: "crowley", number: "01", title: "Crowley · 1913", time: 60 },
  { id: "beatles", number: "02", title: "Paul is Dead", time: 60 },
  { id: "stairway", number: "03", title: "Stairway to Heaven", time: 90 },
  { id: "hotel", number: "04", title: "Hotel California", time: 60 },
  { id: "judas", number: "05", title: "Juicio · Reno 1990", time: 90 },
  { id: "pmrc", number: "06", title: "Senado · PMRC", time: 60 },
  { id: "mkultra", number: "07", title: "MKUltra", time: 60 },
  { id: "modern", number: "08", title: "Pop Moderno", time: 60 },
  { id: "closing", number: "09", title: "Cierre", time: 30 },
];
