/**
 * vo/*.wav → captions.json (per kata) dengan whisper.cpp. Whisper hanya untuk TIMESTAMP;
 * teks diganti kata dari naskah (episode.json → scenes[].vo) → nol typo.
 * Prasyarat: npm run whisper:install. Pakai: npm run ep:captions -- <dir>
 */
import { writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type { Caption } from "@remotion/captions";
import { toCaptions, transcribe } from "@remotion/install-whisper-cpp";
import { sceneFile, sceneOffsetsFrames } from "../src/timing";
import { video } from "../src/theme/tokens";
import {
  audioSeconds, episodeDir, loadEpisode, requireDirArg, run,
  WHISPER_DIR, WHISPER_MODEL, WHISPER_VERSION,
} from "./lib/common";

const dir = requireDirArg();
const ep = await loadEpisode(dir);
const voDir = path.join(episodeDir(dir), "vo");

const durations = await Promise.all(ep.scenes.map((_, i) => audioSeconds(path.join(voDir, sceneFile(i)))));
const offsetsMs = sceneOffsetsFrames(durations).map((f) => (f / video.fps) * 1000);

/** Ganti teks whisper dengan kata naskah; jumlah beda → bagi proporsional panjang huruf. */
const align = (whisper: Caption[], vo: string): Caption[] => {
  const words = vo.trim().split(/\s+/);
  if (whisper.length === 0) return [];
  if (whisper.length === words.length) {
    return whisper.map((c, i) => ({ ...c, text: (i === 0 ? "" : " ") + words[i] }));
  }
  const start = whisper[0].startMs;
  const end = whisper[whisper.length - 1].endMs;
  const total = words.reduce((a, w) => a + w.length, 0);
  let acc = 0;
  return words.map((w, i) => {
    const s = start + ((end - start) * acc) / total;
    acc += w.length;
    const e = start + ((end - start) * acc) / total;
    return { text: (i === 0 ? "" : " ") + w, startMs: s, endMs: e, timestampMs: (s + e) / 2, confidence: null };
  });
};

const all: Caption[] = [];
for (const [i, scene] of ep.scenes.entries()) {
  const wav16 = path.join(os.tmpdir(), `ep-cap-${process.pid}-${i}.wav`);
  await run("ffmpeg", ["-y", "-v", "error", "-i", path.join(voDir, sceneFile(i)), "-ar", "16000", "-ac", "1", wav16]);
  const out = await transcribe({
    inputPath: wav16,
    whisperPath: WHISPER_DIR,
    whisperCppVersion: WHISPER_VERSION,
    model: WHISPER_MODEL,
    modelFolder: WHISPER_DIR,
    tokenLevelTimestamps: true,
    language: "id",
  });
  const { captions } = toCaptions({ whisperCppOutput: out });
  const words = captions.filter((c) => c.text.trim().length > 0);
  for (const c of align(words, scene.vo)) {
    all.push({
      ...c,
      startMs: Math.round(c.startMs + offsetsMs[i]),
      endMs: Math.round(c.endMs + offsetsMs[i]),
      timestampMs: Math.round((c.timestampMs ?? (c.startMs + c.endMs) / 2) + offsetsMs[i]),
    });
  }
  console.log(`✓ scene ${i + 1}: ${words.length} kata`);
}
await writeFile(path.join(episodeDir(dir), "captions.json"), JSON.stringify(all, null, 2) + "\n");
console.log(`✓ captions.json (${all.length} kata)`);
