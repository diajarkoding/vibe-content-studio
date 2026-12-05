# Riset ide HP & gadget: ide konten, humor, dan meme

Dua bank terpisah yang saling menunjuk: **200 ide konten** dan **200 sisipan humor/meme**. Dirapikan dari hasil riset mentah; teks ide, hook, dan joke tidak diubah kecuali merapikan tanda kutip dan sapaan (lihat [Catatan perapian](#catatan-perapian)).

| File | Isi |
| --- | --- |
| [ide-indonesia.md](ide-indonesia.md) | HP-001 s.d. HP-100: ide pasar Indonesia, 11 kategori |
| [ide-global.md](ide-global.md) | HP-101 s.d. HP-200: ide pasar global, 11 kategori |
| [humor-indonesia.md](humor-indonesia.md) | ID-1 s.d. ID-100: sisipan humor bahasa Indonesia + gag visual |
| [humor-global.md](humor-global.md) | GL-1 s.d. GL-100: sisipan humor bahasa Inggris + gag visual |
| [humor-pola.md](humor-pola.md) | Aturan pakai, sebaran jenis humor, joke Top 10, pola per serial |
| [strategi.md](strategi.md) | Top 10 produksi, urutan pembuka, 12 serial, repurpose 4 platform |

## Kode dan kolom

- **HP-xxx** = bank ide ini (1-200). Sengaja berprefiks agar tidak tertukar dengan nomor 1-196 di [`../idea-bank.md`](../idea-bank.md).
- **ID-n / GL-n** = bank humor. `ID` = berbahasa Indonesia, `GL` = berbahasa Inggris (global). Dua bank humor ini dibuat dari riset terpisah dan **bukan** padanan satu-satu dari HP-001..HP-200: 117 dari 200 baris humor cocok dengan ide HP, sisanya (83) adalah topik yang belum ada di bank ide HP.
- Kolom **Humor** di tabel ide menunjuk baris humor yang topiknya sama. `-` artinya belum ada joke untuk ide itu (81 dari 200 ide).
- Kolom **Catatan** di tabel humor memuat batas etika (mis. "jangan ejek korban") atau pengecekan fakta.
- **Emosi:** penasaran 74 · kagum 41 · takut 31 · marah 23 · geli 22 · nostalgia 9.
- **Format produksi:** `animasi` (motion graphic Remotion), `mockup-motion` (simulasi UI chat/aplikasi), `screen-record` (rekam layar), `teks-kinetik` (tipografi bergerak), `arsip-stock` (arsip foto/video berlisensi).
- **Platform:** TT = TikTok, IG = Instagram Reels, YT = YouTube Shorts, FB = Facebook Reels.
- Status per ide belum dilacak di sini. Kalau sebuah ide naik ke naskah, catat statusnya di [`../idea-bank.md`](../idea-bank.md) dengan nomor baru agar satu sumber kebenaran (lihat aturan "status hanya di tabel Peringkat").

## Hubungan dengan bank ide lama & roadmap aktif

[`../idea-bank.md`](../idea-bank.md) (196 ide) berisi cara kerja aplikasi dan layanan, sedangkan bank HP ini berisi hardware, mitos, keamanan, perbandingan, dan AI di HP. Keduanya kini disatukan dalam satu jadwal produksi aktif di [**`../roadmap-2026.md`**](../roadmap-2026.md) (model Inti + Orbit 60/25/15, fokus 1 kanal Indonesia + lokalisasi 40 ide global, 18 ide Vibe Coding diparkir `[BACKLOG-M5]`).

Seluruh **19 pasang irisan/duplikasi** sudah ditetapkan versi kanoniknya dan ditandai tag baku `[MERGED -> <ID>]` di file sumbernya (rincian lengkap ada di [`../roadmap-2026.md#tabel-deduplikasi-kanonik-19-pasang`](../roadmap-2026.md#tabel-deduplikasi-kanonik-19-pasang)):

| Versi Kanonik | Non-Kanonik (Tag di Sumber) | Catatan |
| --- | --- | --- |
| `HP-020`, `HP-021`, `HP-024`, `HP-067`, `HP-110`, `HP-128`, `HP-122`, `HP-127`, `HP-169`, `HP-085`, `HP-096` | `#49`, `#48`, `#31`, `#62`, `#61`, `#17`, `#50`, `#68`, `#69`, `#135`, `#136` (`[MERGED -> HP-xxx]`) | Versi HP lebih tajam untuk format Mitos/Perbandingan/Keamanan |
| `#64`, `#30`, `#28`, `#70` | `HP-119`/`HP-124` (`[GLOBAL-ONLY]`), `HP-188`, `HP-164`, `HP-154` (`[MERGED -> #xx]`) | Versi `idea-bank.md` lebih cocok untuk audiens umum Indonesia |
| `HP-078`, `HP-012`, `HP-087`, `HP-081`, `HP-099` | `HP-198`, `HP-180`, `HP-186`, `HP-185`, `HP-191` (`[MERGED -> HP-0xx]`) | Pasangan kembar ID vs Global — pakai versi ID sebagai kanonik |
| `NEW-15` | `HP-135` (`[MERGED -> NEW-15]`) | Perbandingan 3 metode login (SMS OTP vs authenticator vs Passkey) lebih lengkap |

**Status keputusan terbuka (Selesai 30 Nov 2026):** jadwal tayang aktif kini mengikuti [`../roadmap-2026.md`](../roadmap-2026.md) (4 video/minggu, dimulai dari episode pilot `pilot-recent-apps` = `HP-019`). Seluruh 9 *hook* > 12 kata sudah dirapikan ke ≤ 12 kata dan 7 klaim rawan cek fakta sudah ditandai `[NEEDS-REFRAME]` langsung di tabel ide.

## Cek fakta sebelum naskah

Aturan repo: setiap angka di naskah wajib bersumber. Klaim di bawah muncul di hook atau joke dan belum punya sumber di riset; periksa dulu sebelum naskah. Daftar ini bukan vonis salah, hanya yang paling rawan.

| Kode | Klaim | Kenapa perlu dicek |
| --- | --- | --- |
| HP-055 | Margin hardware 5% | Cek pernyataan resmi produsen dan tahunnya |
| HP-066 | "Cahaya matahari lebih berbahaya dari 5G" | Membandingkan radiasi non-pengion dengan UV mudah disalahpahami; sebaiknya hook tidak membandingkan |
| HP-072 | Stiker anti-radiasi tidak berfungsi | Perlu sumber uji atau lembaga resmi |
| HP-109 | Rovio gagal 51 game | Cek angka dan sumbernya |
| HP-110 | 30.000 titik inframerah | Cek dokumen Apple ("lebih dari" atau persis) |
| HP-119 | Apple sengaja membuat gelembung hijau susah dibaca | Niat sengaja belum terbukti; ganti dengan fakta kontras warna dan efek sosial |
| HP-129 | 4 titik lokasi mengidentifikasi 95% orang | Studi aslinya memakai catatan antena seluler, bukan "GPS ping"; sesuaikan hook |
| HP-138 | Grayscale memotong waktu layar hingga 40% | Angka belum bersumber |
| HP-141 | Belanja lewat HP 30% lebih boros | Angka belum bersumber |
| HP-143 | Layar HP 10 kali lebih banyak bakteri dari dudukan toilet | Klaim populer dari studi kecil; rawan |
| HP-144 | Penyebab sulit tidur adalah dopamin, bukan cahaya biru | Klaim kausal; cek riset |
| HP-149 | Apple memotong 30% setiap transaksi | Ada tarif 15% untuk pengembang kecil dan aturan yang berubah per wilayah |
| HP-155 | Google membayar Apple $20 miliar per tahun | Cek angka dan tahun dari dokumen persidangan |
| HP-160 | 5 miliar HP menjadi e-waste per tahun | Cek tahun dan definisi "terbuang atau mengendap" |
| HP-177 | Wireless charging membuang 40% listrik | Efisiensi bervariasi per model; cek pengukuran |
| HP-193 | Kloning suara dari 15 detik rekaman | Personal Voice Apple memakai rekaman jauh lebih lama; angka berlaku untuk layanan lain |
| HP-012, HP-056, HP-075, HP-022 | HP 2019, harga 18 juta jadi 9 juta, 120W, WhatsApp 30 GB | Angka ilustratif; pakai kasus dan model nyata |
| HP-063, ID-62 | Emas dari HP bekas | Jumlah per HP sangat kecil; tegaskan di naskah |
| ID-4 | Nada dering Nokia = "Gran Vals" Tárrega | Fakta sudah dicatat di sumber; cantumkan rujukan |
| ID-61 | Poco, Redmi, iQOO satu induk | iQOO milik Vivo, bukan grup Xiaomi; koreksi sebelum rekam |
| GL-3, GL-9, GL-15, GL-22, GL-47, GL-49, GL-51, GL-56, GL-77, GL-78 | Angka di joke (unit Razr, 0,11 MP, kerugian Intel, memori Apollo, $99, pendanaan Yo, $50K per hari, pangsa laba, "jutaan kali", jumlah lipatan) | Ditandai `[CEK]` di kolom Catatan humor-global |

Hook yang melebihi batas 12 kata ada 9 dari 200; sisanya sudah ≤ 12. Periksa lagi saat naskah dibuat (aturan hook di idea-bank).

## Catatan perapian

- Semua tabel disatukan ke kolom yang sama dan dikelompokkan per kategori; sebelumnya ada tiga format berbeda yang saling bertabrakan.
- Kode ide diberi prefiks `HP-` karena nomor mentahnya (1-200) bentrok dengan idea-bank. Kode `ID-/GL-` untuk humor dipertahankan sebagaimana riset.
- Tanda kutip dalam hook dilepas (kolom Hook sudah jelas), dan artefak kutip ganda pada GL-16 dan GL-29 dibersihkan.
- Di Top 10 joke, sapaan "lu/gue" dijadikan "kamu" agar konsisten dengan standar naskah blueprint.
- Jumlah episode serial 6 dan 7 dikoreksi mengikuti daftar kode (6 dan 12, bukan 10 dan 8).
- Kolom Humor di tabel ide adalah tautan baru hasil pencocokan topik; hanya pasangan yang jelas yang diisi.
- Catatan `[CEK]` di humor-global ditambahkan saat perapian; catatan lain berasal dari riset.
