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
| Caption narasi | Plus Jakarta Sans | Bold 700 | 56 px, satu baris |
| Angka, spesifikasi, kode | JetBrains Mono | Medium 500 | 44-56 px |

Modul hanya boleh menambah satu font aksen (misalnya serif untuk dokumenter). Maksimal dua keluarga font di layar dalam satu waktu. Caption memakai Plus Jakarta Sans (bukan Inter) sehingga hook + caption = satu keluarga, dan angka mono jadi keluarga kedua (keputusan terbuka 3 selesai).

## Caption (subtitle terbakar)

- **Kecepatan baca:** BBC menyarankan 160-180 kata per menit (≈ 0,33-0,38 detik per kata). Netflix membatasi 17 karakter per detik untuk program dewasa. Kata Bahasa Indonesia rata-rata lebih panjang (± 7-8 karakter), sehingga batas 17 karakter/detik setara ± 0,45 detik per kata. Pakai batas yang lebih ketat: **≤ 17 karakter/detik**.
- **Satu baris, maks 3 kata / 20 karakter per halaman.** Pada 56 px bold, 20 karakter masih nyaman di dalam lebar aman 875 px tanpa membungkus ke baris kedua sekaligus mencegah frasa umum Bahasa Indonesia (mis. `"Hobi bersih-bersih"`) terpotong terlalu pendek. Potong di tanda baca (`. , ? ! ; :`) dan di jeda audio > 150 ms; jangan memotong di tengah frasa ("ekstra ini yang", "kalau aplikasinya" = salah).
- **Teks di-`trim()` sebelum render.** Token `captions.json` boleh berawalan spasi, tetapi renderer yang mengatur jarak antar-kata. Tidak boleh ada spasi ganda.
- **Jeda audio = jeda caption.** Halaman hilang ± 220 ms setelah kata terakhir selesai, tidak menunggu halaman berikut. Highlight harus jatuh pada kata yang sedang terdengar (selisih > 100 ms sudah terasa janggal); timestamp wajib dari forced alignment pada audio final, bukan dibagi rata per kalimat.
- **Posisi:** satu baris, bawah-rata ke batas zona aman (band y 1130-1245, baris berada di y ≈ 1170-1245). Dekat dengan visual utama supaya mata tidak melompat; tidak turun ke y > 1250 karena di sana ada deskripsi/username Reels. Detail: [Pemetaan zona](#pemetaan-zona-layar-916).
- **Gaya tetap di semua modul:** Plus Jakarta Sans Bold ink dengan halo terang; kata aktif = stabilo `accent` `#FFC531` dengan teks ink (11,8:1) dan outline + bayangan keras. **Oranye (`user`/RAM) tidak boleh dipakai untuk highlight caption**; oranye hanya bermakna RAM / pengguna / meja kerja, jadi tidak bentrok dengan visual.

## Layout dan safe zone

UI aplikasi menutupi bagian atas dan bawah video, dan besarnya berbeda tiap platform. Margin kiri dan kanan dijaga simetris (`60 px`, area konten `x 60–1020`, pusat `540`) tanpa potongan safe zone samping ataupun rel kanan. Pengukuran acuan untuk kanvas 1080×1920:

| Platform | Atas | Bawah | Margin Napas Kiri/Kanan |
| --- | --- | --- | --- |
| TikTok | 220–230 px | 480–540 px | 60 px (`x 60–1020`) |
| Instagram Reels | 270 px | 670 px | 60 px (`x 60–1020`) |
| Facebook Reels | 270 px | 680 px | 60 px (`x 60–1020`) |
| YouTube Shorts | 260 px | 500 px | 60 px (`x 60–1020`) |

### 3 Mode Layout (`layoutProfile`)

Satu sumber di kode: `explainer-engine/src/theme/layoutProfiles.ts`. Agent menentukan `layoutProfile` di `brief.md` (Stage 1) dan menyimpannya di `episode.json`:

| `layoutProfile` | Kapan Dipakai | Safe Zone (`x`, `y`) | Pusat Stage | Headline / Caption | Ambient & TalkingHead |
| --- | --- | --- | --- | --- | --- |
| **`multi`** *(Default)* | 1 file untuk upload serentak ke IG Reels, FB Reels, TikTok, YT Shorts (safe zone atas-bawah, konten terpusat horizontal). | `x 60–1020` (margin napas 60 px), `y 270–1250` | `540, 790` | Headline `270–420` (`chip y 282`), Caption `1130–1245` | Gradien `1500–1920`, `TalkingHead` `y = 1350` |
| **`full`** *(Tanpa Safe Zone)* | Master clean, portofolio, embed web, presentasi, atau edit lanjutan. | `x 48–1032`, `y 80–1840` (margin estetika tipis) | `540, 870` (`boost 1.12x`, bisa diubah ke `1.0` di `layoutProfiles.ts`) | Headline `100–240`, Caption `1510–1640` | Tanpa gradien gelap, `TalkingHead` `y = 1680` |
| **`ig-reels`** | Konten khusus Instagram Reels / crop grid 3:4. | `x 60–1020`, `y 270–1250` | `540, 790` | Headline `270–420`, Caption `1130–1245` | Gradien `1500–1920`, `TalkingHead` `y = 1350` *(hindari `left` jika overlay username aktif)* |
| **`fb-reels`** | Konten khusus Facebook Reels (overlay bawah tinggi). | `x 60–1020`, `y 270–1240` | `540, 785` | Headline `270–415`, Caption `1120–1235` | Gradien `1480–1920`, `TalkingHead` `y = 1340` *(hindari `left` jika overlay username aktif)* |
| **`tiktok`** | Konten khusus TikTok (area bawah lebih lega). | `x 60–1020`, `y 230–1380` | `540, 840` | Headline `230–380`, Caption `1255–1375` | Gradien `1550–1920`, `TalkingHead` `y = 1435` |
| **`yt-shorts`** | Konten khusus YouTube Shorts (vertikal lega). | `x 60–1020`, `y 260–1420` | `540, 870` | Headline `260–410`, Caption `1295–1415` | Gradien `1580–1920`, `TalkingHead` `y = 1470` |

**Catatan peralihan:** Satu `episode.json` dapat di-render ulang ke profil mana pun lewat `npm run ep:render -- <dir> --profile <id|all-platforms>`. Untuk mengecek batas zona atas-bawah saat QC, pakai `--props='{"showSafeZone":true}'`.

### Pemetaan zona layar 9:16 (Acuan Default `multi`)

Semua scene membaca zona secara dinamis dari `useLayoutProfile()` (nilai di bawah adalah acuan default `multi` di `layoutProfiles.ts` & `tokens.ts`):

| Zona | Rentang y | Isi | Aturan |
| --- | --- | --- | --- |
| Atas (UI search/tab) | 0-270 | Kosong | Tidak ada teks atau objek |
| Headline | 270-420 | Judul `onScreen` | Chip stabil 40 px di y ≈ 282 tanpa *layout shift* mengecil di tengah scene (`OutroLoop` boleh memakai `mode="hero"` 66-76 px; `Analogy` & `OutroLoop` mendukung `onScreen`) |
| Visual utama (stage) | 430-1120 | Satu ide per frame | Pusat visual simetris di **540, 790** (sedikit di atas tengah, margin napas kiri-kanan `60 px`, lebar area aman `960 px` di `x 60–1020`). Skala visual `fit = min(1,3; 960 / lebar asli)` |
| Caption | 1130-1245 | Satu baris, maks 3 kata / 20 karakter | Bawah-rata ke y 1245, terpusat di `x 60–1020` |
| Ambient | 1250-1920 | Hanya latar (+ pengecualian TalkingHead) | Gradien gelap halus 0 → 25% dari y 1500 ke 1920 supaya teks putih UI platform tetap terbaca di latar terang `#F6F4EF`. Tanpa informasi teks/diagram; pengecualian terukur hanya untuk avatar pendamping non-informasional `<TalkingHead />` di `y = 1350` (`size = 164`, jangkar X simetris `left 160 / center 458 / right 756`, jarak napas ~105 px di bawah caption) |
| Margin kiri & kanan | `x < 60` dan `x > 1020` | Kosong | Jarak napas simetris `60 px` di kiri dan kanan agar konten tetap di tengah (`centerX = 540`) tanpa safe-zone blok samping |

Aturan turunan:

- **Stage tidak boleh didominasi blok kosong.** Panel besar yang hampir kosong menarik mata ke area tanpa informasi; isi dengan beat visual atau kecilkan panelnya.
- **Hierarki visual = jawaban benar paling tajam.** Opsi benar/disarankan memakai kontras, saturasi, dan ukuran penuh; opsi yang salah atau pengecualian lebih redup/kecil. Kartu jawaban benar tidak boleh tampak nonaktif.
- **Satu warna, satu arti** berlaku juga ke caption: lihat aturan caption di atas.
- **Kontras & keterbacaan label mikro:** label/badge mikro minimal `22–26 px`; kuning `accent` tidak pernah dipakai sebagai teks di atas putih polos (wajib latar gelap/pil kontras).
- **Sinkronisasi state visual dengan narasi:** status indikator (mis. baterai normal hijau → drop merah, kartu hilang dari layar) harus berubah tepat saat angkanya berubah & disebut VO.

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
