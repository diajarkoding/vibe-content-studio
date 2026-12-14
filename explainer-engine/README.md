# explainer-engine

Mesin pembuat video berbasis **Remotion** untuk mengubah naskah dan data episode (`episode.json`) + rekaman suara (`vo/scene-NN.wav`) menjadi video MP4 siap upload (`9:16` atau `16:9`), lengkap dengan animasi visual, avatar narator dengan gerak mulut sesuai suara, dan subtitle otomatis.

Kalau kamu baru mulai dari nol atau ingin memandu AI membuat konten tanpa mengetik perintah manual satu per satu, ikuti panduan utama di [README.md](../README.md) lewat skill `/content-00-pipeline`. File ini merangkum cara memasang mesin dan daftar perintah terminal yang bisa disalin langsung saat butuh menjalankan prosesnya sendiri.

---

## 1. Instalasi Pertama Kali

Pastikan **Node.js (LTS)**, **Git**, dan **FFmpeg** sudah terpasang di komputer.

```bash
cd explainer-engine
npm install
npm run whisper:install
```

Penjelasan singkat:
- `npm install`: memasang Remotion (`4.0.546`), React, Zod, dan alat pendukungnya.
- `npm run whisper:install`: mengunduh `whisper.cpp` dan model lokal `medium` ke folder `whisper.cpp/` supaya subtitle dibuat di komputer sendiri secara gratis (tanpa biaya API).
- **Di macOS:** `cmake` dan `ffmpeg` biasanya dipasang lewat Homebrew (`brew install cmake ffmpeg`).
- **Di Windows PowerShell:** jika perintah `npm` diblokir oleh kebijakan PowerShell (`npm.ps1 cannot be loaded`), ganti `npm` menjadi `npm.cmd` dan `npx` menjadi `npx.cmd`. Pastikan juga Git symlink aktif (`git config --global core.symlinks true` sebelum clone) supaya folder `episodes/_shared` terbaca oleh Remotion.
- **Catatan RAM (16 GB):** jangan menjalankan model AI lokal berat bersamaan saat proses render video berlangsung. Ollama sengaja tidak dipasang di project ini.

---

## 2. Urutan Perintah Produksi (Dari Naskah ke Video MP4)

Ganti `<dir>` dengan nama folder episode di dalam `episodes/` (contoh: `pilot-recent-apps`), lalu jalankan perintah secara berurutan:

### Langkah 1 — Validasi `episode.json`
Memastikan struktur data adegan sudah sesuai aturan schema sebelum lanjut:
```bash
npm run ep:json -- <dir> --validate
npm run typecheck
```
*(Jika `episode.json` belum ada dan ingin dibuat otomatis dari `naskah.md` + `storyboard.md`, lihat bagian **Pilihan Model AI** di bawah.)*

### Langkah 2 — Masukkan & Rapikan Suara Narator (VO)
Menyamakan volume rekaman suara dari Google AI Studio, ElevenLabs, atau mikrofon ke standar `-14 LUFS` dan memotong hening berlebih:
```bash
npm run ep:vo -- <dir> --import <folder-file-audio> --trim-silence
```
*(Untuk tes durasi cepat tanpa suara final di macOS, tersedia `npm run ep:vo -- <dir> --engine say`, tetapi jangan dipakai untuk render tayang.)*

### Langkah 3 — Ekstrak Gerakan Mulut Avatar (`ep:lipsync`)
Membaca kenyaringan suara per frame untuk membuat `vo/amplitude.json`, agar bibir karakter `TalkingHead` bergerak sesuai suara asli:
```bash
npm run ep:lipsync -- <dir>
```

### Langkah 4 — Buat Subtitle Otomatis (`ep:captions`)
Mengubah rekaman suara menjadi file `captions.json` yang presisi per kata (wajib dijalankan sebelum mengecek preview):
```bash
npm run ep:captions -- <dir>
```

### Langkah 5 — Cek Preview & Batas Layar (QC)
Buka preview interaktif di browser:
```bash
npm run studio
```
Atau cetak beberapa foto frame kunci dengan garis batas aman layar aktif (`showSafeZone: true`) ke `out/<id>/qc/`:
```bash
npx remotion still <CompId> out/<id>/qc/cek-01.png --frame=30 --props='{"showSafeZone":true}'
```
*(Catatan: `<CompId>` adalah `id` episode dengan huruf pertama kapital, misalnya `pilot-recent-apps` menjadi `Pilot-recent-apps`, dan `_template` menjadi `Smoke`. Untuk melihat tampilan mode lain tanpa mengubah JSON, tambahkan `"layoutProfile":"full"` atau `"tiktok"` di dalam `--props`.)*

### Langkah 6 — Render Video MP4 Final
- **Render bawaan** (mengikuti `layoutProfile` di `episode.json`, default `multi`):
  ```bash
  npm run ep:render -- <dir> --format 9x16
  ```
  Hasil tersimpan di `out/<id>/<id>-9x16.mp4`.
- **Render mode layar penuh (`full`) atau platform spesifik (`ig-reels`, `fb-reels`, `tiktok`, `yt-shorts`):**
  ```bash
  npm run ep:render -- <dir> --format 9x16 --profile full
  npm run ep:render -- <dir> --format 9x16 --profile tiktok
  ```
  Hasil tersimpan di `out/<id>/<id>-9x16-<profile>.mp4`.
- **Render sekaligus 4 versi platform dari 1 episode:**
  ```bash
  npm run ep:render -- <dir> --format 9x16 --profile all-platforms
  ```
- **Render video lebar `16:9` (untuk YouTube reguler/kompilasi):**
  ```bash
  npm run ep:render -- <dir> --format 16x9
  ```

---

## 3. Mode Layar (`layoutProfile`) & Cara Ubah Skala Mode `full`

Satu file `episode.json` otomatis menyesuaikan posisi judul, gambar utama, subtitle, dan avatar narator sesuai profil layar yang dipilih:

| Profil | Kegunaan | Area Aman (`x`, `y`) |
| :--- | :--- | :--- |
| **`multi`** *(bawaan)* | 1 file aman untuk IG Reels, FB Reels, TikTok, dan YT Shorts sekaligus | `x: 65–940`, `y: 270–1250` |
| **`full`** | Layar penuh tanpa ruang tombol sosmed (web, portofolio, presentasi) | `x: 48–1032`, `y: 80–1840` |
| **`ig-reels`** | Khusus Instagram Reels | `x: 65–940`, `y: 270–1250` |
| **`fb-reels`** | Khusus Facebook Reels | `x: 65–940`, `y: 270–1240` |
| **`tiktok`** | Khusus TikTok (ruang bawah lebih lega) | `x: 60–920`, `y: 230–1380` |
| **`yt-shorts`** | Khusus YouTube Shorts (menghindari rel ikon kanan lebih lebar) | `x: 60–900`, `y: 260–1420` |

> **Cara mengubah skala visual mode `full`:** Di [src/theme/layoutProfiles.ts](src/theme/layoutProfiles.ts), profil `full` memakai `stageScaleBoost: 1.12` agar visual utama ikut membesar mengisi lebar layar penuh. Kalau suatu saat kamu ingin ukuran visual tetap sama persis dengan mode `multi` (hanya digeser ke tengah layar `540, 870`), ubah nilai `stageScaleBoost: 1.12` pada entri `full` menjadi `1.0`.

---

## 4. Tes Cepat (Smoke Test)

Untuk memastikan mesin video bekerja dengan baik menggunakan episode contoh `_template` (`Smoke`):

```bash
# Cek 1 gambar preview dengan overlay safe zone (bisa di Windows maupun macOS)
npx remotion still Smoke out/smoke/qc/verify-multi.png --frame=30 --props='{"layoutProfile":"multi","showSafeZone":true}'

# Atau render video lengkap (di macOS dengan perintah 'say' tersedia, atau setelah mengimpor audio VO)
npm run ep:vo -- _template --engine say
npm run ep:render -- _template
```

Hasil video render contoh akan keluar di `out/smoke/smoke-9x16.mp4`.

---

## 5. Pilihan Model AI (`ep:json`: Naskah → `episode.json`)

Jika ingin mengubah `naskah.md` + `storyboard.md` menjadi `episode.json` lewat terminal:

```bash
npm run ep:json -- <dir>                              # bawaan: opencode
LLM_PROVIDER=claude npm run ep:json -- <dir>          # pakai Claude CLI
npm run ep:json -- <dir> --provider codex --model <id>
npm run ep:json -- <dir> --provider opencode,claude   # cadangan berurutan
LLM_PROVIDER=custom LLM_CMD="gemini -p" npm run ep:json -- <dir>
npm run ep:json -- <dir> --provider antigravity       # simpan prompt ke file + clipboard
```

Provider yang belum login atau ditolak langsung dilewati ke provider berikutnya. Untuk `antigravity`, jalankan prompt dari file `ep-json.prompt.md` di IDE lalu validasi hasilnya dengan `npm run ep:json -- <dir> --validate`.

Aturan teknis lengkap bagi pengembang dan AI ada di [AGENTS.md](AGENTS.md).
