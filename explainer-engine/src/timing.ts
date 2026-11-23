import { motion, video } from "./theme/tokens";

/** Taksiran durasi (detik) dari teks VO bila file audio belum ada (±2.5 kata/detik). */
export const estimateSeconds = (vo: string): number =>
  Math.max(1.5, vo.trim().split(/\s+/).length / 2.5);

/** Durasi scene dalam frame: durasi audio + padding. Dipakai Remotion DAN skrip. */
export const sceneFrames = (audioSeconds: number): number =>
  Math.max(1, Math.round((audioSeconds + motion.scenePaddingSec) * video.fps));

export const sceneOffsetsFrames = (audioSeconds: number[]): number[] => {
  const out: number[] = [];
  let acc = 0;
  for (const s of audioSeconds) {
    out.push(acc);
    acc += sceneFrames(s);
  }
  return out;
};

export const totalFrames = (audioSeconds: number[]): number =>
  audioSeconds.reduce((a, s) => a + sceneFrames(s), 0);

export const sceneFile = (index: number): string =>
  `scene-${String(index + 1).padStart(2, "0")}.wav`;
