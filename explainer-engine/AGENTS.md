# explainer-engine — aturan teknis engine

Engine Remotion "Konten sebagai Kode": satu `episode.json` per episode → video 9:16 (1080×1920, 30 fps) atau 16:9. Peta workflow & skill ada di [../AGENTS.md](../AGENTS.md).

## Aturan Teknis
- **Schema = kontrak.** `src/schema/episode.ts` (Zod) dipakai untuk prompt, validasi output AI, dan props Remotion. Jangan membuat scene di luar schema.
- **Timing dari audio.** Durasi scene = durasi WAV + padding (`src/timing.ts`). Jangan hardcode detik/frame di `episode.json`.
- **Pemisahan `vo` vs `ttsText`.** `ep:captions` memakai `scene.vo` (ejaan baku); `ep:vo` memakai `scene.ttsText ?? scene.vo`.
- **Aturan "3 episode".** Komponen scene/primitive baru hanya dibuat jika ≥ 3 episode membutuhkannya; sebelumnya susun dari scene yang ada.
- **Aset terpusat.** Semua aset reusable ada di `../assets/` (terhubung via symlink `episodes/_shared -> ../../assets`) dan tercatat di `../assets/catalog.json`. Pakai `nodeLabels` di `FlowDiagram` untuk label spesifik episode, jangan hardcode di `registry.tsx`.
- **Safe zone & 3 mode layout** (`src/theme/layoutProfiles.ts` → `LayoutContext`, `useLayoutProfile()`; `tokens.ts` mengekspos `safeZone`/`zones` default `multi` untuk backward-compatibility):
  - `multi` *(default)*: safe zone atas-bawah (`y 270–1250`) + margin napas kiri-kanan `60 px` (`x 60–1020`, lebar `960`), pusat `540, 790`, tanpa potongan rel samping.
  - `full` *(tanpa safe zone)*: `x 48–1032`, `y 80–1840`, pusat `540, 870`, `stageScaleBoost: 1.12` (ubah ke `1.0` di `layoutProfiles.ts` bila ingin ukuran visual sama dengan `multi`), tanpa gradien gelap bawah.
  - Per platform (`ig-reels`, `fb-reels`, `tiktok`, `yt-shorts`): safe zone atas-bawah masing-masing platform dengan margin kiri-kanan simetris `60 px` (`x 60–1020`, pusat `540`); `1 episode.json` bisa langsung dirender ke profil mana saja via `--profile`.
  - `Headline`: chip stabil di `zones.headline.chip.top` tanpa *layout shift* menyusut di tengah scene (`mode="hero"` hanya untuk `OutroLoop`); `Analogy` dan `OutroLoop` mendukung `onScreen` agar ritme header konsisten.
  - Visual utama dibungkus `VisualFrame` (`primitives/Stage.tsx`): pusat di `zones.stage` profil aktif, skala `fit * profile.stageScaleBoost`. Konstanta `FIT` ada per varian di tiap scene; label mikro `≥ 22–26 px`, state visual harus sinkron dengan angka & narasi VO.
  - Caption (`primitives/Captions.tsx` + `captionPages.ts`): satu baris, maks **3 kata / 20 karakter**, DP word alignment (`ep:captions`), pecah di tanda baca & jeda > 150 ms, `zones.caption`, highlight `colors.accent`.
  - `SundaBackdrop` (`primitives/SundaBackdrop.tsx`): 5 latar Sunda-Tech (`bg-01..05`) + `dots` default via `episode.background` / `scene.background`. Varian `ornamen-wireframe` merender overlay RGBA transparan (`opacity: 0.92`) **di depan** dot-grid `#E6E2D8`.
  - `TalkingHead` & `DynamicNarrator` (`primitives/TalkingHead.tsx` + `Episode.tsx`): `y` default mengikuti `profile.narrator.y` (`1350` di `multi`), jangkar X simetris mengikuti `profile.narrator` & `safeZone.railRight`, glide `Easing.inOut(Easing.cubic)` (`24–30 frame`, jeda `3 frame`, *banking* `±3,2°`), dukung `NarratorCue.moveTo`, `glanceWindow`, `bubbleWindow`, kedip kelopak kulit `#B67437`, serta lip-sync RMS nyata dari `vo/amplitude.json` (`ep:lipsync`).
  - `SafeZoneOverlay` (`primitives/SafeZoneOverlay.tsx`): aktifkan via `--props='{"showSafeZone":true}'` saat `remotion still` QC atau preview di Studio.
  - `Backdrop` menambahkan gradien gelap sesuai `zones.ambient` (dinonaktifkan otomatis pada mode `full`).
- **Tambah episode:** buat `episodes/<dir>/` (`brief.md`, `naskah.md`, `tts-pack.md`, `storyboard.md`, `episode.json`), lalu daftarkan di `src/episodes.ts`.
- **LLM fleksibel:** `scripts/lib/llm.ts`. `LLM_PROVIDER` = `opencode` (default) | `claude` | `codex` | `custom` (+`LLM_CMD`) | `antigravity`/`manual`; bisa berantai `opencode,claude`. Jangan memasang Ollama kecuali diinstruksikan.
- Jangan menjalankan render dan tugas LLM berat bersamaan (16 GB unified memory).

## Perintah (Urutan Produksi: JSON → VO → Lip-Sync → Captions → QC → Render)
```bash
npm run typecheck
npm run ep:json     -- <dir> [--provider claude,codex] [--model X] [--validate]
npm run ep:vo       -- <dir> --import <folder-audio> --trim-silence  # normalisasi -14 LUFS + alimiter -1.0 dBFS
npm run ep:vo       -- <dir> --engine say                            # draft timing sementara saja
npm run ep:lipsync  -- <dir>                                         # ekstrak RMS 30 fps → vo/amplitude.json
npm run ep:captions -- <dir>                                         # whisper.cpp + DP align → captions.json (WAJIB sebelum QC)
npx remotion still <CompId> out/<id>/qc/<nama>.png --frame=15 --props='{"showSafeZone":true}'  # QC zona layar
npm run studio                                                                           # preview interaktif
npm run ep:render   -- <dir> [--format 9x16|16x9] [--profile multi|full|ig-reels|fb-reels|tiktok|yt-shorts|all-platforms]
npm run whisper:install                                              # sekali saja
```
Composition id = `id` episode dengan huruf awal kapital (`smoke` → `Smoke`; 16:9 = `Smoke-16x9`).
