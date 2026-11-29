# Content Creator — Peta & Aturan Workspace

Single Source of Truth produksi konten animasi teknologi faceless berbasis Remotion ("Konten sebagai Kode").

## Struktur Folder (Tanpa Duplikasi)
- `.agents/skills/` (di-symlink ke `.claude/skills/`): **satu-satunya** folder skill (orchestrator `/content-pipeline` + 6 skill tahap + skill eksternal Remotion/copywriting).
- `brand/`: Design System inti (`inti-brand.md`) dan 5 Modul Brand (`modul-1..5-*.md`). **Baca hanya modul yang dipakai episode**, jangan muat semua sekaligus.
- `research/`: Bank ide (`idea-bank.md`, `hp-gadget/`) dan panduan aksen (`aksen-sunda-vo.md`).
- `assets/`: Gudang aset reusable tunggal (`catalog.json`, `LICENSES.md`, `sfx/`, `music/`, `lottie/`, `hero/`), di-symlink ke `explainer-engine/episodes/_shared`.
- `publishing/`: Caption multi-platform (`captions/<ep>.md`) dan metrik retensi (`metrics.csv`).
- `explainer-engine/`: Engine Remotion dan ruang kerja per episode (`episodes/<dir>/`). Aturan teknis engine ada di [explainer-engine/AGENTS.md](explainer-engine/AGENTS.md).

## Alur 6 Tahap & Penggunaan Dokumen (Hemat Token)
1. **Ide Konten** (`/content-ideation`): pilih topik + Modul Brand (1–5) + 1 analogi + preset aksen → `episodes/<dir>/brief.md`.
2. **Naskah, Hooks & TTS Pack** (`/script-tts-id`): baca 1 modul brand + humor → hasilkan `naskah.md` (`vo` baku bersih) & `tts-pack.md` (English style prompt + dialog ID/aksen untuk Google AI Studio & ElevenLabs).
   - **Tahap 2b (VO)**: generate/rekam audio → normalisasi `-14 LUFS` ke `vo/scene-NN.wav` via `npm run ep:vo -- <dir> --import <folder>`.
3. **Storyboard** (`/motion-storyboard`): cek `assets/catalog.json`, rencanakan kamera/safe zone/audio cue, cek aturan 3 episode → `storyboard.md`.
4. **Reusable Assets** (`/reusable-assets`): hanya bila ada `[ASSET GAP]` di `storyboard.md`; daftarkan ke `assets/catalog.json` & `assets/LICENSES.md`.
5. **Audio Anti-AI** (`/audio-curation-anti-ai`): kurasi BGM & Foley organik/taktil sesuai modul (anti musik pasaran & AI slop), patuhi batas maks SFX humor.
6. **Pembuatan Konten** (`/content-production`): `episode.json` (`--validate`) → **`ep:captions`** → **Still-Frame / Studio QC** → `ep:render` → `publishing/captions/<dir>.md`.

## Guardrail Inti
- **Safe zone ketat (9:16):** `x 65–940`, `y 270–1250`; subtitle di `y 1020–1200`. Tanpa logo/intro di 3 detik pertama.
- **Pemisahan `vo` vs `ttsText`:** `vo` wajib ejaan baku bersih untuk `captions.json`; jeda/tag/ejaan fonetik hanya di `ttsText`.
- **Hardware M2 (16 GB):** jangan jalankan LLM lokal berat bersamaan dengan `remotion render`. **Jangan memasang Ollama** kecuali diinstruksikan eksplisit.
