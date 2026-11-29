# Content Creator — Peta & Aturan Workspace

Single Source of Truth produksi konten animasi teknologi faceless berbasis Remotion ("Konten sebagai Kode").

## Struktur Folder (Tanpa Duplikasi)
- `.agents/skills/` (di-symlink ke `.claude/skills/`): **satu-satunya** folder skill (orchestrator `/content-pipeline` + 6 skill tahap + skill eksternal Remotion/copywriting).
- `brand/`: Design System inti (`inti-brand.md`) dan 5 Modul Brand (`modul-1..5-*.md`). **Baca hanya modul yang dipakai episode**, jangan muat semua sekaligus.
- `research/`: Bank ide (`idea-bank.md`, `hp-gadget/`) dan panduan aksen (`aksen-sunda-vo.md`).
- `assets/`: Gudang aset reusable tunggal (`catalog.json`, `LICENSES.md`, `backgrounds/`, `hero/`, `sfx/`, `music/`, `lottie/`), di-symlink ke `explainer-engine/episodes/_shared`.
- `publishing/`: Caption multi-platform (`captions/<ep>.md`) dan metrik retensi (`metrics.csv`).
- `explainer-engine/`: Engine Remotion dan ruang kerja per episode (`episodes/<dir>/`). Aturan teknis engine ada di [explainer-engine/AGENTS.md](explainer-engine/AGENTS.md).

## Alur 6 Tahap & Penggunaan Dokumen (Hemat Token)
1. **Ide Konten** (`/content-ideation`): pilih topik + Modul Brand (1–5) + 1 analogi + preset aksen → `episodes/<dir>/brief.md`.
2. **Naskah, Hooks & TTS Pack** (`/script-tts-id`): baca 1 modul brand + humor → hasilkan `naskah.md` (`vo` baku bersih) & `tts-pack.md` (English style prompt + dialog ID/aksen untuk Google AI Studio & ElevenLabs).
   - **Tahap 2b (VO)**: generate/rekam audio → normalisasi `-14 LUFS` (True Peak `≤ -1,0 dBFS`) ke `vo/scene-NN.wav` via `npm run ep:vo -- <dir> --import <folder> --trim-silence`.
3. **Storyboard** (`/motion-storyboard`): cek `assets/catalog.json` (termasuk `backgrounds[]` Sunda-Tech & `narratorCue`), rencanakan kamera/safe zone/audio cue/perpindahan TalkingHead kontekstual, cek aturan 3 episode → `storyboard.md`.
4. **Reusable Assets** (`/reusable-assets`): hanya bila ada `[ASSET GAP]` di `storyboard.md`; daftarkan ke `assets/catalog.json` & `assets/LICENSES.md`.
5. **Audio Anti-AI** (`/audio-curation-anti-ai`): kurasi BGM & Foley organik/taktil sesuai modul (anti musik pasaran & AI slop; default Modul 1: `edukasi-lofi-kalimba-98bpm.wav`), patuhi batas maks SFX humor.
6. **Pembuatan Konten** (`/content-production`): `episode.json` (`--validate`) → **`ep:lipsync`** (`vo/amplitude.json`) → **`ep:captions`** (DP alignment) → **Still-Frame / Studio QC** (`out/<id>/qc/`) → `ep:render` (`out/<id>/<id>-9x16.mp4`) → `publishing/captions/<dir>.md`.

## Guardrail Inti
- **Safe zone ketat (9:16):** `x 65–940`, `y 270–1250` (batas bawah tetap karena Reels menutup mulai y 1250). Pemetaan zona (`zones` di `tokens.ts`, rincian di `brand/inti-brand.md`): headline chip stabil di `y ≈ 282` tanpa *layout shift* mengecil (`mode="hero"` hanya di `OutroLoop`), visual utama berpusat di `y ≈ 790` (`y 430–1120`), caption satu baris maks 3 kata / 20 karakter di `y 1130–1245`, `x ≤ 920` untuk `y ≥ 800`. Highlight caption = stabilo kuning `accent`, oranye khusus makna RAM/pengguna. Tanpa logo/intro di 3 detik pertama.
- **TalkingHead pendamping (`y = 1350`, `size = 164`):** pengecualian non-informasional di area ambient bawah (~105 px di bawah caption), jangkar X simetris aman `left 185 / center 420 / right 655` (aman dari rail kanan `920`), lip-sync RMS nyata (`vo/amplitude.json`), kontak mata dominan `front`, gerak kontekstual halus (`Easing.inOut(Easing.cubic)` + `moveTo` opsional tengah-scene).
- **Pemisahan `vo` vs `ttsText`:** `vo` memakai bahasa lisan santai yang ramah lidah (bukan bahasa buku kaku `me-kan-nya`) dengan ejaan bersih untuk `captions.json`; jeda, tag vokal, dan ejaan fonetik (`hape`, `batre`, `si-pi-yu`) hanya di `ttsText`.
- **Hardware M2 (16 GB):** jangan jalankan LLM lokal berat bersamaan dengan `remotion render`. **Jangan memasang Ollama** kecuali diinstruksikan eksplisit.
