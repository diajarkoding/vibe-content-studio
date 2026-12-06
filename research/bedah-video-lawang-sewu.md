# Bedah Video Referensi: `lawang-sewu.mp4` & Blueprint Replikasi

Analisis menyeluruh atas [lawang-sewu.mp4](video-reference/lawang-sewu.mp4) mencakup struktur naskah, voice over, arsitektur animasi 2.5D, ekosistem tools/skills/repo, serta cetak biru replikasi dengan judul baru.

---

## 1. Spesifikasi Teknis Video & Audio

| Parameter | Nilai Terukur (`ffprobe` / `ffmpeg`) | Catatan Produksi |
| :--- | :--- | :--- |
| **Resolusi & Rasio** | `720 × 1280` (9:16 portrait) | Untuk replikasi, naikkan ke `1080 × 1920` agar lebih tajam di Reels/TikTok/Shorts. |
| **Frame Rate & Durasi** | `30 fps` · `82.13 detik` (`2459` frames) | Sweet spot retensi untuk kategori *storytelling* (60–90 detik). |
| **Codec & Bitrate** | H.264 High (`918 kbps`) · HE-AAC 44.1 kHz Stereo (`72 kbps`) | Ukuran sangat ringan (`10.2 MB`). |
| **Loudness (Audio)** | **`-14.22 LUFS`** · True Peak `-0.46 dBFS` · LRA `3.50 LU` | Sesuai target platform `-14 LUFS`, dinamika sangat rapat/konsisten (VO dominan, BGM tipis). |

---

## 2. Bedah Naskah (Formula Storytelling 6 Bab)

Total panjang naskah: **~195 kata** dalam ~80 detik (**~146 WPM** — tempo sedang-tenang, dramatis, memberi ruang merinding).

| Bab & Waktu | Header Kiri Atas | Transkrip VO & Teknik Retensi |
| :--- | :--- | :--- |
| **1. Establishing & Hook**<br>`00:00–00:13` (13s) | `SEJARAH & MISTIS`<br>**LAWANG SEWU**<br>_bangunan seribu pintu di semarang_ | *"Di jantung Kota Semarang, berdiri sebuah bangunan kolonial megah yang langsung mencuri perhatian dengan deretan pintu dan jendela tingginya. Warga setempat menjulukinya Lawang Sewu, yang berarti seribu pintu."*<br>→ **Teknik:** Jangkar lokasi konkret + visual megah + penjelasan arti nama yang ikonik. |
| **2. Kontras Sejarah**<br>`00:14–00:30` (17s) | `JEJAK KOLONIAL`<br>**SEJARAH KELAM**<br>_kantor kereta api • pertempuran 5 hari_ | *"Dibangun pada awal abad ke-20 sebagai kantor pusat perusahaan kereta api Hindia Belanda, bangunan ini tampak anggun dengan lorong lengkung dan kaca patri klasiknya. Namun, di balik kemegahannya, tersimpan jejak sejarah kelam dari masa penjajahan hingga Pertempuran 5 Hari di Semarang."*<br>→ **Teknik:** Bangun kekaguman dulu, lalu balikkan (*pivot*) lewat *"Namun, di balik kemegahannya..."*. |
| **3. Eskalasi Ruang Gelap**<br>`00:31–00:43` (13s) | `BAWAH TANAH`<br>**RUANG TAHANAN**<br>_saluran pendingin lembap & gelap_ | *"Konon, ruang bawah tanah yang semula dirancang sebagai saluran pendingin, pernah berubah menjadi tempat tahanan yang lembap dan gelap. Dari masa kelam itulah, beragam kisah horor mulai menyebar dari generasi ke generasi."*<br>→ **Teknik:** Kontras fungsi asli vs fungsi kelam sebagai jembatan logis ke legenda urban. |
| **4. Klimaks Sensori**<br>`00:44–00:55` (12s) | `KISAH MISTIS`<br>**LORONG KOSONG**<br>_langkah berat • gaun putih kolonial_ | *"Banyak orang mengaku pernah mendengar suara langkah berat di koridor yang kosong, bisikan samar dari balik daun pintu yang bergerak sendiri, hingga sosok perempuan bergaun putih kolonial yang melintas cepat di ujung lorong."*<br>→ **Teknik:** *Rule of Three* eskalasi indra: audio jauh (langkah) → audio dekat + gerak (bisikan & pintu) → visual (penampakan). |
| **5. Resolusi & Twist Suasana**<br>`00:56–01:09` (14s) | `KINI & MALAM`<br>**MUSEUM SEJARAH**<br>_aura dingin yang tak pernah pergi_ | *"Kini, Lawang Sewu telah dipugar menjadi museum sejarah yang ramai dikunjungi wisatawan. Namun, begitu langit Semarang mulai gelap dan lorong-lorong panjangnya kembali sunyi, aura dingin masa lalu terasa seolah tak pernah benar-benar pergi."*<br>→ **Teknik:** Kontras siang (aman/ramai) vs malam (sunyi/dingin) agar ketegangan tidak runtuh di akhir. |
| **6. Interactive CTA**<br>`01:10–01:21` (12s) | `PERTANYAAN`<br>**PINTU TERBUKA**<br>_melangkah maju atau berbalik pulang?_ | *"Jadi, jika suatu senja kamu menyusuri koridor Lawang Sewu dan melihat satu pintu di depanmu perlahan terbuka sendiri, apakah kamu akan melangkah maju, atau segera berbalik pulang?"*<br>→ **Teknik:** Pertanyaan pilihan biner (A atau B) yang memancing komentar tanpa kalimat klise *"jangan lupa like & subscribe"*. |

---

## 3. Bedah Voice Over & Desain Audio

- **Karakter Vokal**: Wanita dewasa bahasa Indonesia baku-komunikatif (bukan bahasa buku kaku, bukan bahasa gaul). Intonasi *documentary mystery narrator*: tenang, artikulasi jelas, sedikit *breathy*, misterius namun elegan (tanpa teriakan horor berlebihan).
- **Ritme & Jeda**: `~145 WPM`, dengan *micro-pause* `0.5–1.0 detik` di setiap pergantian bab (`00:13`, `00:30`, `00:43`, `00:55`, `01:09`) untuk memberi napas bagi transisi visual dan atmosfer.
- **Audio Mixing**:
  - **BGM**: Dark ambient drone / cinematic suspense pad minor yang sangat halus (`-22` s.d. `-26 dB` di bawah VO).
  - **SFX**: Minimalis (desir angin/ruangan tipis), zero *jumpscare* kasar.
  - **Mastering**: Kompresi ringan + limiter ke `-14 LUFS`, True Peak `≤ -1.0 dBFS`.

---

## 4. Bedah Pembuatan Video Animasi (Efisien & Programatik)

> [!IMPORTANT]
> Video ini **BUKAN** dibuat dengan *AI Text-to-Video* mahal (Runway/Kling/Sora) per detik, melainkan **2.5D Motion Graphics dari 8 ilustrasi statis 9:16** yang di-animasikan secara prosedural. Ini membuatnya sangat murah, konsisten, dan 100% bisa diproduksi otomatis lewat **Remotion**!

### A. Efisiensi Aset (8 Gambar Unik untuk 13 Segmen / 82 Detik)
Sebanyak 6 dari 8 gambar dipakai ulang (*reused*) di bab berbeda dengan konteks cerita baru:
1. `img-01`: Fasad depan Lawang Sewu malam hari (`00:00–00:07`, reuse `00:23–00:30`).
2. `img-02`: Lorong panjang simetris berlampu gantung (`00:08–00:13`, reuse `00:44–00:47`).
3. `img-03`: Fasad + lokomotif uap kolonial berkabut (`00:14–00:18`, reuse `00:56–01:00`).
4. `img-04`: Tangga interior megah + jendela kaca patri biru (`00:19–00:22`, reuse `01:01–01:04`).
5. `img-05`: Ruang bawah tanah melengkung, genangan air, bohlam gantung (`00:31–00:43`).
6. `img-06`: Pintu krepyak terbuka sedikit + *god-ray* cahaya bulan (`00:48–00:50`, reuse `01:10–01:13`).
7. `img-07`: Sosok perempuan bergaun putih kolonial di lorong (`00:51–00:55`, reuse `01:05–01:09`).
8. `img-08`: Pintu ganda ujung koridor terbuka + kabut melingkar (`01:14–01:21`).

### B. Gaya Visual & 6 Layer Komposisi
1. **Base Illustration**: 2D Digital Noir Comic / Graphic Novel — *inked black outline* tebal, palet *nocturnal teal/slate* (`#0D1B2A`, `#1B263B`, `#2C3E50`) dengan titik cahaya *warm amber/gold* (`#F4A261`, `#E9C46A`).
2. **Camera Motion (Ken Burns)**: Slow zoom (`scale 1.0 → 1.07`) + pan halus (`translateX/Y ±15px`) dengan transisi **crossfade/dissolve** (`0.5–0.8s`).
3. **Atmospheric Overlays (Prosedural di React/Canvas)**:
   - *Floating dust / fireflies* (partikel cahaya kuning/putih melayang pelan).
   - *Drifting fog/mist* (lapisan kabut tipis semi-transparan di area bawah).
   - *Foreground grass silhouette* (siluet rumput gelap di `bottom 10–12%` untuk efek kedalaman/parallax).
4. **Gradient Scrim & Vignette**: Gelap di atas (`top 22%`) dan bawah (`bottom 28%`) agar teks selalu kontras.
5. **Chapter Header (Kiri Atas, Persistent per Bab)**:
   - Eyebrow uppercase kecil (`#CBD5E1`) + Judul besar bold putih (`#FFFFFF`) + Subjudul kecil warna amber (`#F5B041`).
6. **Smart Highlight Captions (Zona Bawah, ~74% tinggi layar)**:
   - 1 baris, 1–3 kata, ALL CAPS, tebal + stroke hitam + drop shadow.
   - **Teks dipadatkan** (inti frasa, bukan verbatim panjang) dengan *alternating highlight*: teks biasa **putih**, kata kunci/emosi **kuning-emas (`#FFBE3B`)**.

---

## 5. Peta Tools, Skills & Repo yang Diperlukan

Kabar baiknya: **90% pipeline ini sudah tersedia langsung di workspace `Content Creator` ini (`explainer-engine`)!**

### A. Yang Sudah Ada di Workspace Ini
| Kebutuhan | Tool / Skill Lokal | Status |
| :--- | :--- | :--- |
| **Video Engine & Animasi 2.5D** | `explainer-engine` (Remotion 4 + React 19 + TypeScript) | ✅ Siap pakai (tinggal tambah template `NoirStoryComposition`) |
| **Auto-Captions & Alignment** | `@remotion/captions` + `whisper.cpp` (`npm run ep:captions`) | ✅ Siap pakai |
| **Audio Normalisasi `-14 LUFS`** | `ffmpeg` (`npm run ep:vo`) | ✅ Siap pakai |
| **Ilustrasi 2D Konsisten** | Subagent `image-generator` (atau Gemini API / Flux) | ✅ Siap pakai |
| **Skills Internal** | `/script-tts-id`, `/motion-storyboard`, `/audio-curation-anti-ai`, `/content-production`, `/remotion-best-practices`, `/remotion-captions` | ✅ Terpasang |

### B. Plugin & Tool Eksternal yang Direkomendasikan
- **Voice Over (TTS Indonesia Natural)**:
  - **Google AI Studio (Gemini 2.5 Flash/Pro TTS)** — sangat bagus untuk kontrol *style prompt* bahasa Inggris + dialog Indonesia, atau **ElevenLabs** (Multilingual v2 / Flash v2.5).
  - **Plugin Marketplace**: `Gemini API` (`antigravity-plugins-official/plugin/gemini-api`) untuk otomatisasi generasi gambar, speech (TTS), dan musik langsung dari CLI/agent.
- **BGM Dark Ambient (Anti-AI Slop)**:
  - **Pixabay Music / Freesound / Uppbeat** (lisensi bebas royalti, cari *dark ambient drone*, *cinematic suspense pad*) atau komposisi ringan di GarageBand/Logic.

### C. Repo Open-Source Referensi (GitHub)
Jika ingin mengambil inspirasi komponen atau pola kode:
1. **`reactvideoeditor/remotion-templates`** — punya komponen siap pakai `ken-burns.tsx` (zoom/pan mulus untuk gambar statis di Remotion) dan overlay sinematik.
2. **`haidrrrry/claude-remotion-skill`** — berisi pola gerak (`motion-patterns.md`) untuk *Ken Burns*, *film grain*, *drifting gradients*, dan tipografi kinetik di Remotion.
3. **`itsjwill/vanta`** — engine video AI open-source berbasis Remotion dengan *word-level animated captions* dan komposisi scene programatik.
4. **`Cstrp/vml`** (TypeScript + Whisper.cpp + Kokoro TTS + FFmpeg) & **`AbdullahNaveed/ai-shorts-generator`** — referensi arsitektur pipeline *topic-to-short* otomatis.

---

## 6. Blueprint Replikasi dengan Judul Baru

Sebagai replikasi 1:1 dari formula *Lawang Sewu* (arsitektur kolonial megah → sejarah kelam → ruang bawah tanah → 3 pengalaman sensori mistis → museum modern vs malam sunyi → pertanyaan A/B), berikut cetak biru episode baru:

### Judul: **STADHUIS BATAVIA (Museum Fatahillah)**
- **Format**: 9:16 (`1080 × 1920`), 30 fps, ~80 detik, 6 Bab, 8 Ilustrasi Noir Comic.
- **Palet**: Nocturnal Slate-Teal (`#0D1B2A`, `#1E2F42`) + Warm Amber Lantern (`#F4A261`, `#FFBE3B`).

### A. Naskah Lengkap (~192 Kata / ~80 Detik)

| Bab | Header Kiri Atas | Naskah VO (`vo`) | Highlight Caption Kunci |
| :--- | :--- | :--- | :--- |
| **1. Hook**<br>`00:00–00:13` | `SEJARAH & MISTIS`<br>**MUSEUM FATAHILLAH**<br>_balai kota tua di jantung batavia_ | Di jantung Kota Tua Jakarta, berdiri megah sebuah bangunan kolonial putih dengan menara jam dan jendela-jendela tingginya. Dulu, gedung ini dikenal sebagai Stadhuis, balai kota pusat kekuasaan Batavia. | `KOTA TUA JAKARTA` · `BANGUNAN KOLONIAL` · `STADHUIS` · `BATAVIA` |
| **2. Kontras**<br>`00:14–00:30` | `JEJAK KOLONIAL`<br>**PENGADILAN KELAM**<br>_balai kota VOC • ruang sidang kolonial_ | Dibangun pada awal abad ke-18, gedung ini tampak anggun dengan lantai batu klasik dan halaman luas yang kini selalu ramai. Namun, di balik kemegahannya, tersimpan jejak kelam ruang pengadilan tertinggi VOC yang menentukan hidup dan mati para tahanan. | `ABAD KE-18` · `RUANG PENGADILAN` · `JEJAK KELAM` · `HIDUP DAN MATI` |
| **3. Bawah Tanah**<br>`00:31–00:43` | `BAWAH TANAH`<br>**PENJARA BOLA BESI**<br>_sel sempit pengap setinggi 1,5 meter_ | Tepat di bawah lantai utamanya, tersembunyi penjara bawah tanah yang sempit, lembap, dan nyaris tanpa cahaya. Di ruang setinggi satu setengah meter itu, para tahanan pernah dirantai dengan bola besi berat saat air pasang perlahan merembes masuk. | `PENJARA BAWAH TANAH` · `LEMBAP & GELAP` · `BOLA BESI BERAT` · `AIR PASANG` |
| **4. Klimaks**<br>`00:44–00:55` | `KISAH MISTIS`<br>**SEL KOSONG**<br>_denting rantai • aroma lembap • bayangan_ | Tak heran jika beragam kisah mistis terus beredar. Banyak yang mengaku mendengar denting rantai besi dari balik jeruji kosong, mencium aroma lembap menyengat yang tiba-tiba muncul, hingga melihat bayangan gelap melintas cepat di sudut ruang tahanan. | `DENTING RANTAI` · `JERUJI KOSONG` · `AROMA LEMBAP` · `BAYANGAN GELAP` |
| **5. Kini & Malam**<br>`00:56–01:09` | `KINI & MALAM`<br>**MUSEUM SEJARAH**<br>_aura dingin yang tak pernah pergi_ | Kini, Stadhuis telah menjadi Museum Sejarah Jakarta yang ramai dikunjungi wisatawan setiap hari. Namun, begitu senja turun dan lampu-lampu kuning mulai menyala di pelataran sepi, aura dingin masa lalu terasa seolah tak pernah benar-benar pergi. | `MUSEUM SEJARAH` · `RAMAI WISATAWAN` · `SENJA TURUN` · `TAK PERNAH PERGI` |
| **6. Pertanyaan**<br>`01:10–01:21` | `PERTANYAAN`<br>**TANGGA BAWAH TANAH**<br>_melangkah turun atau berbalik naik?_ | Jadi, jika suatu petang kamu berdiri di depan tangga menuju penjara bawah tanah Fatahillah dan mendengar suara rantai beradu dari dalam gelap, apakah kamu berani melangkah turun, atau segera berbalik naik? | `TANGGA PENJARA` · `SUARA RANTAI` · `MELANGKAH TURUN` · `BERBALIK NAIK?` |

### B. Prompt Voice Over (Google AI Studio / ElevenLabs)
```text
Style Prompt (English):
Speak as a calm, articulate Indonesian female documentary storyteller narrating a historical mystery. Warm mid-low register, slightly breathy, measured pacing (~145 WPM), clear enunciation, subtle suspenseful weight on key contrasts ("Namun, di balik kemegahannya..."). Leave a natural 0.7-second breath pause between paragraphs. No melodramatic shouting or cheesy horror acting.
```

### C. Daftar 8 Ilustrasi Reusable (Prompt Style Konsisten)
**Style Suffix wajib untuk semua 8 gambar (9:16 portrait):**
> `2D graphic novel comic illustration style, crisp dark ink outlines, atmospheric nocturnal slate-blue and deep teal color palette (#0D1B2A, #1B263B) with warm glowing amber lantern highlights (#F4A261), moody mist, vertical 9:16 composition, no text, no watermark`

1. `img-01-fasad`: Fasad Museum Fatahillah (Stadhuis Batavia) malam hari berkabut, lampu jendela menyala kuning hangat, pohon gelap di kiri-kanan *(Bab 1 & 2)*.
2. `img-02-halaman`: Halaman batu luas Kota Tua malam hari menghadap gedung kolonial dengan lampu taman kuning simetris *(Bab 1 & 5)*.
3. `img-03-sidang`: Interior ruang pengadilan kolonial tua berlantai ubin antik, meja hakim kayu gelap, jendela tinggi diterangi cahaya bulan biru *(Bab 2)*.
4. `img-04-penjara`: Lorong penjara bawah tanah batu bata sempit dan rendah, lantai tergenang air tipis, jeruji besi, bola besi berantai, satu bohlam kuning gantung *(Bab 3)*.
5. `img-05-jeruji`: Close-up jeruji besi tua sedikit terbuka dengan berkas cahaya bulan (*god-ray*) menembus debu dan kabut *(Bab 4 & 6)*.
6. `img-06-bayangan`: Siluet bayangan gelap samar di ujung lorong batu penjara dengan efek kabut dingin dan titik cahaya lampu kuning redup *(Bab 4 & 5)*.
7. `img-07-tangga`: Tangga batu menurun menuju ruang bawah tanah yang gelap, pintu jeruji terbuka separuh, kabut tipis merayap di anak tangga *(Bab 6)*.
8. `img-08-lentera`: Detail interior lorong lantai dua museum yang sunyi malam hari dengan lampu dinding kuning berkedip halus *(Bab 5)*.

### D. Rencana Implementasi di `explainer-engine` (Remotion)
Kita bisa menambahkan satu komposisi reusable **`NoirStoryComposition`** di `explainer-engine` yang langsung membaca `episode.json`:
- `KenBurnsSlide`: Animasi zoom/pan halus + crossfade antar-gambar.
- `NoirAtmosphere`: Layer partikel debu bercahaya (*fireflies*), kabut bergerak, siluet rumput bawah, dan *vignette scrim*.
- `ChapterHeader`: Header 3 baris kiri atas yang berganti mulus tiap bab.
- `NoirCaptions`: Caption 1 baris di `y ~74%` dengan pewarnaan otomatis putih/kuning-emas per frasa kunci.
