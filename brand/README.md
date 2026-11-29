# Design system & brand kit per jenis konten

Disusun 29 Nov 2026. Satu master brand plus 5 sub-brand (satu per jenis konten). Inti brand menjaga channel dikenali di semua video; tiap modul hanya mengganti warna aksen, tempo, gaya kamera, suara, dan dosis humor.

| File | Isi |
| --- | --- |
| [inti-brand.md](inti-brand.md) | Prinsip, warna, tipografi, caption, safe zone, motion, kamera, audio, komponen bersama |
| [modul-1-edukasi.md](modul-1-edukasi.md) | Edukasi (cara kerja) |
| [modul-2-dokumenter.md](modul-2-dokumenter.md) | Dokumenter mini (sejarah dan bisnis) |
| [modul-3-protektif.md](modul-3-protektif.md) | Informatif-protektif (keamanan dan anti-kedok) |
| [modul-4-keputusan.md](modul-4-keputusan.md) | Pemandu keputusan (mitos dan perbandingan) |
| [modul-5-observasi.md](modul-5-observasi.md) | Observasi dan di balik layar (perilaku dan vibe coding) |
| [sumber.md](sumber.md) | Daftar rujukan standar dan praktik komunitas |

## Cara pakai

- **Tidak boleh berubah antar jenis konten:** logo, font utama, gaya caption, safe zone, sonic logo, karakter suara narator, warna brand `#3D7BFF`, dan target −14 LUFS.
- **Berubah per jenis konten:** warna aksen dan latar, tempo motion, perilaku kamera, musik dan SFX, struktur durasi.
- **Dasar angka:** batas baku (safe zone, kontras, kecepatan caption, loudness, durasi motion) diambil dari sumber di [sumber.md](sumber.md). Kode HEX, pilihan font, dan durasi per modul adalah usulan awal yang boleh diganti selama aturannya dipatuhi.
- **Untuk Remotion:** tiap tabel token bisa dipindah ke `theme.ts` (master) dan `themes/<jenis>.ts` (override per modul). Itu belum dikerjakan; lihat [selisih dengan engine](#selisih-dengan-engine-saat-ini).

## Memilih modul untuk sebuah ide

Satu pertanyaan: **video ini menjawab apa?**

| Pertanyaan yang dijawab | Modul |
| --- | --- |
| "Kok bisa begitu?" (cara kerja) | 1 Edukasi |
| "Bagaimana ceritanya dulu?" (sejarah, bisnis, kejatuhan) | 2 Dokumenter mini |
| "Apa yang harus kulakukan supaya aman?" | 3 Informatif-protektif |
| "Benar atau salah? Pilih yang mana?" | 4 Pemandu keputusan |
| "Ini aku banget" atau "begini rasanya membuatnya" | 5 Observasi & BTS |

### Peta bank ide ([idea-bank.md](../research/idea-bank.md), 196 ide)

| Kategori / tema | Modul | Pengecualian |
| --- | --- | --- |
| Aplikasi ↔ server, Chat & notifikasi, Internet & infrastruktur, Error & crash, Lokasi & sensor, AI & rekomendasi, Belanja & uang | 1 | - |
| Maps, GPS, Cuaca, Tiket, Belanja, Tracking, Notifikasi banjir dan tag massal, Aplikasi sehari-hari | 1 | #144, #155, #166, #169, #186 → 3; #167, #170, #174 → 4 |
| Android, iPhone, iOS | 1 | #58, #64 → 4 bila dikemas sebagai verdict |
| Sejarah seluler | 1 | #38, #40, #46 → 2 |
| Symbian, HP Java, BlackBerry, Huawei tanpa Android | 2 | - |
| Privasi & data | 3 | #18 Lelang iklan → 1 |
| HP & performa | 5 | - |

Bank ide praktis tidak berisi modul 4; modul itu terutama dilayani bank HP.

### Peta bank HP ([hp-gadget](../research/hp-gadget/README.md), 200 ide, 12 serial)

| Serial | Modul |
| --- | --- |
| 1. Mesin Waktu HP | 2 |
| 2. Bedah Isi HP | 1 |
| 3. Di Balik Layar OS | 1 |
| 4. Awas Kena Retas | 3 |
| 5. Psikologi & Kebiasaan HP | 5 |
| 6. Tantangan Vibe Coding | 5 |
| 7. Rahasia Dapur Developer | 5 |
| 8. Skandal & Bisnis HP | 2 |
| 9. Mitos HP Dibongkar | 4 |
| 10. Adu Fakta Gadget | 4 |
| 11. Anti-Boncos & Anti-Tipu | 3 |
| 12. Realita AI di HP | 1 untuk cara kerja; 4 untuk "berguna atau gimmick"; 5 untuk HP-094 |

Satu serial = satu modul = satu template komposisi, sesuai [strategi](../research/hp-gadget/strategi.md#serial-playlist).

## Ringkasan 5 modul

Contekan saat membuka proyek video baru.

| Aspek | 1 Edukasi | 2 Dokumenter mini | 3 Informatif-protektif | 4 Pemandu keputusan | 5 Observasi & BTS |
| --- | --- | --- | --- | --- | --- |
| Rasa | Terang, ramah | Hangat, arsip | Tenang, tegas | Seru, jujur | Santai, cepat |
| Latar | `#F7F8FA` terang | `#EFE6D6` kertas | `#111418` gelap → terang | `#F2F3F5` netral | `#0D1117` editor |
| Aksen | Biru + kuning | Merah arsip `#B23A2E` | Warna rambu ISO | Biru vs oranye | Lime + ungu |
| Font tambahan | - | Serif (Fraunces) | - | Mono untuk angka | Mono untuk kode |
| Bentuk | Bulat, r 24-32 | Kertas, polaroid, r 4 | Bentuk rambu, r 8-12 | Kartu + bar, r 20 | Jendela app, r 12-16 |
| Tekstur | Tidak ada | Grain + kertas | Tidak ada | Tidak ada | Tidak ada |
| Spring | Pop lembut (d 12-15) | Calm (d 200) | Calm (d 200) | Pop (d 10) untuk cap | Cepat, banyak hard cut |
| Durasi per visual | 2-3 dtk | 3-5 dtk | 3-4 dtk | 2-3 dtk | 1-2 dtk |
| Kamera andalan | Zoom bertingkat | Ken Burns, pan timeline | Punch-in ke tanda bahaya | Pan antar kubu | Punch-in, speed ramp |
| Musik | Lo-fi cerah 90-110 BPM | Sinematik 70-90 BPM | Ambient tegang → hangat | Game show 110-128 BPM | Lo-fi / synthwave 85-100 BPM |
| SFX khas | Pop, ding | Kertas, mesin tik | Notifikasi, alert, lock | Stamp, buzzer, drumroll | Keyboard, error, record scratch |
| Humor | Analogi, personifikasi | Ironi kering | Tipis, ke penipu saja | Relatable, self-deprecating | Paling bebas |
| Maks. SFX humor | 2 | 1-2 | 1 | 3 | 4-5 |

Yang selalu sama di kelima modul: logo, Plus Jakarta Sans (hook + caption) + JetBrains Mono, gaya caption (stabilo `accent`, satu baris, maks 3 kata), warna brand `#3D7BFF` di progress bar, safe zone + pemetaan zona, sonic logo, suara narator, dan −14 LUFS.

## Sinkronisasi dengan engine saat ini

Aturan dasar (safe zone ketat `x 65-940, y 270-1250`, [pemetaan zona](inti-brand.md#pemetaan-zona-layar-916), schema `module`, caption) sudah tersinkronkan dengan `explainer-engine` (`src/theme/tokens.ts` → `safeZone`, `zones`). Beberapa penyesuaian tema lanjutan per modul masih berupa opsi:

| Hal | Engine sekarang | Brand kit | Catatan |
| --- | --- | --- | --- |
| Warna dasar | Latar gelap `#0F172A`, palet makna + `good`/`warn`/`brand`/`accent` | `ink #0E1220`, `brand #3D7BFF`, latar tergantung modul | Opsional pisahkan ke `themes/<modul>.ts` |
| Arti warna | Biru = data, oranye = pengguna, merah = error | Hijau = benar, merah = salah; biru juga brand, "wajib" (modul 3), kubu A (modul 4) | Lihat keputusan terbuka 2 |
| Font | `system-ui`, satu font | Plus Jakarta Sans, Inter, JetBrains Mono | Perlu memuat font di Remotion |
| Komponen | HookTitle, FlowDiagram, Analogy, OutroLoop; aturan "3 episode" | `<Camera>`, `<LowerThird>`, `<PhoneMockup>`, `<SourceTag>`, `<ProgressBar>` | Bangun bertahap, bukan sekaligus |

## Keputusan terbuka

1. **Pasang tema per modul (`themes/<modul>.ts`) ke engine atau tidak.** Saat ini palet dasar engine sudah mendukung `good`, `warn`, `brand`, dan `accent`; override latar terang/kertas per modul bisa ditambahkan bertahap.
2. **Biru memikul empat arti** (brand, data di modul 1, "wajib" di modul 3, kubu A di modul 4), sedangkan prinsip kit menyatakan arti warna tidak boleh membingungkan. Opsi: kubu A di modul 4 memakai warna lain (mis. ungu `#7C5CFF`), atau biru modul 1 dijadikan "data" saja dan diberi label.
3. ~~Tiga keluarga font di satu frame.~~ **Selesai:** caption memakai Plus Jakarta Sans Bold, jadi hook + caption satu keluarga dan angka JetBrains Mono keluarga kedua.
4. **Tempo visual vs blueprint.** Blueprint (A3) menyarankan perubahan visual tiap 1,5-3 detik `[ESTIMASI]`; modul 2 dan 3 memakai 3-5 dan 3-4 detik. Sudah dikompromikan dengan gerak kamera di dalam visual; evaluasi lewat retensi setelah 10-15 video.
5. **Durasi ± 45 detik** vs target blueprint 50-65 detik dan saran durasi per platform (25-58 detik) di [strategi](../research/hp-gadget/strategi.md). Struktur fase di modul diperlakukan sebagai proporsi, bukan batas mutlak.
6. **Suara narator tetap belum dipilih.** Kit mensyaratkan satu suara untuk Indonesia dan satu untuk Inggris. Arah aksen (Sunda Priangan) dan keputusan persona ada di [aksen-sunda-vo](../research/aksen-sunda-vo.md#9-keputusan-terbuka).
7. **Logo dan sonic logo belum ada.** Kit mengatur pemakaiannya (hanya di `<Outro>`), tetapi aset belum dibuat; simpan di `../assets/` beserta lisensinya.

## Catatan perapian

Teks dan angka sumber dipertahankan; perubahan berikut dibuat saat perapian:

- Dokumen satu halaman dipecah jadi inti + 5 modul; tiap modul diberi bagian **Konten yang masuk** yang dipetakan ke kedua bank ide.
- Klaim "56 ide" untuk modul Edukasi dihapus karena tidak cocok dengan bank di repo; modul kini dipetakan dari kategori yang ada.
- Semua rasio kontras palet inti dihitung ulang (cocok). Ditambahkan pasangan yang dipakai modul tetapi belum dicek: ink di atas good/bad/warn, palet modul 2 dan 5, dan kubu A/B modul 4.
- Modul 3: kuning ISO `#F9A900` diganti token `warn` `#F5A524` (aturan inti: `warn` tidak boleh diubah modul). Teks putih di atas hijau hanya untuk teks besar karena rasionya 3,3:1.
- Caption: kecepatan BBC dikoreksi dari "sekitar 0,3 detik per kata" menjadi 0,33-0,38 detik (160-180 kata/menit); batas 42 karakter per baris dikoreksi karena tidak muat di lebar aman pada 60-68 px (± 22-24 karakter, perkiraan).
- Ditambahkan prinsip 5 (tanpa logo di 3 detik pertama) dari blueprint A4, dan rujukan ke aturan "3 episode" untuk komponen baru.
- Batas humor per modul disambungkan ke [humor-pola](../research/hp-gadget/humor-pola.md#dosis-humor-per-modul).
