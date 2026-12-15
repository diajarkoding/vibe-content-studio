# Bedah Storyboard, Video AI & Arsitektur Pipeline Hybrid Hemat Token

Studi kasus bedah teknis atas aset prototipe:
- **Storyboard 6-Panel:** [`../assets/story-board/mang-ujang-meledak.png`](../assets/story-board/mang-ujang-meledak.png) (`1.205.317` byte)
- **Video Hasil Generate:** [`../assets/video/mang-ujang-meledak.mp4`](../assets/video/mang-ujang-meledak.mp4) (`6.580.707` byte · durasi aktual `00:00–00:09` / ~10 detik)

Dokumen ini merangkum temuan audit visual *frame-by-frame*, naskah/storyboard referensi, perbandingan *tools* untuk Agent AI, dan pemetaan arsitektur **Schema-Driven Hybrid** langsung ke [`explainer-engine`](../explainer-engine/AGENTS.md).

---

## 1. Audit Empiris: Rencana Storyboard vs Aset Nyata (PNG & MP4)

Hasil inspeksi langsung terhadap gambar storyboard dan video prototipe menunjukkan **5 celah kritis** antara naskah konsep (35–40 detik) dan keluaran *End-to-End Text-to-Video*:

| Aspek | Naskah Konsep (Rencana) | Storyboard PNG (`mang-ujang-meledak.png`) | Video MP4 (`mang-ujang-meledak.mp4`) | Dampak Produksi & Solusi |
| --- | --- | --- | --- | --- |
| **Durasi & Kelengkapan Alur** | 35–40 detik (6 scene lengkap) | 6 panel komik berurutan (Panel 5 = jatuh `DUBRAAAK!`) | **~10 detik** (`00:00–00:09`); Panel 5 terpotong & 3 poin edukasi di Scene 6 tidak terucap | Video terpotong sebelum payoff edukasi selesai. **Solusi:** durasi tiap scene wajib dikunci oleh panjang audio VO (`src/timing.ts`), bukan tebakan model video. |
| **Kebersihan Frame (UI/Watermark)** | Frame bersih siap pasang caption/UI engine | Panel bersih tanpa UI medsos | **Fatal:** detik `00:00–00:05` ikut men-generate UI palsu `"Reels"`, tombol kanan IG/TikTok, logo `"TikTok"` (`00:03`), dan teks audio rusak (`"surdanetrakati"`, `"Mangujang. Kepak Diginta"`) | UI palsu akan bertabrakan dengan UI asli platform saat diunggah dan rawan filter *AI slop*. **Solusi:** hindari *full end-to-end generation*; pakai Remotion untuk overlay/teks dan tambahkan *negative prompt* anti-UI jika memakai klip I2V. |
| **Konsistensi Karakter & Teks AI** | Presenter memakai iket Tasikmalaya / kostum senada | Panel 6 konsisten: presenter animasi memakai **iket batik yang sama** + kemeja khaki + infografis `"BAHAYA! JANGAN TARUH HP DI BAGASI!"` | Detik `00:06–00:09` beralih ke presenter live-action berjaket denim **tanpa iket**; pelat motor `"B 3347 JF"` berubah antar-frame; teks layar HP di `00:03` buram tak terbaca | Putus kontinuitas visual dan artefak teks AI. **Solusi:** gunakan aset karakter 2D tetap + teks/diagram dirender oleh React/Remotion. |
| **Kepatuhan Safe Zone (9:16)** | Mengikuti area aman `x 65–940`, `y 270–1250` | Komik horizontal 2×3 (untuk panduan visual) | Di `00:06–00:09`, judul `"⚠ Jangan Taruh HP di Bagasi!"` berada terlalu tinggi di zona UI atas (`0–270 px`), dan kartu putih kanan mendekati rel tombol (`x > 920`) | Teks terancam tertutup bar atas & ikon kanan TikTok/Reels/Shorts. **Solusi:** wajib render lewat `VisualFrame` & `Headline` di `explainer-engine` (`tokens.ts`). |
| **Keselarasan Universe Karakter** | Tokoh bernama *Mang Ujang* | Tokoh *Mang Ujang* (iket batik, pangsi terbuka, sarung selempang, motor bebek biru C70) | Sama (*Mang Ujang*) | Sesuai [`universe-karakter-sunda.md`](brand-sunda-tech/universe-karakter-sunda.md), nama **"Ujang"** & **"Asep"** tidak dipakai di kanal utama. Jika diadaptasi ke seri kanal, gunakan **Mang Oded** (atau **Aa Gilang** untuk *Formula 5: Eksperimen "Jangan Ditiru"*). |

---

## 2. Referensi Storyboard & Naskah Lengkap (Prototipe 35–40 Detik)

- **Judul:** Nasib Mang Ujang & HP Panas di Bagasi
- **Format & Gaya:** Video Pendek Vertikal (9:16) · 35–40 Detik · Animasi Komedi-Dramatis (Scene 1–4) → Transisi & *Talking Head* Edukatif (Scene 5–6)

### Detail Karakter & Properti (Panduan Aset)
- **Tokoh Pengendara:** Pria paruh baya berkumis tipis berwajah jenaka; **iket kepala Sunda motif batik Tasikmalaya**, **pangsi hitam kancing terbuka** memperlihatkan **kaos dalam putih**, serta **sarung/tas selempang** menyamping bahu–pinggang.
- **Motor Jadul:** Motor bebek klasik biru bergaya retro 90-an (model C70) dengan jok kulit tua dan knalpot mengepul tipis.
- **HP Panas:** Smartphone menyala redup kemerahan dengan efek gelombang uap panas dan ikon peringatan suhu tinggi.

### Tabel Storyboard Referensi (6 Scene)

| Scene & Durasi | Format & Kamera | Visual | Audio (VO, Dialog & SFX) |
| --- | --- | --- | --- |
| **Scene 1** (`00:00–00:06`) | **Animasi** · *Medium Shot* → *Close-Up* | Pagi cerah di jalanan kampung asri. Tokoh memasukkan HP yang tampak hangat (garis uap tipis) ke dalam bagasi bawah jok motor jadul dan menutup jok rapat. | **VO (Santai):** *"Kenalin, ini Mang Ujang. Gaya udah mantap, motor siap gas... tapi HP lagi panas malah ditaruh di bagasi."* · **SFX:** *Klek!* (jok), starter *bret-bret-bret*. |
| **Scene 2** (`00:06–00:11`) | **Animasi** · *Tracking Shot* samping | Melaju santai di jalanan kampung; pangsi terbuka dan selendang/sarung berkibar tertiup angin, ekspresi percaya diri. | **Musik:** Kecapi suling Sunda bertempo riang. · **SFX:** Deru motor jadul stabil, angin. |
| **Scene 3** (`00:11–00:17`) | **Animasi** · *X-Ray Cutaway* → *Extreme Close-Up* | Kamera menembus jok ke bagasi gelap sempit; visual memerah membara, baterai menggembung, ikon peringatan suhu tinggi muncul, asap putih keluar dari sela jok. | **Musik:** Kecapi melambat → *riser* tegang. · **SFX:** Desisan panas (*sssshh*), detak jantung cepat, *beep-beep-beep* bahaya. |
| **Scene 4** (`00:17–00:23`) | **Animasi** · *Wide Shot* → *Extreme Slow-Motion* | *DUAR!* Ledakan animasi komedi dari bawah jok; motor terjungkal ke depan dan pengendara melayang syok maksimal (ikat nyaris copot, asap kartun tebal). *(Di PNG Panel 5 disusul jatuh `DUBRAAAK!`.)* | **SFX:** Ledakan kartun (*BOOM!*), jeda hening, orkestra dramatis. · **Dialog (Slow-mo):** *"Aduuuuuh...!"* |
| **Scene 5** (`00:23–00:26`) | **Transisi** · *Freeze Frame* → *Whip Pan / Wipe* | Tepat saat melayang, layar membeku (*freeze frame*) dengan desaturasi warna, lalu tergeser (*wipe*) masuk ke presenter. | **SFX:** *Record scratch* (*ckiit!*), *whoosh* transisi. |
| **Scene 6** (`00:26–00:40`) | **Talking Head** · *Medium Close-Up* | Presenter (disarankan memakai iket Tasikmalaya yang sama agar nyambung) menjelaskan 3 poin dengan *pop-up* teks di safe zone: **1. Panas Mesin**, **2. Ruang Tertutup**, **3. Risiko Meledak**. | **Dialog:** Jelaskan risiko panas mesin + ruang tertutup memicu *overheat*, baterai kembung, hingga ledakan; ajak simpan HP di tas/saku jaket. · **Musik:** *Lo-fi upbeat* pelan. |

---

## 3. Bedah Anatomi Produksi & Perbandingan Tools untuk Agent AI

Berdasarkan naskah di atas, produksi terpecah menjadi **5 lapisan dengan kompleksitas berbeda**:
1. **Animasi Aksi & Fisika (Scene 1–4):** Berkendara, membuka/menutup jok, ledakan, motor terjungkal *(paling berat jika ditulis manual lewat kode SVG)*.
2. **Visualisasi Teknis / X-Ray (Scene 3):** HP memerah, ikon suhu, gelombang panas *(sangat mudah via 2D motion graphics)*.
3. **Transisi & Efek Dramatis (Scene 5):** *Freeze-frame*, desaturasi, *camera shake*, *wipe* *(ringan via kode)*.
4. **Talking Head & Pop-up Edukasi (Scene 6):** Avatar berbicara + poin *1. Panas Mesin, 2. Ruang Tertutup, 3. Risiko Meledak* *(modular)*.
5. **Audio & Sound Design:** VO, transisi BGM (kecapi suling → *riser* → *lo-fi*), dan SFX lokal terindeks.

### Matriks Perbandingan Tools

| Tool / Pendekatan | Beban CPU/GPU | Konsumsi Token Agent AI | Kelebihan Utama | Kekurangan untuk Kasus Ini |
| --- | --- | --- | --- | --- |
| **3D Blender** (`bpy` / MCP) | **Sangat Berat** | **Sangat Boros** | Fisika 3D nyata, kamera bebas menembus objek (*X-ray*). | Agent AI harus menulis skrip koordinat/rigging panjang dan berulang kali *screenshot-debugging*. *Overkill* untuk video pendek rutin dan berat di RAM 16 GB. |
| **Remotion** (React / TypeScript) | **Ringan–Sedang** | **Hemat** *(dengan template)* | Terbaik untuk *master timeline*, tipografi aman safe zone, sinkronisasi audio, transisi, dan animasi 2D cut-out. | Tidak efisien jika memaksa Agent menggambar animasi karakter organik kompleks (motor terjungkal) dari SVG/CSS mentah per episode. |
| **FFmpeg / MoviePy** (CLI / Python) | **Sangat Ringan** | **Sangat Hemat** | Render tercepat, RAM kecil, cocok untuk merangkai klip + audio + overlay statis. | Animasi grafis (*spring*, pop-up interaktif, tata letak responsif) kaku dan sulit dirawat dibanding Remotion. |
| **Rive / Lottie + Canvas** | **Sangat Ringan** | **Sangat Hemat** | Animasi vektor 2D mulus (*state machine* ekspresi & mulut). | Membutuhkan rig awal di Rive oleh desainer sebelum bisa dikendalikan otomatis. |
| **Hybrid: I2V / 2D Asset Pack + Remotion** | **Ringan (Lokal)** | **Paling Optimal** | Menggabungkan visual organik/komik (untuk aksi klimaks) dengan presisi kode (untuk teks, safe zone, caption, dan audio). | Jika memakai klip *Image-to-Video* (I2V), perlu biaya API & kontrol ketat agar bebas UI medsos palsu. |

**Kesimpulan Teknis:**
- **Hindari 3D Blender** untuk produksi rutin berbasis Agent AI.
- **Jadikan Remotion (`explainer-engine`) sebagai tulang punggung tunggal**, namun jangan menyuruh Agent menulis animasi kartun organik dari nol setiap episode.

---

## 4. Arsitektur Pipeline Hybrid Hemat Token (Terpetakan ke `explainer-engine`)

Agar konsumsi token turun dari puluhan ribu token menjadi **~500–1.500 token per episode**, gunakan pola **Schema-Driven Rendering** yang selaras dengan aturan [`explainer-engine/AGENTS.md`](../explainer-engine/AGENTS.md):

### A. Pembagian Tugas Per Lapisan

1. **Lapisan Aksi Animasi (Pilih Salah Satu):**
   - **Opsi 1 — 2D Cut-out / Puppet di Remotion (Rp0, Konsisten 100%):** Siapkan 1× paket PNG transparan reusable di `assets/` (pengendara, motor utuh, roda terpisah, ilustrasi HP panas, asap/ledakan) lalu animasikan lewat `translateX`, `rotate`, dan `spring` di komponen template.
   - **Opsi 2 — Micro Image-to-Video (Khusus Adegan Klimaks):** Gunakan panel storyboard bersih sebagai *keyframe*, lalu *generate* klip I2V **hanya untuk Scene 4 (3–4 detik ledakan & terjungkal)** dengan *negative prompt* ketat (`no TikTok UI, no Instagram Reels overlay, no watermark, no text, clean frame`). Scene 1–3, 5, dan 6 tetap 100% dirender di Remotion.
2. **Lapisan Talking Head (Scene 6):**
   - Tidak perlu *live-action* atau API *lip-sync* video berbayar setiap render. Gunakan komponen **`TalkingHead` (`explainer-engine/src/primitives/TalkingHead.tsx`)** yang sudah mendukung lip-sync RMS nyata dari `vo/amplitude.json` (`npm run ep:lipsync`), kedip kelopak mata, dan gerak *banking* halus di zona ambient bawah (`y = 1350`, `size = 164`).
   - Untuk pop-up poin edukasi (*1. Panas Mesin, 2. Ruang Tertutup, 3. Risiko Meledak*), render di zona visual utama (`y 430–1120`) menggunakan komponen `FlowDiagram` / `Analogy` agar tidak melanggar batas safe zone (`x 65–940`, `y 270–1250`).
3. **Lapisan Audio, Captions & Timing:**
   - VO di-import & dinormalisasi ke `-14 LUFS` / True Peak `≤ -1,0 dBFS` via `ep:vo -- --trim-silence`.
   - Subtitle satu baris (maks 3 kata / 20 karakter di `y 1130–1245`) diselaraskan deterministik lewat `ep:captions` (Whisper + DP alignment ke `scene.vo`).
   - Musik & SFX diambil dari indeks terkurasi di `assets/catalog.json` (kecapi suling/lo-fi + SFX terdaftar di `assets/LICENSES.md`).

### B. Pola Output Agent AI (Hanya JSON Manifest, Bukan Kode React)

Agent AI cukup menghasilkan `episode.json` yang tervalidasi skema Zod (`src/schema/episode.ts`), sedangkan durasi, animasi, transisi, lip-sync, caption, dan render 9:16 dieksekusi deterministik oleh engine:

```json
{
  "aspectRatio": "9:16",
  "background": "bg-01",
  "scenes": [
    {
      "type": "HookTitle",
      "headline": "HP Panas di Bagasi Motor",
      "character": "mang_oded",
      "prop": "motor_jadul",
      "vo": "Kenalin, ini Mang Oded. Motor siap gas, tapi HP panas malah ditaruh di bagasi.",
      "bgm": "kecapi_riang",
      "sfx": ["jok_tutup", "starter_motor"]
    },
    {
      "type": "FlowDiagram",
      "headline": "X-Ray Bagasi Tertutup",
      "warningText": "SUHU TINGGI",
      "vo": "Di bagasi sempit dekat mesin, suhu HP melonjak drastis tanpa jalan keluar.",
      "sfx": ["desis_panas", "beep_bahaya"]
    },
    {
      "type": "Analogy",
      "headline": "Efek Oven Mini",
      "asset": "ledakan_kartun_komposit",
      "sfx": ["boom_kartun", "record_scratch"],
      "freezeAtEnd": true
    },
    {
      "type": "OutroLoop",
      "headline": "Simpan Aman di Tas atau Saku",
      "bulletPoints": ["1. Panas Mesin", "2. Ruang Tertutup", "3. Risiko Meledak"],
      "vo": "Jadi daripada kejadian kayak tadi, simpan HP di tas atau saku jaket ya!"
    }
  ]
}
```

> **Catatan Implementasi Repo (`explainer-engine`):** Contoh JSON di atas adalah konsep *schema-driven* untuk memperjelas alur; pada produksi nyata, field wajib mengikuti kontrak persis di `explainer-engine/src/schema/episode.ts` dan aturan **"3 episode"** sebelum menambah varian visual baru ke `registry.tsx`.
