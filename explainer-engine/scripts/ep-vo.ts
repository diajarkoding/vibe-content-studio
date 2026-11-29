/**
 * naskah/episode.json → episodes/<dir>/vo/scene-NN.wav (1 WAV per scene).
 * Engine: say (Damayanti, sementara) | chirp3-hd (stub) | file / elevenlabs / gemini-tts (via --import).
 *
 * Pakai:
 *   npm run ep:vo -- <dir> [--engine say|chirp3-hd]
 *   npm run ep:vo -- <dir> --import <folder-audio-mentah>   # normalisasi -14 LUFS dari AI Studio/ElevenLabs/mic
 */
import { mkdir, readdir, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { sceneFile } from "../src/timing";
import { audioSeconds, episodeDir, flag, loadEpisode, requireDirArg, run } from "./lib/common";

type Tts = (text: string, outWav: string, lang: string) => Promise<void>;

const trimSilence = process.argv.includes("--trim-silence");

const normalizeToWav = async (inputPath: string, outWav: string): Promise<void> => {
  // Pangkas jeda sunyi panjang (>0.28s) bila --trim-silence aktif, lalu normalisasi -14 LUFS + limiter -1 dBTP.
  const filters = [
    ...(trimSilence
      ? ["silenceremove=start_periods=1:start_duration=0.05:start_threshold=-38dB:stop_periods=-1:stop_duration=0.28:stop_threshold=-38dB"]
      : []),
    "loudnorm=I=-14:TP=-1.0:LRA=11",
    "alimiter=limit=-1.0dB:level=false:attack=5:release=50",
  ];
  await run("ffmpeg", [
    "-y",
    "-v",
    "error",
    "-i",
    inputPath,
    "-af",
    filters.join(","),
    "-ar",
    "44100",
    "-ac",
    "1",
    outWav,
  ]);
};

const say: Tts = async (text, outWav) => {
  const aiff = path.join(os.tmpdir(), `ep-vo-${process.pid}-${Date.now()}.aiff`);
  await run("say", ["-v", "Damayanti", "-o", aiff, text]);
  await normalizeToWav(aiff, outWav);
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
const voDir = path.join(episodeDir(dir), "vo");
await mkdir(voDir, { recursive: true });

const importFolder = flag("import");
if (importFolder) {
  const srcDir = path.resolve(process.cwd(), importFolder);
  const AUDIO_EXT = /\.(wav|mp3|m4a|aac|ogg|flac)$/i;
  const files = (await readdir(srcDir))
    .filter((f) => AUDIO_EXT.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  if (files.length < ep.scenes.length) {
    console.error(
      `Jumlah file audio di ${srcDir} (${files.length}) kurang dari jumlah scene (${ep.scenes.length}).`,
    );
    process.exit(1);
  }

  for (const [i] of ep.scenes.entries()) {
    const expectedPrefix = `scene-${String(i + 1).padStart(2, "0")}`;
    const match = files.find((f) => f.toLowerCase().startsWith(expectedPrefix)) ?? files[i];
    const inFile = path.join(srcDir, match);
    const out = path.join(voDir, sceneFile(i));
    await normalizeToWav(inFile, out);
    const sec = await audioSeconds(out);
    console.log(`✓ ${sceneFile(i)} <= ${match} (${sec.toFixed(2)}s, -14 LUFS)`);
  }
  process.exit(0);
}

const engineName = flag("engine") ?? ep.voice.engine;
const tts = engines[engineName];
if (!tts) {
  console.error(
    `Engine "${engineName}" memakai audio eksternal/rekaman. Jalankan:\n` +
      `  npm run ep:vo -- ${dir} --import <folder-audio-hasil-ai-studio-atau-elevenlabs>`,
  );
  process.exit(1);
}

for (const [i, scene] of ep.scenes.entries()) {
  const out = path.join(voDir, sceneFile(i));
  const spoken = scene.ttsText ?? scene.vo;
  await tts(spoken, out, ep.voice.lang);
  console.log(`✓ ${sceneFile(i)}`);
}
