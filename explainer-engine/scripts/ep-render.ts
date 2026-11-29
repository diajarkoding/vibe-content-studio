/**
 * Render episode. Pakai: npm run ep:render -- <dir> [--format 9x16|16x9]
 * 9:16 H.264 + VideoToolbox (if-possible); 16:9 untuk kompilasi YouTube.
 */
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { compositionId } from "../src/episodes";
import { flag, loadEpisode, requireDirArg, ROOT } from "./lib/common";

const dir = requireDirArg();
const ep = await loadEpisode(dir);
const format = flag("format") ?? "9x16";
if (!["9x16", "16x9"].includes(format)) throw new Error(`format tidak dikenal: ${format}`);

const id = compositionId(ep.id) + (format === "16x9" ? "-16x9" : "");
const outDir = path.join(ROOT, "out", ep.id);
await mkdir(outDir, { recursive: true });
const outFile = path.join("out", ep.id, `${ep.id}-${format}.mp4`);

const child = spawn(
  "npx",
  ["remotion", "render", id, outFile, "--codec", "h264", "--hardware-acceleration", "if-possible"],
  { cwd: ROOT, stdio: "inherit" },
);
child.on("exit", (code) => process.exit(code ?? 1));
