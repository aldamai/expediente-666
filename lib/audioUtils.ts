/**
 * Reverse the contents of every channel of an AudioBuffer.
 * Returns a new AudioBuffer (original is untouched).
 */
export function reverseBuffer(
  ctx: AudioContext,
  buffer: AudioBuffer
): AudioBuffer {
  const rev = ctx.createBuffer(
    buffer.numberOfChannels,
    buffer.length,
    buffer.sampleRate
  );
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const src = buffer.getChannelData(ch);
    const dst = rev.getChannelData(ch);
    const len = src.length;
    for (let i = 0; i < len; i++) dst[i] = src[len - 1 - i];
  }
  return rev;
}

/**
 * Generate a synthesized placeholder buffer so the UI works even before the
 * user provides real mp3 files. Eerie-sounding drone + noise with envelope.
 */
export function placeholderBuffer(ctx: AudioContext, dur = 4): AudioBuffer {
  const sr = ctx.sampleRate;
  const frames = Math.floor(sr * dur);
  const buf = ctx.createBuffer(2, frames, sr);

  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    for (let i = 0; i < frames; i++) {
      const t = i / sr;
      const env = Math.sin((Math.PI * t) / dur) ** 2;
      const a = Math.sin(2 * Math.PI * 220 * t) * 0.35;
      const b = Math.sin(2 * Math.PI * 330 * t) * 0.25;
      const wobble = 140 + 80 * Math.sin(2 * Math.PI * 0.4 * t);
      const c = Math.sin(2 * Math.PI * wobble * t) * 0.2;
      const noise = (Math.random() * 2 - 1) * 0.05;
      data[i] = (a + b + c + noise) * env;
    }
  }
  return buf;
}
