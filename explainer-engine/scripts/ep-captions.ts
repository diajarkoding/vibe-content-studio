/**
 * vo/*.wav → captions.json (per kata) dengan whisper.cpp. Whisper hanya untuk TIMESTAMP;
 * teks diganti kata dari naskah (episode.json → scenes[].vo) → nol typo.
 * Token subword dari whisper.cpp digabung dulu per kata, lalu disejajarkan ke kata naskah
 * memakai Dynamic Programming (Needleman-Wunsch) agar jeda napas & sinkronisasi presisi.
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

const SYNONYMS: Record<string, string> = {
  hape: "hp",
  batre: "baterai",
  "0": "nol",
  "1": "satu",
  "2": "dua",
  "3": "tiga",
  "4": "empat",
  "5": "lima",
};

const norm = (s: string): string => {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  return SYNONYMS[clean] ?? clean;
};

/** Gabung subword token dari whisper.cpp (token baru diawali spasi) menjadi daftar kata utuh. */
const mergeTokens = (raw: Caption[]): Caption[] => {
  const out: Caption[] = [];
  for (const c of raw) {
    const trimmed = c.text.trim();
    if (!trimmed) continue;
    const isPunctOnly = /^[^a-zA-Z0-9]+$/.test(trimmed);
    const startsNewWord = out.length === 0 || (c.text.startsWith(" ") && !isPunctOnly);
    if (startsNewWord) {
      out.push({ ...c, text: trimmed });
    } else {
      const prev = out[out.length - 1];
      prev.text += c.text;
      prev.endMs = Math.max(prev.endMs, c.endMs);
      prev.timestampMs = (prev.startMs + prev.endMs) / 2;
    }
  }
  return out;
};

const scorePair = (a: string, b: string): number => {
  const na = norm(a);
  const nb = norm(b);
  if (!na || !nb) return -1;
  if (na === nb) return 4;
  if (na.startsWith(nb) || nb.startsWith(na)) return 2;
  return -1;
};

/** Sejajarkan kata Whisper ke kata naskah dengan DP; interpolasi hanya pada celah lokal yang tidak cocok. */
const align = (rawTokens: Caption[], vo: string): { items: Caption[]; anchored: number } => {
  const voWords = vo.trim().split(/\s+/).filter(Boolean);
  const wWords = mergeTokens(rawTokens);
  if (wWords.length === 0 || voWords.length === 0) return { items: [], anchored: 0 };

  const M = wWords.length;
  const N = voWords.length;
  const dp: number[][] = Array.from({ length: M + 1 }, () => Array(N + 1).fill(0));
  for (let i = 1; i <= M; i++) dp[i][0] = -i;
  for (let j = 1; j <= N; j++) dp[0][j] = -j;

  for (let i = 1; i <= M; i++) {
    for (let j = 1; j <= N; j++) {
      const diag = dp[i - 1][j - 1] + scorePair(wWords[i - 1].text, voWords[j - 1]);
      const up = dp[i - 1][j] - 1;
      const left = dp[i][j - 1] - 1;
      dp[i][j] = Math.max(diag, up, left);
    }
  }

  // Backtrack: petakan setiap voWords[j] ke rentang [startMs, endMs] dari kata Whisper yang cocok.
  const matched: Array<{ startMs: number; endMs: number } | null> = Array(N).fill(null);
  let i = M;
  let j = N;
  while (i > 0 && j > 0) {
    const s = scorePair(wWords[i - 1].text, voWords[j - 1]);
    if (dp[i][j] === dp[i - 1][j - 1] + s) {
      if (s > 0) {
        matched[j - 1] = { startMs: wWords[i - 1].startMs, endMs: wWords[i - 1].endMs };
      }
      i--;
      j--;
    } else if (dp[i][j] === dp[i - 1][j] - 1) {
      i--;
    } else {
      j--;
    }
  }

  const sceneStart = wWords[0].startMs;
  const sceneEnd = wWords[M - 1].endMs;
  const anchored = matched.filter(Boolean).length;

  // Isi kata yang belum ter-anchor dengan interpolasi lokal di antara dua anchor terdekat.
  const resolved: Array<{ startMs: number; endMs: number }> = Array(N);
  let idx = 0;
  while (idx < N) {
    if (matched[idx]) {
      resolved[idx] = matched[idx]!;
      idx++;
      continue;
    }
    const runStart = idx;
    while (idx < N && !matched[idx]) idx++;
    const runEnd = idx - 1;
    const winStart = runStart > 0 ? resolved[runStart - 1].endMs : sceneStart;
    const winEnd = idx < N ? matched[idx]!.startMs : sceneEnd;
    const span = Math.max(40, winEnd - winStart);
    const totalChars = voWords.slice(runStart, runEnd + 1).reduce((a, w) => a + Math.max(1, w.length), 0);
    let acc = 0;
    for (let k = runStart; k <= runEnd; k++) {
      const len = Math.max(1, voWords[k].length);
      const s = winStart + (span * acc) / totalChars;
      acc += len;
      const e = winStart + (span * acc) / totalChars;
      resolved[k] = { startMs: s, endMs: Math.max(s + 20, e) };
    }
  }

  const items: Caption[] = voWords.map((w, k) => ({
    text: (k === 0 ? "" : " ") + w,
    startMs: resolved[k].startMs,
    endMs: resolved[k].endMs,
    timestampMs: (resolved[k].startMs + resolved[k].endMs) / 2,
    confidence: matched[k] ? 1 : null,
  }));

  return { items, anchored };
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
  const { items, anchored } = align(captions, scene.vo);
  for (const c of items) {
    all.push({
      ...c,
      startMs: Math.round(c.startMs + offsetsMs[i]),
      endMs: Math.round(c.endMs + offsetsMs[i]),
      timestampMs: Math.round((c.timestampMs ?? (c.startMs + c.endMs) / 2) + offsetsMs[i]),
    });
  }
  console.log(`✓ scene ${i + 1}: ${anchored}/${items.length} kata ter-anchor`);
}
await writeFile(path.join(episodeDir(dir), "captions.json"), JSON.stringify(all, null, 2) + "\n");
console.log(`✓ captions.json (${all.length} kata)`);
