# Modul 2 · Dokumenter mini (sejarah dan bisnis)

Hangat, bernuansa arsip, "ada cerita di balik ini". Tanpa wawancara atau footage sendiri, visual bertumpu pada foto arsip, peta, garis waktu, dan headline koran yang dianimasikan. Token inti ada di [inti-brand](inti-brand.md).

**Konten yang masuk**

- [Bank ide](../research/idea-bank.md): Symbian, HP Java, BlackBerry, Huawei tanpa Android, serta ide sejarah di Sejarah seluler (#38 telepon genggam pertama, #40 video call sebelum WhatsApp, #46 SMS lahir 1992).
- [Bank HP](../research/hp-gadget/README.md): Sejarah & nostalgia, Industri & bisnis; serial 1 Mesin Waktu HP dan serial 8 Skandal & Bisnis HP.

**Referensi untuk dipelajari:** efek Ken Burns (pan dan zoom pelan di foto diam saat footage tidak tersedia), Johnny Harris (peta beranimasi, tekstur kertas, garis waktu), Vox (riset yang disusun menjadi penjelasan visual).

## Token

| Aspek | Nilai |
| --- | --- |
| Latar | Kertas hangat `#EFE6D6`, atau gelap `#1F1B16` untuk bagian dramatis |
| Teks | Tinta `#1F1B16` di latar terang (13,8:1) |
| Aksen | Merah arsip `#B23A2E` untuk penanda tahun, lingkaran, coretan (4,8:1 di atas kertas) |
| Warna era | Foto lama di-grade sepia atau desaturasi 60-80%. Masa kini berwarna penuh agar perpindahan waktu terlihat jelas. |
| Font tambahan | Serif untuk judul dan tahun: Fraunces atau Libre Caslon (OFL). Caption tetap Inter. |
| Bentuk | Kertas sobek, selotip, lingkaran spidol, foto berbingkai polaroid. Sudut tajam atau radius kecil (4 px). |
| Tekstur | Grain film 3-5% + tekstur kertas dengan blend multiply atau screen |

## Layout

- **Garis waktu horizontal:** tahun besar dengan serif, kamera pan dari kiri ke kanan.
- **Papan bukti:** foto, kliping, dan logo ditempel di papan, dihubungkan benang merah.
- **Peta:** zoom dari Indonesia ke kota, dengan penanda dan label tahun.
- **Headline koran:** potongan judul berita dibuat ulang sendiri (jangan menyalin halaman koran asli), kata kunci di-highlight.
- **Grafik naik-turun:** pangsa pasar atau jumlah pengguna dari tahun ke tahun.

## Motion dan kamera

- Durasi lebih panjang: elemen masuk `t.l` (15 frame), transisi `t.xl`. Easing `move` dan `spring.calm`, tanpa pantulan.
- Kamera Ken Burns di setiap foto: zoom 1,00 → 1,10 atau pan pelan sepanjang scene. Arah gerak foto berurutan sebaiknya bergantian (kiri→kanan, lalu kanan→kiri).
- Transisi: match cut (logo lama berubah jadi logo baru), film burn tipis, atau geser kertas.
- Tempo: 3-5 detik per visual, lebih pelan dari modul lain tetapi tetap ada gerak kamera agar tidak terasa diam. Blueprint menyarankan perubahan visual tiap 1,5-3 detik; pakai ujung bawah rentang ini (3 detik) dan tambahkan gerak di dalam visual.

## Suara

- Musik: sinematik minimalis (piano, string, pulse rendah), 70-90 BPM, mood berubah di titik balik cerita.
- SFX inti: kertas dibalik, mesin tik, shutter kamera, riser menjelang titik balik, hit rendah saat jatuhnya sebuah brand.
- Ambience: dengung era tertentu jika relevan (modem dial-up, nada dering lama).
- SFX humor: maksimal 1-2 per video.

## Humor

Analogi dan personifikasi yang kering dan ironis: "BlackBerry waktu itu yakin keyboard fisik tidak akan pernah mati." Jangan menertawakan orang yang kehilangan pekerjaan atau korban sebuah kegagalan. Baris siap pakai: kategori Sejarah dan Industri di bank humor.

## Struktur ± 45 detik

| Waktu | Bagian |
| --- | --- |
| 0-3 dtk | **Hook:** kontras "dulu vs sekarang" ("Tahun 2009 semua orang punya ini. Sekarang?") |
| 3-15 dtk | **Masa jaya:** angka atau momen puncak |
| 15-30 dtk | **Titik balik:** apa yang berubah (musik dan warna ikut berubah) |
| 30-40 dtk | **Akhir dan pelajaran:** satu kalimat makna |
| 40-45 dtk | **Outro** |

## Jangan

- Mencampur fakta dan dugaan tanpa penanda. Pakai `<SourceTag>` untuk tahun dan angka.
- Memakai logo atau foto produk dengan cara yang memberi kesan didukung atau disponsori brand tersebut.
- Foto orang sungguhan tanpa hak pakai; gunakan siluet atau ilustrasi (lihat `../assets/LICENSES.md`).
