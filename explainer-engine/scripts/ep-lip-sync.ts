/**
 * vo/scene-NN.wav → vo/amplitude.json (envelope RMS 30 fps ternormalisasi 0..1).
 * Dipakai TalkingHead.tsx untuk sinkronisasi buka-tutup mulut nyata terhadap energi suara asli
 * (bukan timer modulo buta). Pakai: npm run ep:lipsync -- <dir>
 */
import { execFileSync } from "node:child_process";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { sceneFile, sceneOffsetsFrames, totalFrames } from "../src/timing";
import { video } from "../src/theme/tokens";
import { audioSeconds, episodeDir, loadEpisode, requireDirArg } from "./lib/common";

const dir = requireDirArg();
const ep = await loadEpisode(dir);
const voDir = path.join(episodeDir(dir), "vo");
const SR = 16000;
const SAMPLES_PER_FRAME = Math.round(SR / video.fps);

const durations = await Promise.all(
  ep.scenes.map((_, i) => audioSeconds(path.join(voDir, sceneFile(i)))),
);
const offsets = sceneOffsetsFrames(durations);
const total = totalFrames(durations);
const rawRms = new Float32Array(total);

for (let i = 0; i < ep.scenes.length; i++) {
  const wav = path.join(voDir, sceneFile(i));
  const pcm = execFileSync(
    "ffmpeg",
    ["-v", "error", "-i", wav, "-f", "s16le", "-ar", String(SR), "-ac", "1", "pipe:1"],
    { maxBuffer: 64 * 1024 * 1024 },
  );
  const sampleCount = Math.floor(pcm.length / 2);
  const sceneFrameCount = Math.ceil(sampleCount / SAMPLES_PER_FRAME);

  for (let f = 0; f < sceneFrameCount; f++) {
    const start = f * SAMPLES_PER_FRAME;
    const end = Math.min(sampleCount, start + SAMPLES_PER_FRAME);
    if (end <= start) break;
    let sumSq = 0;
    for (let s = start; s < end; s++) {
      const v = pcm.readInt16LE(s * 2) / 32768;
      sumSq += v * v;
    }
    const rms = Math.sqrt(sumSq / (end - start));
    const globalF = offsets[i] + f;
    if (globalF < total) rawRms[globalF] = rms;
  }
}

// Normalisasi terhadap persentil ke-95 frame bersuara agar puncak sesaat tidak meredam bicara normal
const voiced = Array.from(rawRms).filter((v) => v > 0.015).sort((a, b) => a - b);
const refPeak = voiced.length > 0 ? voiced[Math.floor(voiced.length * 0.95)] : 0.25;

// Attack cepat (0.55), release lembut (0.28) agar gerak mulut organik tanpa chatter
const smoothed: number[] = new Array(total).fill(0);
let prev = 0;
for (let f = 0; f < total; f++) {
  const norm = Math.min(1, rawRms[f] / Math.max(0.05, refPeak));
  const alpha = norm > prev ? 0.55 : 0.28;
  prev = prev + alpha * (norm - prev);
  smoothed[f] = Math.round(prev * 100) / 100;
}

// Audit simulasi transisi mulut (hysteresis + min hold 6 frame = 200 ms)
let open = false;
let hold = 0;
let transitions = 0;
let openFrames = 0;
for (let f = 0; f < total; f++) {
  const amp = smoothed[f];
  hold++;
  if (!open && amp >= 0.38 && hold >= 6) {
    open = true;
    hold = 0;
    transitions++;
  } else if (open && amp < 0.24 && hold >= 6) {
    open = false;
    hold = 0;
    transitions++;
  }
  if (open) openFrames++;
}

const outPath = path.join(voDir, "amplitude.json");
await writeFile(outPath, JSON.stringify({ fps: video.fps, frames: smoothed }) + "\n");
const sec = total / video.fps;
console.log(
  `✓ vo/amplitude.json (${total} frame, ${sec.toFixed(2)}s) | transisi mulut: ${(transitions / sec).toFixed(2)}×/dtk (${Math.round((openFrames / total) * 100)}% frame terbuka)`,
);
