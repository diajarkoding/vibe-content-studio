import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { Episode } from "../../src/schema/episode";

const execFileP = promisify(execFile);

export const ROOT = path.resolve(import.meta.dirname, "../..");
export const EPISODES_DIR = path.join(ROOT, "episodes");
export const WHISPER_DIR = path.join(ROOT, "whisper.cpp");
export const WHISPER_VERSION = "1.5.5";
export const WHISPER_MODEL = "medium" as const;

export const episodeDir = (dirName: string): string => path.join(EPISODES_DIR, dirName);

export const loadEpisode = async (dirName: string): Promise<Episode> => {
  const raw = await readFile(path.join(episodeDir(dirName), "episode.json"), "utf8");
  return Episode.parse(JSON.parse(raw));
};

export const run = async (cmd: string, args: string[]): Promise<string> => {
  const { stdout } = await execFileP(cmd, args, { maxBuffer: 64 * 1024 * 1024 });
  return stdout;
};

export const audioSeconds = async (file: string): Promise<number> => {
  const out = await run("ffprobe", [
    "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file,
  ]);
  return parseFloat(out.trim());
};

/** Argumen posisional pertama = nama folder episode, mis. `_template`. */
export const requireDirArg = (): string => {
  const dir = process.argv.slice(2).find((a) => !a.startsWith("--"));
  if (!dir) {
    console.error("Pakai: <script> <nama-folder-episode> [opsi]");
    process.exit(1);
  }
  return dir.replace(/^episodes\//, "").replace(/\/$/, "");
};

export const flag = (name: string): string | undefined => {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
