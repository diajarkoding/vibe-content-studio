/**
 * naskah/episode.json → episodes/<dir>/vo/scene-NN.wav (1 WAV per scene).
 * Engine: say (Damayanti, sementara) | chirp3-hd (stub) | file (rekaman sendiri, tidak digenerate).
 * Pakai: npm run ep:vo -- <dir> [--engine say|chirp3-hd]
 */
import { mkdir, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { sceneFile } from "../src/timing";
import { episodeDir, flag, loadEpisode, requireDirArg, run } from "./lib/common";

type Tts = (text: string, outWav: string, lang: string) => Promise<void>;

const say: Tts = async (text, outWav) => {
  const aiff = path.join(os.tmpdir(), `ep-vo-${process.pid}-${Date.now()}.aiff`);
  await run("say", ["-v", "Damayanti", "-o", aiff, text]);
  await run("ffmpeg", ["-y", "-v", "error", "-i", aiff, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "44100", "-ac", "1", outWav]);
  await rm(aiff, { force: true });
};

/** Stub: Google Cloud TTS Chirp 3: HD (id-ID). Aktifkan setelah kunci/billing GCP tersedia. */
const chirp3hd: Tts = async () => {
  if (!process.env.GOOGLE_TTS_API_KEY) {
    throw new Error("chirp3-hd belum aktif: set GOOGLE_TTS_API_KEY lalu implementasikan pemanggilan REST di sini.");
  }
  throw new Error("chirp3-hd: pemanggilan REST belum diimplementasikan (stub).");
};

const engines: Record<string, Tts | undefined> = { say, "chirp3-hd": chirp3hd };

const dir = requireDirArg();
const ep = await loadEpisode(dir);
const engineName = flag("engine") ?? ep.voice.engine;
const tts = engines[engineName];
if (!tts) {
  console.error(`Engine "${engineName}" tidak menggenerate audio (letakkan scene-NN.wav sendiri di vo/).`);
  process.exit(1);
}

const voDir = path.join(episodeDir(dir), "vo");
await mkdir(voDir, { recursive: true });
for (const [i, scene] of ep.scenes.entries()) {
  const out = path.join(voDir, sceneFile(i));
  await tts(scene.vo, out, ep.voice.lang);
  console.log(`✓ ${sceneFile(i)}`);
}
