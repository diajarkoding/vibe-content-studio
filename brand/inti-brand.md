# Inti brand (berlaku untuk semua video)

Semua video: 1080×1920 px, 9:16, 30 fps. Modul hanya boleh menimpa token yang ditandai "Ya" di kolom **Boleh diubah modul?**. Indeks dan peta modul ada di [README](README.md).

## Prinsip

1. **Satu ide per frame.** Prinsip staging dari 12 prinsip animasi Disney (Thomas & Johnston, 1981): penonton hanya bisa memperhatikan satu hal dalam satu waktu.
2. **Gerak harus punya tujuan.** Apple HIG menyebut animasi berlebihan bisa mengganggu dan membuat orang tidak nyaman; jangan menambah gerak demi gerak.
3. **Info penting tidak boleh hanya lewat gerakan.** Selalu dampingi dengan teks atau label, karena banyak orang menonton tanpa suara atau sekilas.
4. **Jelas dulu, baru lucu.** Humor tidak boleh menutupi fakta (aturan pakai ada di [humor-pola](../research/hp-gadget/humor-pola.md)).
5. **Tanpa logo atau intro di 3 detik pertama.** Aturan retensi blueprint (A4). Logo dan sonic logo hanya muncul di `<Outro>`.

## Warna dasar

| Token | HEX (usulan) | Fungsi | Boleh diubah modul? |
| --- | --- | --- | --- |
| ink | `#0E1220` | Teks gelap, latar gelap | Tidak |
| paper | `#F7F8FA` | Latar terang | Ya |
| brand | `#3D7BFF` | Identitas channel (logo, progress bar, caption highlight) | Tidak |
| accent | `#FFC531` | Highlight kata kunci | Ya |
| good | `#22A06B` | Benar, aman, menang | Tidak |
| bad | `#E5484D` | Salah, bahaya, kalah | Tidak |
| warn | `#F5A524` | Hati-hati | Tidak |

**Aturan warna**

- **Kontras:** teks kecil minimal 4,5:1 terhadap latar; teks besar dan ikon minimal 3:1 (WCAG 2.2, SC 1.4.3 dan 1.4.11). Cek setiap pasangan sebelum dipakai.
- **Arti warna fungsional tidak boleh dibalik** di modul mana pun. Hijau selalu benar atau aman, merah selalu salah atau bahaya.
- **Jangan membedakan dua hal hanya dengan merah dan hijau.** Tambahkan ikon (✓/✗) atau label; buta warna merah-hijau cukup umum.

### Hasil cek kontras palet inti

Dihitung ulang dengan rumus WCAG saat perapian; semua angka dokumen sumber cocok.

| Pasangan | Rasio | Boleh dipakai untuk |
| --- | --- | --- |
| ink di atas paper | 17,6:1 | Semua teks |
| ink di atas accent (stabilo kuning) | 11,8:1 | Semua teks |
| brand di atas ink | 4,9:1 | Semua teks |
| ink di atas good | 5,6:1 | Semua teks (**pakai ini untuk label kecil di latar hijau**) |
| ink di atas bad | 4,8:1 | Semua teks (**pakai ini untuk label kecil di latar merah**) |
| ink di atas warn | 9,1:1 | Semua teks |
| Putih di atas brand | 3,8:1 | Teks besar (≥ 56 px bold) dan ikon saja |
| brand di atas paper | 3,6:1 | Teks besar dan ikon saja |
| Putih di atas bad | 3,9:1 | Teks besar dan ikon saja |
| Putih di atas good | 3,3:1 | Teks besar dan ikon saja |
| accent di atas paper | 1,5:1 | **Tidak boleh untuk teks.** Kuning hanya sebagai stabilo di belakang teks gelap. |

Ukuran teks terkecil channel 44-60 px bold, jadi hampir semua teks masuk kategori teks besar. Pengecualian: label kecil dan `<SourceTag>`; tulis dengan ink atau putih di atas latar netral.

## Tipografi

| Peran | Font (gratis, OFL) | Bobot | Ukuran di 1080 px |
| --- | --- | --- | --- |
| Hook / judul | Plus Jakarta Sans | ExtraBold 800 | 96-120 px |
| Subjudul / label | Plus Jakarta Sans | Bold 700 | 56-72 px |
| Caption narasi | Inter | Bold 700 | 60-68 px |
| Angka, spesifikasi, kode | JetBrains Mono | Medium 500 | 44-56 px |

Modul hanya boleh menambah satu font aksen (misalnya serif untuk dokumenter). Maksimal dua keluarga font di layar dalam satu waktu. *Catatan perapian:* hook, caption, dan angka di satu frame berarti tiga keluarga; lihat [keputusan terbuka](README.md#keputusan-terbuka).

## Caption (subtitle terbakar)

- **Kecepatan baca:** BBC menyarankan 160-180 kata per menit (≈ 0,33-0,38 detik per kata). Netflix membatasi 17 karakter per detik untuk program dewasa. Kata Bahasa Indonesia rata-rata lebih panjang (± 7-8 karakter), sehingga batas 17 karakter/detik setara ± 0,45 detik per kata. Pakai batas yang lebih ketat: **≤ 17 karakter/detik**.
- **Per baris:** standar Netflix 42 karakter berlaku untuk layar lebar. Pada 60-68 px bold di lebar aman 875 px, satu baris hanya muat ± 22-24 karakter `[ESTIMASI]`; ukur dengan `measureText` Remotion sebelum menetapkan angka. Maksimal 2 baris. Untuk short-form, potong per 2-5 kata dan highlight kata yang sedang diucapkan.
- **Posisi:** sepertiga bawah zona aman (y ≈ 970-1250), tidak pernah di area tombol aplikasi.
- **Gaya tetap di semua modul:** Inter Bold putih, outline atau bayangan gelap, kata aktif berwarna brand.

## Layout dan safe zone

UI aplikasi menutupi bagian atas, bawah, dan kanan video, dan besarnya berbeda tiap platform. Pengukuran yang beredar untuk kanvas 1080×1920:

| Platform | Atas | Bawah | Kiri | Kanan |
| --- | --- | --- | --- | --- |
| TikTok | 220 px | 480 px | 60 px | 140 px |
| Instagram Reels | 270 px | 670 px | 65 px | 120 px |

**Aturan channel** (ambil yang paling ketat dari keduanya): teks dan objek penting hanya di area **x 65-940 px, y 270-1250 px**. Di luar area itu hanya latar dan dekorasi. YouTube Shorts punya rel tombol kanan yang lebih lebar, jadi jaga sisi kanan tetap kosong. Angka ini bisa berubah saat aplikasi diperbarui. Remotion punya overlay Social Safe Zones untuk mengeceknya saat preview.

## Motion token (30 fps)

Durasi diturunkan dari skala Material Design 3 (50-1000 ms), dibulatkan ke frame.

| Token | Durasi | Frame @30 fps | Untuk apa |
| --- | --- | --- | --- |
| t.xs | 100 ms | 3 | Kedip, flash, ganti warna |
| t.s | 200 ms | 6 | Pop ikon, highlight kata |
| t.m | 300 ms | 9 | Elemen masuk/keluar standar |
| t.l | 500 ms | 15 | Transisi antar-scene |
| t.xl | 700-1000 ms | 21-30 | Gerak kamera, objek besar pindah jauh |

### Easing

| Nama | Nilai | Kapan |
| --- | --- | --- |
| enter | `cubic-bezier(0.05, 0.7, 0.1, 1)` | Elemen masuk (M3 emphasized decelerate) |
| exit | `cubic-bezier(0.3, 0, 0.8, 0.15)` | Elemen keluar (M3 emphasized accelerate) |
| move | `cubic-bezier(0.2, 0, 0, 1)` | Pindah posisi di dalam layar (M3 standard) |
| spring.calm | damping 200, stiffness 100, mass 1 | Tanpa pantulan |
| spring.pop | damping 10, stiffness 100, mass 1 | Bawaan Remotion, ada pantulan |

Aturan: elemen keluar lebih cepat daripada saat masuk, dan jangan lebih dari 3 elemen bergerak bersamaan.

## Kamera virtual

Di Remotion, kamera adalah satu container `<Camera>` yang diberi `scale` dan `translate`.

| Gerakan | Nilai dasar | Arti |
| --- | --- | --- |
| Drift (Ken Burns) | scale 1,00 → 1,06 selama scene | Menahan perhatian di frame diam |
| Punch-in | scale +15-25% dalam 4-6 frame | Penekanan, punchline |
| Pan | geser ke objek berikutnya, t.xl + move | Pindah bagian diagram |
| Shake | ±8-12 px, 6-10 frame | Kaget, error, lelucon |
| Diam | tanpa gerak | Saat teks panjang perlu dibaca |

Tiap modul mengatur seberapa sering gerakan ini dipakai.

## Audio

- **Target ekspor:** loudness terintegrasi −14 LUFS, true peak maksimal −1 dBTP. YouTube menurunkan volume audio yang lebih keras dari −14 LUFS, dan audio yang jauh lebih pelan terdengar kecil.
- **Prioritas:** suara narator nomor satu. Musik di-duck (turun otomatis) saat narasi, kira-kira 18-24 dB di bawah suara (praktik umum, sesuaikan dengan telinga).
- **Sonic logo:** satu bunyi 1-2 detik, sama di semua modul; hanya aransemennya yang boleh berbeda.
- **Suara AI:** satu suara tetap untuk Bahasa Indonesia dan satu untuk Bahasa Inggris, dipakai di semua modul. Saat ini VO episode masih sementara (lihat [keputusan terbuka](README.md#keputusan-terbuka)). Aksen dan persona suara Indonesia: lihat [aksen Sunda untuk VO](../research/aksen-sunda-vo.md) (dosis per modul di bagian 7).

## Komponen bersama

`<Hook>`, `<Caption>`, `<Camera>`, `<LowerThird>`, `<PhoneMockup>`, `<SourceTag>` (label sumber kecil di pojok), `<Outro>`, `<ProgressBar>`. Modul menambah komponen khususnya sendiri. Di engine, komponen baru hanya dibuat bila ≥ 3 episode membutuhkannya (`explainer-engine/AGENTS.md`).
