# Vibe Content Studio

Studio produksi video explainer teknologi pendek (format vertikal `9:16` dan kompilasi `16:9`) berbahasa Indonesia. Kamu cukup membawa topik atau ide video, lalu AI membantu menyusun brief, naskah, storyboard, subtitle, hingga merender video MP4 siap upload tanpa perlu mengedit timeline video secara manual atau memahami kode pemrograman yang rumit.

---

## 1. Persiapan Awal (Cukup Sekali)

Sebelum mulai, pastikan tiga aplikasi gratis ini sudah terpasang di komputermu:

1. **Node.js (versi LTS)** — untuk menjalankan mesin video.
2. **Git** — untuk mengelola folder project.
3. **FFmpeg** — untuk merapikan volume suara narator dan menggabungkan audio/video.

Lalu pasang kebutuhan mesin video:

```bash
cd explainer-engine
npm install
```

### Catatan Khusus Pengguna Windows
- **Jika muncul error `npm.ps1 cannot be loaded` di PowerShell:** ganti kata `npm` dengan `npm.cmd` dan `npx` dengan `npx.cmd` (contoh: `npm.cmd install`).
- **Agar gambar dan ikon bersama (`_shared`) terbaca sebagai folder:** aktifkan symlink Git sebelum melakukan `git clone`:
  ```bash
  git config --global core.symlinks true
  ```

Setelah selesai, buka folder utama project ini di **Antigravity** atau **Claude Code**. Kedua asisten AI tersebut otomatis membaca aturan kerja di [AGENTS.md](AGENTS.md) dan [CLAUDE.md](CLAUDE.md).

---

## 2. Dua Cara Membuat Konten dengan Skill AI

Kamu bebas memilih cara yang paling nyaman: **Cara A (langsung jadi dari nol sampai selesai)** atau **Cara B (bertahap satu per satu)** jika ingin mengecek hasil di tiap langkah.

### Cara A — Langsung Jadi (End-to-End) pakai `/content-00-pipeline`

Pilih cara ini kalau kamu ingin AI memandu seluruh alur dari awal sampai video siap tayang, atau saat ingin melanjutkan episode yang sempat terhenti.

Contoh perintah yang tinggal kamu salin dan tempel ke chat AI:

- **Mulai dari topik bebas:**
  ```text
  Pakai /content-00-pipeline, buatkan episode baru tentang kenapa HP cepat panas saat dicas. Target untuk semua platform sosmed.
  ```
- **Pilih topik dari bank ide yang sudah ada:**
  ```text
  Pakai /content-00-pipeline, pilih 1 ide dari research/roadmap-2026.md dan mulai dari Tahap 1.
  ```
- **Lanjutkan episode yang belum selesai:**
  ```text
  Pakai /content-00-pipeline, lanjutkan produksi episode pilot-recent-apps sampai render selesai.
  ```

> **Catatan Tahap Suara (VO):** Saat naskah selesai, AI akan menyiapkan file `tts-pack.md` berisi teks dan panduan gaya bicara. Kamu tinggal membuat rekaman suaranya (pakai Google AI Studio, ElevenLabs, atau mikrofon sendiri), simpan file `.wav`/`.mp3`-nya ke satu folder, lalu beri tahu AI agar diproses ke Tahap 3–6.

---

### Cara B — Bertahap Satu per Satu (`/content-01` s.d. `/content-06`)

Pilih cara ini kalau kamu ingin meninjau, mengedit, atau menyetujui hasil di setiap tahap sebelum lanjut ke tahap berikutnya.

| Tahap | Skill yang Dipanggil | Tugasmu / Contoh Perintah ke AI | Skill Pendamping (Otomatis) | Hasil File |
| :---: | :--- | :--- | :--- | :--- |
| **1** | `/content-01-ideation` | Pilih topik, modul brand, dan target layar.<br>*Contoh:* `"Pakai /content-01-ideation, buat brief untuk topik kenapa baterai cepat drop di sinyal jelek."` | `/humanizer` | `explainer-engine/episodes/<dir>/brief.md` |
| **2** | `/content-02-script` | Susun 3 pilihan kalimat pembuka (hook), naskah bersih, dan panduan suara TTS.<br>*Contoh:* `"Pakai /content-02-script dari brief.md episode ini."` | `/humanizer` | `naskah.md` & `tts-pack.md` |
| **2b** | *(Tanpa skill — buat suara VO)* | Buat/rekam suara narator dari `tts-pack.md`, lalu rapikan volumenya ke `-14 LUFS` dengan `ep:vo` (lihat [explainer-engine/README.md](explainer-engine/README.md)). | — | `vo/scene-NN.wav` |
| **3** | `/content-03-storyboard` | Susun rencana adegan, gerak kamera, posisi avatar, dan cek batas aman layar.<br>*Contoh:* `"Pakai /content-03-storyboard untuk menyusun storyboard.md."` | `/humanizer` (teks layar) | `storyboard.md` |
| **4** | `/content-04-assets` | *Hanya dijalankan jika di `storyboard.md` ada catatan aset baru (`[ASSET GAP]`).*<br>*Contoh:* `"Pakai /content-04-assets untuk melengkapi aset yang kurang."` | `/remotion-best-practices` *(jika buat komponen baru)* | `assets/catalog.json`, `assets/LICENSES.md` |
| **5** | `/content-05-audio` | Pilih musik latar dan efek suara taktil yang sesuai modul.<br>*Contoh:* `"Pakai /content-05-audio untuk menentukan BGM dan SFX episode ini."` | — | Cue audio + `assets/LICENSES.md` |
| **6** | `/content-06-production` | Ubah ke `episode.json`, buat lip-sync, buat subtitle otomatis, cek gambar preview, render video MP4, dan tulis caption sosmed.<br>*Contoh:* `"Pakai /content-06-production untuk finalisasi dan render episode ini."` | `/humanizer` (caption & CTA), `/remotion-*` *(saat debug)* | `episode.json`, `captions.json`, `out/<id>/<id>-9x16*.mp4`, `publishing/captions/<dir>.md` |

Semua tulisan yang dibaca manusia—mulai dari `brief.md`, `naskah.md`, dialog di `tts-pack.md`, teks di layar, hingga caption publikasi—otomatis melewati skill **`/humanizer`** supaya bahasanya tetap alami dan bebas pola kalimat kaku khas AI.

---

## 3. Memilih Mode Layar (`Layout Profile`)

Saat memberi perintah ke AI di Tahap 1, sebutkan target tayangnya supaya teks dan gambar tidak tertutup tombol Like, Comment, atau deskripsi aplikasi:

- **Semua platform sekaligus (`multi`, bawaan):** dipakai otomatis kalau kamu tidak menyebut platform khusus. Aman untuk upload satu file yang sama ke TikTok, Instagram Reels, Facebook Reels, dan YouTube Shorts.
- **Layar penuh (`full`):** sebut `"tanpa safe zone"` atau `"full layar"` bila video dipakai untuk portofolio, embed website, presentasi, atau bahan edit lanjutan.
- **Khusus 1 platform (`ig-reels`, `fb-reels`, `tiktok`, `yt-shorts`):** sebut nama platformnya jika ingin memanfaatkan ruang layar platform tersebut semaksimal mungkin.
- **Beda file untuk tiap platform:** tulis di prompt atau jalankan render dengan `--profile all-platforms` untuk mengekspor 4 versi terpisah dari satu naskah yang sama.

Rincian ukuran koordinat tiap mode ada di [brand/inti-brand.md](brand/inti-brand.md) dan [explainer-engine/src/theme/layoutProfiles.ts](explainer-engine/src/theme/layoutProfiles.ts).

---

## 4. Peta Folder Sederhana

| Folder | Isi & Kegunaan |
| :--- | :--- |
| [research/](research/roadmap-2026.md) | Daftar ide konten ([idea-bank.md](research/idea-bank.md), [roadmap-2026.md](research/roadmap-2026.md)) dan panduan aksen suara ([aksen-sunda-vo.md](research/aksen-sunda-vo.md)). |
| [brand/](brand/README.md) | Aturan warna, huruf, subtitle, dan 5 modul gaya konten (`modul-1..5`). |
| [assets/](assets/catalog.json) | Gudang bersama gambar latar, karakter avatar, musik, efek suara, dan catatan lisensi ([LICENSES.md](assets/LICENSES.md)). |
| [explainer-engine/](explainer-engine/README.md) | Mesin pembuat video dan folder kerja per episode (`episodes/<nama-episode>/`). |
| [publishing/](publishing/README.md) | Kumpulan caption siap upload (`captions/`) dan catatan performa video (`metrics.csv`). |
| [business/](business/README.md) | Materi penawaran jasa, media kit, dan rencana monetisasi. |
| `.agents/skills/`, `.claude/skills/` | Kumpulan instruksi skill AI: tautan lokal ke repo pusat `diajarkoding/skills` (tidak ter-track; dibuat oleh `sync up` di repo pusat). |

---

## 5. Skill Bisnis & Monetisasi (Terpisah dari Video Episode)

Selain skill produksi video (`content-00..06`), repo ini punya klaster skill khusus untuk mengembangkan sisi bisnis dan pemasaran di folder [business/](business/README.md):

- **`/product-marketing`**: memperbarui dokumen konteks utama brand di [.agents/product-marketing.md](.agents/product-marketing.md).
- **`/pricing`**: menyusun paket harga jasa pembuatan video atau produk digital (`business/paket-jasa.md`).
- **`/launch`**: merancang rencana peluncuran produk, jasa, atau seri baru.
- **`/social`**: menyusun strategi distribusi dan kalender konten lintas platform (termasuk LinkedIn).
- **`/copywriting`**: menulis teks halaman website atau landing page penawaran.

> Skill klaster bisnis ini khusus untuk penawaran jasa, pertumbuhan akun, dan website—naskah serta caption video episode tetap ditangani oleh `/content-02-script` dan `/content-06-production`.

---

## 6. Tanya Jawab Singkat (FAQ)

- **Apakah saya harus bisa coding?**
  Tidak perlu. Kamu cukup memberi topik, memilih opsi hook/ide, membuat atau merekam audio suara narator, dan memeriksa hasil preview video bersama AI.
- **Suara narator (VO) dibuat di mana?**
  Kamu bisa memakai Google AI Studio (Gemini TTS), ElevenLabs, atau rekaman mikrofon biasa. Panduan teks dan pengaturannya sudah disiapkan di `tts-pack.md` pada Tahap 2.
- **Kenapa gambar tidak muncul saat render di Windows?**
  Pastikan kamu mengaktifkan `git config --global core.symlinks true` sebelum clone, karena folder `explainer-engine/episodes/_shared` terhubung ke `assets/` lewat symlink.
- **Di mana melihat panduan lengkap perintah terminal mesin video?**
  Buka [explainer-engine/README.md](explainer-engine/README.md) untuk daftar perintah langkah demi langkah yang siap disalin.
