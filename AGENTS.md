# Content Creator — Peta & Aturan Workspace

Single Source of Truth produksi konten animasi teknologi faceless berbasis Remotion ("Konten sebagai Kode").

## Struktur Folder (Tanpa Duplikasi)
- `.claude/skills/` dan `.agents/skills/`: **satu-satunya** folder skill. Isinya tautan lokal (tidak ter-track git) ke repo pusat `diajarkoding/skills` (`projects/vibe-content-studio/` dan `third-party/`); sumbernya ada di repo pusat, bukan di repo ini. Tautan dibuat oleh `sync up` dari repo pusat (lihat `docs/setup.md` di sana). Terbagi dalam dua klaster:
  - **Produksi Video:** `/content-00-pipeline` + 6 skill tahap `/content-01-ideation`..`/content-06-production` + `/humanizer` + referensi teknis `/remotion-best-practices` & `/remotion-captions`.
  - **Bisnis & Monetisasi (`business/`, growth, landing page):** `/product-marketing` (konteks bersama `.agents/product-marketing.md`), `/pricing`, `/launch`, `/social`, `/copywriting`.
- `brand/`: Design System inti (`inti-brand.md`) dan 5 Modul Brand (`modul-1..5-*.md`). **Baca hanya modul yang dipakai episode**, jangan muat semua sekaligus.
- `research/`: Bank ide (`idea-bank.md`, `hp-gadget/`) dan panduan aksen (`aksen-sunda-vo.md`).
- `assets/`: Gudang aset reusable tunggal (`catalog.json`, `LICENSES.md`, `backgrounds/`, `hero/`, `sfx/`, `music/`, `lottie/`), di-symlink ke `explainer-engine/episodes/_shared`.
- `publishing/`: Caption multi-platform (`captions/<ep>.md`) dan metrik retensi (`metrics.csv`).
- `explainer-engine/`: Engine Remotion dan ruang kerja per episode (`episodes/<dir>/`). Aturan teknis engine ada di [explainer-engine/AGENTS.md](explainer-engine/AGENTS.md).

## Alur 6 Tahap & Penggunaan Dokumen (Hemat Token)
1. **Ide Konten** (`/content-01-ideation` + `/humanizer`): pilih topik + Modul Brand (1–5) + `Layout Profile` + 1 analogi + preset aksen → `episodes/<dir>/brief.md` (prosa lolos `/humanizer`).
2. **Naskah, Hooks & TTS Pack** (`/content-02-script` + `/humanizer`): baca 1 modul brand + humor → hasilkan `naskah.md` (`vo` baku bersih) & `tts-pack.md` (English style prompt + dialog ID/aksen untuk Google AI Studio & ElevenLabs) setelah lolos `/humanizer`.
   - **Tahap 2b (VO)**: generate/rekam audio → normalisasi `-14 LUFS` (True Peak `≤ -1,0 dBFS`) ke `vo/scene-NN.wav` via `npm run ep:vo -- <dir> --import <folder> --trim-silence`.
3. **Storyboard** (`/content-03-storyboard` + `/humanizer` untuk teks `onScreen`/prosa): cek `assets/catalog.json` (termasuk `backgrounds[]` Sunda-Tech & `narratorCue`), rencanakan kamera/safe zone/audio cue/perpindahan TalkingHead kontekstual, cek aturan 3 episode → `storyboard.md`.
4. **Reusable Assets** (`/content-04-assets`, opsional `/remotion-best-practices`): hanya bila ada `[ASSET GAP]` di `storyboard.md`; daftarkan ke `assets/catalog.json` & `assets/LICENSES.md`.
5. **Audio Anti-AI** (`/content-05-audio`): kurasi BGM & Foley organik/taktil sesuai modul (anti musik pasaran & AI slop; default Modul 1: `edukasi-lofi-kalimba-98bpm.wav`), patuhi batas maks SFX humor.
6. **Pembuatan Konten** (`/content-06-production` + `/humanizer` untuk caption publikasi, `/remotion-*` saat debug): `episode.json` (`--validate`) → **`ep:lipsync`** (`vo/amplitude.json`) → **`ep:captions`** (DP alignment) → **Still-Frame / Studio QC** (`out/<id>/qc/`) → `ep:render` (`out/<id>/<id>-9x16.mp4`) → `publishing/captions/<dir>.md`.

## Guardrail Inti
- **Prioritas Skill (Anti-Tabrakan):**
  - Permintaan membuat atau melanjutkan video **selalu** masuk lewat `/content-00-pipeline` (atau `/content-01..06` untuk 1 tahap spesifik), bukan lewat `/remotion-best-practices` atau `/remotion-captions`.
  - `/remotion-best-practices` dan `/remotion-captions` hanya referensi teknis pasif di Tahap 4/6 (saat membuat primitive TSX baru sesuai aturan 3 episode atau debugging render/caption) dan **tidak boleh** meng-override `episode.json`, `Captions.tsx`/`ep:captions`, atau `brand/inti-brand.md`.
  - **Klaster Bisnis & Monetisasi** (`/product-marketing`, `/pricing`, `/launch`, `/social`, `/copywriting`) khusus untuk `business/` (`media-kit.md`, `paket-jasa.md`), strategi rilis/distribusi, dan halaman web/landing page — **tidak boleh** menggantikan `/content-02-script` atau `/content-06-production` saat membuat naskah maupun caption video episode.
- **Wajib `/humanizer` (Anti-Robot, Embedded Mode):** setiap output berbentuk dokumen dan seluruh kata/kalimat untuk pembaca atau penonton (`brief.md`, `naskah.md`, dialog `tts-pack.md`/`ttsText`, teks `onScreen`/CTA/bubble, `publishing/captions/<dir>.md`, maupun dokumen markdown lain) **wajib** diproses dengan skill `/humanizer` (`.agents/skills/humanizer/SKILL.md`, Embedded Mode) sebelum difinalkan. Hapus pola AI (*bukan X tapi Y*, penutup dramatis satu baris, triad paksaan, frasa sok dalam, bahasa buku kaku), sambil tetap menjaga keutuhan fakta, angka, URL sumber, metadata terstruktur, ID aset/scene, dan tag TTS valid (`<short pause>`, `[chuckle]`, ejaan fonetik `ttsText`).
- **3 Mode Layout (`layoutProfile` di `explainer-engine/src/theme/layoutProfiles.ts`):**
  - `multi` *(default)*: safe zone atas-bawah lintas platform (`y 270–1250`) dengan margin napas kiri-kanan simetris `60 px` (`x 60–1020`, lebar `960`, pusat `540, 790`, tanpa rel samping), dipakai bila user tidak menyebut platform khusus atau upload serentak ke IG/FB/TikTok/YT Shorts.
  - `full`: tanpa safe zone sosmed (`x 48–1032`, `y 80–1840`, pusat `540, 870`, `stageScaleBoost: 1.12`, tanpa gradien gelap bawah) — dipakai untuk master clean, portofolio, embed web, atau presentasi.
  - Per platform (`ig-reels` | `fb-reels` | `tiktok` | `yt-shorts`): safe zone atas-bawah sesuai masing-masing platform dengan margin kiri-kanan simetris `60 px` (`x 60–1020`, pusat `540`), dipakai bila user menarget 1 platform spesifik atau merender versi terpisah (`npm run ep:render -- <dir> --profile all-platforms`).
  - **Aturan routing agent:** kunci field `Layout Profile` di `brief.md` (Stage 1) → salin ke `storyboard.md` (Stage 3) → simpan di `episode.json` (`layoutProfile`, Stage 6). Jangan pernah mencampur koordinat antar-mode.
- **Pemetaan zona default (`multi`, rincian semua profil di `brand/inti-brand.md`):** headline chip stabil di `y ≈ 282` tanpa *layout shift* mengecil (`mode="hero"` hanya di `OutroLoop`), visual utama berpusat simetris di `540, 790` (`x 60–1020`, `y 430–1120`), caption satu baris maks 3 kata / 20 karakter di `y 1130–1245`. Highlight caption = stabilo kuning `accent`, oranye khusus makna RAM/pengguna. Tanpa logo/intro di 3 detik pertama.
- **TalkingHead pendamping (`size = 164`, default `y = 1350` di `multi`):** posisi otomatis mengikuti `profile.narrator` (`left 160 / center 458 / right 756`), lip-sync RMS nyata (`vo/amplitude.json`), kontak mata dominan `front`, gerak kontekstual halus (`Easing.inOut(Easing.cubic)` + `moveTo` opsional tengah-scene). Di `multi` (`y > 1250`) bersifat non-informasional; di `ig-reels`/`fb-reels` hindari posisi `left` bila overlay username aktif.
- **Pemisahan `vo` vs `ttsText`:** `vo` memakai bahasa lisan santai yang ramah lidah (bukan bahasa buku kaku `me-kan-nya`) dengan ejaan bersih untuk `captions.json`; jeda, tag vokal, dan ejaan fonetik (`hape`, `batre`, `si-pi-yu`) hanya di `ttsText`.
- **Hardware M2 (16 GB):** jangan jalankan LLM lokal berat bersamaan dengan `remotion render`. **Jangan memasang Ollama** kecuali diinstruksikan eksplisit.
