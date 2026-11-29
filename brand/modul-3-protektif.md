# Modul 3 · Informatif-protektif (keamanan dan anti-kedok)

Tenang, tegas, bisa dipercaya, "ini yang harus kamu lakukan". Tujuannya penonton bertindak benar, bukan panik. Bahasa visual meminjam standar rambu keselamatan internasional (ISO 3864), karena orang sudah terbiasa membaca warna dan bentuk itu. Token inti ada di [inti-brand](inti-brand.md).

**Konten yang masuk**

- [Bank ide](../research/idea-bank.md): Privasi & data (#17 iklan "tahu" obrolanmu, #19 data bocor), serta ide yang mengajarkan tindakan melindungi diri: #144 Peta dan privasi, #155 GPS bisa dipalsukan, #166 Calo dan bot memborong tiket, #169 Review palsu, #186 Tracking dan privasi.
- [Bank HP](../research/hp-gadget/README.md): Keamanan & privasi, Tips hemat & anti-tipu; serial 4 Awas Kena Retas dan serial 11 Anti-Boncos & Anti-Tipu.

**Referensi untuk dipelajari:** ISO 3864 (arti warna dan bentuk rambu), kampanye keamanan resmi bank atau operator seluler (nada tenang, langkah konkret), Apple HIG (jangan menyampaikan info penting hanya lewat gerakan).

## Token

| Aspek | Nilai |
| --- | --- |
| Latar | Gelap netral `#111418` untuk bagian peringatan, terang paper untuk bagian solusi |
| Peringatan | `warn` `#F5A524` dengan teks ink (9,1:1). Mendekati kuning sinyal ISO `#F9A900`; dipakai satu token agar arti "hati-hati" tidak pecah jadi dua kuning. |
| Larangan / bahaya | `bad` `#E5484D` (versi layar yang lebih terang dari merah sinyal ISO `#9B2423`) |
| Wajib dilakukan | Biru `#2F6FDE` dengan teks putih (4,7:1) |
| Aman / solusi | `good` `#22A06B`. Teks putih hanya untuk teks besar (3,3:1); label kecil pakai ink (5,6:1). |
| Font tambahan | Tidak ada. Hook boleh huruf kapital semua, tapi hanya 1-3 kata. |
| Bentuk | Bahasa bentuk ISO: segitiga = peringatan, lingkaran dengan garis miring = larangan, lingkaran penuh = wajib, persegi = aman atau info. Sudut tegas, radius 8-12 px. |
| Ikon | Garis tebal, mudah dibaca dari jauh, tanpa detail kecil |

## Layout

- **Rambu + kalimat:** ikon rambu besar di atas, satu kalimat instruksi di bawahnya.
- **Mockup HP "tangkapan layar palsu":** SMS, WhatsApp, atau halaman login penipuan dibuat ulang dengan nama brand dan nomor fiktif, diberi watermark "CONTOH PENIPUAN" dan tanda bagian yang mencurigakan.
- **Checklist:** 3 langkah aman, dicentang satu per satu.
- **Bandingkan asli vs palsu:** dua mockup berdampingan, perbedaannya dilingkari.

## Motion dan kamera

- Tegas dan bersih: enter dengan `t.m`, `spring.calm`, tanpa pantulan. Gerak lucu mengurangi rasa serius.
- Kamera: punch-in ke detail yang mencurigakan (link aneh, typo di nama pengirim). Shake hanya sekali, saat "ketahuan". Selebihnya diam agar teks instruksi terbaca.
- Jangan memakai efek berkedip cepat atau layar merah berkedip; tidak nyaman dan berisiko bagi penonton yang sensitif terhadap kilatan.
- Teks instruksi tampil minimal 0,3 detik per kata ditambah 1 detik jeda.
- Tempo: 3-4 detik per visual.

## Suara

- Musik: ambient tegang tapi pelan (pad, pulse rendah) di bagian ancaman, berubah hangat di bagian solusi. Tanpa musik horor.
- SFX inti: notifikasi masuk (pesan penipu), alert pendek (saat bendera merah muncul), check (langkah aman), lock (akun aman).
- Volume SFX alert lebih rendah daripada modul lain agar tidak mengagetkan.
- SFX humor: maksimal 1.

## Humor

Tipis, dan hanya ditujukan ke penipunya, tidak pernah ke korban (misalnya mengomentari tata bahasa penipu yang berantakan). Maksimal satu joke, di luar bagian langkah-langkah. Pakai kolom Catatan di bank humor: baris bertanda "jangan ejek korban" (ID-28, ID-31, ID-33, GL-31) berlaku mutlak.

## Struktur ± 45 detik

| Waktu | Bagian |
| --- | --- |
| 0-3 dtk | **Hook:** contoh pesan penipuan langsung di layar ("Kalau kamu dapat pesan ini, jangan klik.") |
| 3-15 dtk | **Cara kerja penipuannya:** 2-3 tanda bahaya |
| 15-35 dtk | **Yang harus dilakukan:** checklist 3 langkah |
| 35-42 dtk | **Kalau sudah terlanjur:** satu langkah darurat dan ke mana melapor |
| 42-45 dtk | **Outro:** "Kirim ke keluarga yang perlu tahu." |

## Jangan

- Membuat tampilan palsu yang menyerupai brand, bank, atau aplikasi asli secara utuh. Selalu nama fiktif dan label contoh.
- Menampilkan nomor telepon, rekening, atau link yang sungguhan bisa dihubungi.
- Menakut-nakuti tanpa solusi. Setiap peringatan wajib diikuti langkah konkret.
