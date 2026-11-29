# Modul 4 · Pemandu keputusan (mitos dan perbandingan)

Jujur, tajam, seru seperti pertandingan, "oke, jadi aku harus pilih yang mana". Visualnya data dan putusan: siapa unggul di aspek apa, dan apa verdict akhirnya. Token inti ada di [inti-brand](inti-brand.md).

**Konten yang masuk**

- [Bank ide](../research/idea-bank.md): hampir tidak ada ide yang murni mitos atau perbandingan. Kandidat yang bisa dikemas begini: #58 Kenapa iPhone mahal, #64 Arti chat biru dan hijau, #170 Gratis ongkir tidak gratis, #174 Voucher 50% tidak terasa separuh harga, #167 Harga beda di marketplace.
- [Bank HP](../research/hp-gadget/README.md): Mitos vs fakta, Perbandingan (serial 9 Mitos HP Dibongkar dan serial 10 Adu Fakta Gadget), plus ide AI di HP yang membandingkan fitur berguna dengan gimmick (serial 12).

**Referensi untuk dipelajari:** format "vs" di channel review teknologi (layar dibelah, skor per kategori), format mitos vs fakta (cap MITOS atau FAKTA yang jelas), prinsip grafik jujur dari dunia data visualization.

## Token

| Aspek | Nilai |
| --- | --- |
| Latar | paper terang, atau `#F2F3F5` netral agar kedua kubu terlihat setara |
| Kubu A | Biru `#3D7BFF` |
| Kubu B | Oranye `#D9480F`. Pasangan biru-oranye tetap bisa dibedakan kebanyakan penderita buta warna, tidak seperti merah-hijau. |
| Verdict | `good` `#22A06B` ✓ untuk fakta atau pemenang; `bad` `#E5484D` ✗ untuk mitos; abu-abu `#5F6670` untuk "tergantung" |
| Font tambahan | Tidak ada. Angka spesifikasi selalu JetBrains Mono agar digitnya sejajar. |
| Bentuk | Kartu spesifikasi radius 20 px, bar horizontal, cap atau stempel bersudut miring untuk MITOS/FAKTA |
| Ikon | Ikon kategori yang seragam (kamera, baterai, layar, harga), satu set untuk semua video perbandingan |

Catatan kontras: teks kecil di atas `#F2F3F5` pakai ink (16,8:1) atau abu-abu `#5F6670` (5,2:1). Biru kubu A (3,5:1) dan oranye kubu B (3,9:1) hanya untuk teks besar, ikon, dan bar; putih di atas oranye 4,3:1 (teks besar saja).

## Layout

- **Split atas-bawah:** A di atas, B di bawah (lebih cocok untuk 9:16 daripada kiri-kanan). Label nama selalu di posisi yang sama.
- **Ronde per kategori:** satu kategori per layar, bar kedua kubu, lalu poin ke pemenang.
- **Papan skor:** skor kumulatif kecil di pojok atas (tetap di dalam safe zone).
- **Mitos-fakta:** pernyataan mitos besar, cap ✗ MITOS, lalu penjelasan singkat dan cap ✓ FAKTA.
- **Verdict akhir:** "Pilih A kalau kamu … / Pilih B kalau kamu …", bukan sekadar satu pemenang.

### Aturan grafik jujur

- Bar selalu dimulai dari nol. Sumbu yang dipotong membuat selisih kecil tampak besar.
- Satuan selalu ditulis (mAh, W, Rp), dan sumber angka dicantumkan dengan `<SourceTag>`.
- Kalau perbedaannya tidak terasa dalam pemakaian sehari-hari, katakan itu dengan jelas.

## Motion dan kamera

- Energik: bar tumbuh dengan `enter` selama `t.l`. Cap MITOS/FAKTA masuk dengan `spring.pop` dan punch-in kecil.
- Kamera: pan atas-bawah antar kubu, punch-in ke angka pemenang, shake ringan saat cap mendarat.
- Pola transisi yang sama setiap ronde (misalnya wipe diagonal) agar penonton mengenali struktur ronde.
- Tempo: 2-3 detik per visual, tetapi angka harus tampil ≥ 1,5 detik setelah selesai bergerak.

## Suara

- Musik: beat bersemangat seperti acara kuis atau game show, 110-128 BPM.
- SFX inti: ding benar, buzzer salah (volume pelan), stamp untuk cap, tick skor bertambah, drumroll pendek sebelum verdict.
- SFX humor: maksimal 3.

## Humor

Leluasa: relatable ("kita semua pernah percaya mitos ini") dan self-deprecating ("aku dulu juga nutup semua aplikasi biar hemat baterai"). Boleh reaction meme sebagai cutaway 1-2 detik. Baris siap pakai: kategori Mitos dan Perbandingan di bank humor.

## Struktur ± 45 detik

**Perbandingan**

| Waktu | Bagian |
| --- | --- |
| 0-3 dtk | **Hook:** "A atau B? Jawabannya bukan yang kamu kira." |
| 3-35 dtk | **Ronde:** 3 kategori, ± 10 detik per kategori |
| 35-42 dtk | **Verdict bersyarat** |
| 42-45 dtk | **Outro** + pertanyaan untuk kolom komentar |

**Mitos**

| Waktu | Bagian |
| --- | --- |
| 0-3 dtk | **Mitosnya** |
| 3-10 dtk | Kenapa banyak orang percaya |
| 10-30 dtk | **Fakta + cara kerjanya** |
| 30-40 dtk | Yang sebaiknya dilakukan |
| 40-45 dtk | **Outro** |

## Jangan

- Menyatakan pemenang mutlak kalau jawabannya "tergantung kebutuhan".
- Memakai warna merek asli kedua produk sebagai warna kubu. Tetap biru-oranye channel.
- Menulis angka dari ingatan tanpa sumber.
