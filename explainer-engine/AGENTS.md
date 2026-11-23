# explainer-engine — aturan untuk agent

Engine Remotion "Konten sebagai Kode": satu `episode.json` per episode → video 9:16 (1080×1920, 30 fps). Rujukan lengkap: `../docs/Blueprint Konten Animasi Teknologi — Strategi & Workflow Produksi Solo (M2).md` (Bagian E).

## Aturan
- **Schema = kontrak.** `src/schema/episode.ts` (Zod) dipakai untuk prompt, validasi output AI, dan props Remotion. Jangan membuat scene di luar schema.
- **Timing dari audio.** Durasi scene = durasi WAV + padding (`src/timing.ts`). Jangan hardcode detik/frame di `episode.json`.
- **Aturan "3 episode".** Komponen scene/primitive baru hanya dibuat jika ≥ 3 episode membutuhkannya; sebelumnya susun dari scene yang ada.
- **Warna = makna** (`src/theme/tokens.ts`): biru = data, oranye = pengguna, merah = error. Satu pustaka ikon (lucide-react), satu font, satu ketebalan garis.
- **Safe zone:** teks penting di tengah ±900×1400; subtitle y 1050–1200.
- **Tambah episode:** buat `episodes/<dir>/{naskah.md,episode.json}`, lalu daftarkan di `src/episodes.ts`.
- **LLM fleksibel:** `scripts/lib/llm.ts`. `LLM_PROVIDER` = `opencode` (default) | `claude` | `codex` | `custom` (+`LLM_CMD`) | `antigravity`/`manual` (handoff, bukan headless); bisa berantai `opencode,claude` (fallback). `LLM_MODEL` opsional. **Jangan memasang atau memakai Ollama** kecuali pemilik repo menginstruksikan.
- Jangan menjalankan render dan tugas LLM berat bersamaan (16 GB unified memory).

## Perintah
```
npm run studio                          # preview
npm run typecheck
npm run ep:json     -- <dir> [--provider claude,codex] [--model X] [--validate]
npm run ep:vo       -- <dir>            # VO per scene (say Damayanti | chirp3-hd stub)
npm run ep:captions -- <dir>            # whisper.cpp → captions.json (butuh whisper:install)
npm run ep:render   -- <dir> [--format 9x16|16x9]
npm run whisper:install                 # sekali saja
```
Composition id = `id` episode dengan huruf awal kapital (`smoke` → `Smoke`; 16:9 = `Smoke-16x9`).
