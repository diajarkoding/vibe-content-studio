/**
 * Render episode.
 * Pakai: npm run ep:render -- <dir> [--format 9x16|16x9] [--profile multi|full|ig-reels|fb-reels|tiktok|yt-shorts|all-platforms]
 * 9:16 H.264 + VideoToolbox (if-possible); 16:9 untuk kompilasi YouTube.
 */
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { compositionId } from "../src/episodes";
import { LAYOUT_PROFILE_IDS, PLATFORM_PROFILE_IDS, type LayoutProfileId } from "../src/theme/layoutProfiles";
import { flag, loadEpisode, requireDirArg, ROOT } from "./lib/common";

const dir = requireDirArg();
const ep = await loadEpisode(dir);
const format = flag("format") ?? "9x16";
if (!["9x16", "16x9"].includes(format)) throw new Error(`format tidak dikenal: ${format}`);

const profileArg = flag("profile");
const validProfiles = [...LAYOUT_PROFILE_IDS, "all-platforms"] as const;
if (profileArg && !validProfiles.includes(profileArg as (typeof validProfiles)[number])) {
  throw new Error(`profile tidak dikenal: ${profileArg} (pilihan: ${validProfiles.join(", ")})`);
}

const targets: LayoutProfileId[] =
  profileArg === "all-platforms"
    ? [...PLATFORM_PROFILE_IDS]
    : [(profileArg as LayoutProfileId | undefined) ?? ep.layoutProfile ?? "multi"];

const id = compositionId(ep.id) + (format === "16x9" ? "-16x9" : "");
const outDir = path.join(ROOT, "out", ep.id);
await mkdir(outDir, { recursive: true });

const renderOne = (profile: LayoutProfileId, suffixProfile: boolean): Promise<void> =>
  new Promise((resolve, reject) => {
    const outName = suffixProfile ? `${ep.id}-${format}-${profile}.mp4` : `${ep.id}-${format}.mp4`;
    const outFile = path.join("out", ep.id, outName);
    const args = [
      "remotion",
      "render",
      id,
      outFile,
      "--codec",
      "h264",
      "--hardware-acceleration",
      "if-possible",
    ];
    if (profileArg || profile !== (ep.layoutProfile ?? "multi")) {
      args.push("--props", JSON.stringify({ layoutProfile: profile }));
    }
    const child = spawn("npx", args, {
      cwd: ROOT,
      stdio: "inherit",
      shell: process.platform === "win32",
    });
    child.on("exit", (code) =>
      code === 0 ? resolve() : reject(new Error(`render gagal (${profile}, exit ${code ?? 1})`)),
    );
  });

for (const profile of targets) {
  const suffixProfile = profileArg === "all-platforms" || profile !== "multi";
  await renderOne(profile, suffixProfile);
}
