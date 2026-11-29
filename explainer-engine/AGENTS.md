# explainer-engine — aturan teknis engine

Engine Remotion "Konten sebagai Kode": satu `episode.json` per episode → video 9:16 (1080×1920, 30 fps) atau 16:9. Peta workflow & skill ada di [../AGENTS.md](../AGENTS.md).

## Aturan Teknis
- **Schema = kontrak.** `src/schema/episode.ts` (Zod) dipakai untuk prompt, validasi output AI, dan props Remotion. Jangan membuat scene di luar schema.
- **Timing dari audio.** Durasi scene = durasi WAV + padding (`src/timing.ts`). Jangan hardcode detik/frame di `episode.json`.
- **Pemisahan `vo` vs `ttsText`.** `ep:captions` memakai `scene.vo` (ejaan baku); `ep:vo` memakai `scene.ttsText ?? scene.vo`.
- **Aturan "3 episode".** Komponen scene/primitive baru hanya dibuat jika ≥ 3 episode membutuhkannya; sebelumnya susun dari scene yang ada.
- **Aset terpusat.** Semua aset reusable ada di `../assets/` (terhubung via symlink `episodes/_shared -> ../../assets`) dan tercatat di `../assets/catalog.json`. Pakai `nodeLabels` di `FlowDiagram` untuk label spesifik episode, jangan hardcode di `registry.tsx`.
- **Safe zone ketat** (`src/theme/tokens.ts`, sinkron dengan `brand/inti-brand.md`): `x 65–940`, `y 270–1250`; subtitle `y 1020–1200`.
- **Tambah episode:** buat `episodes/<dir>/` (`brief.md`, `naskah.md`, `tts-pack.md`, `storyboard.md`, `episode.json`), lalu daftarkan di `src/episodes.ts`.
- **LLM fleksibel:** `scripts/lib/llm.ts`. `LLM_PROVIDER` = `opencode` (default) | `claude` | `codex` | `custom` (+`LLM_CMD`) | `antigravity`/`manual`; bisa berantai `opencode,claude`. Jangan memasang Ollama kecuali diinstruksikan.
- Jangan menjalankan render dan tugas LLM berat bersamaan (16 GB unified memory).

## Perintah (Urutan Produksi: JSON → VO → Captions → QC → Render)
```bash
npm run typecheck
npm run ep:json     -- <dir> [--provider claude,codex] [--model X] [--validate]
npm run ep:vo       -- <dir> --import <folder-audio>   # normalisasi -14 LUFS (AI Studio/ElevenLabs/mic)
npm run ep:vo       -- <dir> --engine say              # draft timing sementara saja
npm run ep:captions -- <dir>                           # whisper.cpp → captions.json (WAJIB sebelum QC)
npx remotion still <CompId> out/<id>-qc.png --frame=15 # QC safe zone sebelum render penuh
npm run studio                                         # preview interaktif
npm run ep:render   -- <dir> [--format 9x16|16x9]
npm run whisper:install                                # sekali saja
```
Composition id = `id` episode dengan huruf awal kapital (`smoke` → `Smoke`; 16:9 = `Smoke-16x9`).
