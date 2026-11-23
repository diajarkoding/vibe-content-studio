/**
 * Adapter LLM fleksibel (tanpa Ollama). Pilih provider lewat env/flag, bisa berantai (fallback):
 *
 *   LLM_PROVIDER=opencode            # default
 *   LLM_PROVIDER=claude              # claude -p
 *   LLM_PROVIDER=codex               # codex exec (read-only)
 *   LLM_PROVIDER=antigravity         # handoff ke IDE (tidak headless), lihat ep-json.ts
 *   LLM_PROVIDER=manual              # handoff: prompt ke file + clipboard, tempel hasil sendiri
 *   LLM_PROVIDER=opencode,claude     # coba berurutan sampai ada yang berhasil
 *   LLM_PROVIDER=custom LLM_CMD="gemini -p"   # perintah apa pun; prompt = argumen terakhir
 *   LLM_MODEL=...                    # opsional, diteruskan ke --model/-m provider yang mendukung
 *
 * Preset menjalankan CLI dari folder temp supaya tidak memuat konteks repo (AGENTS.md/CLAUDE.md).
 */
import { execFile } from "node:child_process";
import os from "node:os";
import { promisify } from "node:util";

const execFileP = promisify(execFile);

export type CliProvider = "opencode" | "claude" | "codex" | "custom";
export type HandoffProvider = "antigravity" | "manual";
export type Provider = CliProvider | HandoffProvider;

const PRESETS: Record<Exclude<CliProvider, "custom">, (model?: string) => string[]> = {
  opencode: (m) => ["opencode", "run", ...(m ? ["-m", m] : [])],
  claude: (m) => ["claude", "-p", ...(m ? ["--model", m] : [])],
  codex: (m) => ["codex", "exec", "--skip-git-repo-check", "-s", "read-only", ...(m ? ["-m", m] : [])],
};

/** CLI gagal dijalankan (belum terpasang, belum login, model ditolak): jangan di-retry, ganti provider. */
export class LlmCallError extends Error {
  constructor(message: string, readonly code?: string) {
    super(message);
  }
}

export const isHandoff =(p: Provider): p is HandoffProvider => p === "antigravity" || p === "manual";

/** Daftar provider berurutan dari flag/env; default ["opencode"]. */
export const resolveProviders = (flagValue?: string): Provider[] => {
  const raw = flagValue ?? process.env.LLM_PROVIDER ?? (process.env.LLM_CMD ? "custom" : "opencode");
  const list = raw.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  const valid = [...Object.keys(PRESETS), "custom", "antigravity", "manual"];
  for (const p of list) {
    if (!valid.includes(p)) throw new Error(`LLM_PROVIDER tidak dikenal: "${p}". Pilihan: ${valid.join(", ")}`);
  }
  return list as Provider[];
};

export const callLlm = async (prompt: string, provider: CliProvider, model?: string): Promise<string> => {
  const argv =
    provider === "custom"
      ? (process.env.LLM_CMD ?? "").split(/\s+/).filter(Boolean)
      : PRESETS[provider](model ?? process.env.LLM_MODEL);
  if (argv.length === 0) throw new Error('provider "custom" butuh env LLM_CMD, mis. LLM_CMD="gemini -p"');
  const [cmd, ...args] = argv;
  const pending = execFileP(cmd, [...args, prompt], {
    cwd: os.tmpdir(),
    maxBuffer: 16 * 1024 * 1024,
    timeout: 3 * 60 * 1000,
  });
  pending.child.stdin?.end(); // beberapa CLI (codex exec) menunggu stdin sampai ditutup
  try {
    return (await pending).stdout;
  } catch (e) {
    const err = e as NodeJS.ErrnoException & { stdout?: string; stderr?: string };
    const detail = `${err.stderr ?? ""}\n${err.stdout ?? ""}`.trim().split("\n").filter(Boolean).slice(-2).join(" | ");
    throw new LlmCallError(`${provider} gagal: ${detail || err.message.split("\n")[0]}`, err.code);
  }
};

/** Ambil objek JSON pertama dari keluaran LLM (buang pagar ``` bila ada). */
export const extractJson = (text: string): unknown => {
  const cleaned = text.replace(/```(?:json)?/g, "");
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start < 0 || end < start) throw new Error("Tidak ada objek JSON di keluaran LLM.");
  return JSON.parse(cleaned.slice(start, end + 1));
};
