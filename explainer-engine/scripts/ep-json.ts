/**
 * naskah.md → episode.json via LLM + validasi Zod + retry dengan pesan error.
 *
 * Pakai:
 *   npm run ep:json -- <dir> [--provider opencode|claude|codex|custom|antigravity|manual[,fallback…]] [--model <id>]
 *   npm run ep:json -- <dir> --validate      # hanya validasi episode.json yang sudah ada
 * Provider & env: lihat scripts/lib/llm.ts (LLM_PROVIDER, LLM_MODEL, LLM_CMD).
 */
import { execFile } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { Episode } from "../src/schema/episode";
import { episodeDir, flag, requireDirArg } from "./lib/common";
import { callLlm, extractJson, isHandoff, LlmCallError, resolveProviders, type Provider } from "./lib/llm";

const MAX_TRIES = 3;
const dir = requireDirArg();
const outFile = path.join(episodeDir(dir), "episode.json");

if (process.argv.includes("--validate")) {
  const r = Episode.safeParse(JSON.parse(await readFile(outFile, "utf8")));
  if (r.success) console.log(`✓ ${path.relative(process.cwd(), outFile)} valid (${r.data.scenes.length} scene)`);
  else console.error(JSON.stringify(r.error.issues, null, 2));
  process.exit(r.success ? 0 : 1);
}

const naskah = await readFile(path.join(episodeDir(dir), "naskah.md"), "utf8");
const schema = JSON.stringify(z.toJSONSchema(Episode), null, 2);
const id = dir.replace(/^_+/, "").split("-")[0];

const basePrompt = `Ubah naskah berikut menjadi SATU objek JSON untuk video explainer.
Keluarkan HANYA JSON valid (tanpa penjelasan), sesuai JSON Schema ini:
${schema}

Aturan: satu scene per beberapa kalimat naskah; "vo" = kalimat yang diucapkan persis dari naskah;
HookTitle.onScreen ≤ 40 karakter; id = "${id}".

NASKAH:
${naskah}`;

/** Handoff (Antigravity / manual): tulis prompt ke file + clipboard; hasil ditulis ke episode.json oleh IDE/kamu. */
const handoff = async (provider: Provider): Promise<never> => {
  const promptFile = path.join(episodeDir(dir), "ep-json.prompt.md");
  await writeFile(promptFile, basePrompt + `\n\nTulis hasilnya ke file: ${outFile}\n`);
  await new Promise<void>((res) => {
    const p = execFile("pbcopy", () => res());
    p.stdin?.end(basePrompt);
  });
  console.log(`Prompt disimpan di ${promptFile} dan disalin ke clipboard.`);
  if (provider === "antigravity") {
    console.log(`Buka Antigravity, jalankan agent dengan: "Baca ${promptFile} dan ikuti instruksinya".`);
    console.log("(CLI antigravity-ide tidak mengembalikan teks, jadi tidak bisa dipakai headless.)");
  } else {
    console.log("Tempel ke model pilihanmu, simpan JSON-nya ke episode.json.");
  }
  console.log(`Lalu validasi: npm run ep:json -- ${dir} --validate`);
  process.exit(0);
};

const providers = resolveProviders(flag("provider"));
const model = flag("model");

for (const provider of providers) {
  if (isHandoff(provider)) {
    await handoff(provider);
    continue;
  }

  let prompt = basePrompt;
  for (let attempt = 1; attempt <= MAX_TRIES; attempt++) {
    try {
      const parsed = Episode.safeParse(extractJson(await callLlm(prompt, provider, model)));
      if (parsed.success) {
        await writeFile(outFile, JSON.stringify(parsed.data, null, 2) + "\n");
        console.log(`✓ episode.json via ${provider} (percobaan ${attempt})`);
        process.exit(0);
      }
      const err = JSON.stringify(parsed.error.issues);
      console.warn(`✗ [${provider}] validasi gagal (percobaan ${attempt}): ${err}`);
      prompt = `${basePrompt}\n\nPercobaan sebelumnya GAGAL validasi dengan error ini, perbaiki:\n${err}`;
    } catch (e) {
      console.warn(`✗ [${provider}] ${(e as Error).message.split("\n")[0].slice(0, 300)} (percobaan ${attempt})`);
      if (e instanceof LlmCallError) break; // CLI/login/model bermasalah → langsung provider berikutnya
    }
  }
  console.warn(`→ provider "${provider}" gagal, mencoba berikutnya…`);
}
console.error("Gagal menghasilkan episode.json yang valid dari semua provider.");
process.exit(1);
