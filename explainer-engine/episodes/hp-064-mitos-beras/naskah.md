# Naskah · hp-064-mitos-beras · Mitos HP kena air masuk beras

- **Ide #:** HP-064 (Serial 9: Mitos HP Dibongkar · Pilar 1: Mitos vs Fakta)
- **Modul Brand:** 4 (Pemandu Keputusan: Mitos vs Fakta) · **Layout Profile:** `multi`
- **Accent Preset:** `sunda-priangan` (6 partikel / 155 kata: `teh` 1x, `sok` 1x, `mah` 2x, `pisan` 1x, `atuh` 1x; 0 partikel di instruksi keselamatan Scene 06; lolos tes telinga nasional)
- **Target Durasi:** 55-65 detik · **Total Kata `vo`:** 155 kata

## 3 Opsi Hook (<= 12 kata · Tanpa Jargon)

1. **[Direkomendasikan · Paradoks]** `HP nyemplung air langsung masukin beras? Mesinnya teh malah makin rusak.` (11 kata)
2. **[Skala]** `Angin kipas biasa mengeringkan HP basah hampir dua kali lebih cepat.` (11 kata)
3. **[Ternyata]** `Apple sendiri sudah melarang keras kebiasaan mengubur HP basah di beras.` (11 kata)

## Struktur Ringkas (Modul 4 · Mitos vs Fakta)

| Scene | Fase | Fokus Visual (Animasi + `<TalkingHead />`) |
| --- | --- | --- |
| 01 | Mitosnya | HP jatuh ke air, panah menuju mangkuk beras, cap miring `MITOS` (`#E5484D`) |
| 02 | Kenapa Dipercaya | Tangan panik buka toples beras, balon kepercayaan `Beras = Serap Air?` |
| 03 | Fakta Uji Nyata | Bar grafik jujur mulai dari 0: `Udara Terbuka 7,6 ml` (`#22A06B`) vs `Beras Mentah 4 ml` (`#D9480F`), cap `FAKTA` |
| 04 | Bahaya Residu + Humor | Zoom ke lubang charger: debu pati + tetesan air jadi adonan, stiker `Nasi Uduk?`, ikon peringatan Apple |
| 05 | Cara Kerja Korosi | Analogi berdampingan: handuk basah di toples tertutup vs mesin HP lembap mulai berkarat |
| 06 | Langkah Aman | Checklist 3 langkah berurutan: matikan HP, tepuk port ke bawah, taruh tempat berangin (`30 menit - 24 jam`) |
| 07 | Larangan & Outro | Ikon hair dryer dicoret merah (`PANAS = SEGEL RUSAK`), ajakan polling komentar |

## Naskah `vo` (1 Baris = 1 Scene = 1 File VO · Bersih untuk `captions.json`)

1. `HP nyemplung air langsung masukin beras? Mesinnya teh malah makin rusak.`
2. `Begitu HP jatuh ke air, refleks kita sok langsung buka tempat beras. Banyak orang percaya beras mah ampuh tarik air dari dalam mesin.`
3. `Padahal, uji Gazelle selama 24 jam kasih bukti jelas. Udara terbuka menguapkan 7,6 mililiter air. Beras mentah cuma 4 mililiter, lambat pisan.`
4. `Parahnya lagi, debu pati beras gampang nyangkut di lubang charger. Kena sisa air, jadinya lengket kayak adonan nasi uduk. Apple sendiri sampai melarang keras cara ini.`
5. `Bayangin handuk basah yang kamu tutup rapat di toples. Airnya terjebak di dalam. Di mesin HP, sisa air ini mah cepat bikin korosi.`
6. `Jadi kalau HP kena air, langsung matikan dulu. Tepuk pelan dengan lubang charger menghadap bawah. Taruh di tempat kering berangin, tunggu 30 menit sampai 24 jam.`
7. `Jangan pakai pengering rambut, panasnya bisa merusak segel dalam. Tahan dulu atuh niat buka tempat beras. Kamu dulu pernah ikut kubur HP di beras?`

## Sumber Fakta (Terverifikasi)

- **Apple Support** - *If you see a liquid-detection alert on your iPhone* (larangan memasukkan iPhone ke beras karena partikel beras bisa merusak; tepuk pelan dengan konektor menghadap bawah; diamkan di area kering berangin minimal 30 menit hingga 24 jam; hindari sumber panas luar dan udara bertekanan): `https://support.apple.com/en-us/102643`
- **iFixit** - *Don't Put Your Device in Rice. Here's Why...* & *Rice Is for Dinner, Not Repair* (debu dan pati beras masuk ke celah perangkat, sementara beras memperlambat penguapan sehingga korosi terus berjalan): `https://www.ifixit.com/News/11874/don-t-put-your-device-in-rice-heres-why` & `https://www.ifixit.com/News/18529/rice-is-for-dinner-not-repair`
- **Gazelle Sponge Test (2014)** - Uji pengeringan 24 jam pada spons basah: udara terbuka menguapkan 7,6 ml air, silika gel 6,1 ml, dan beras putih mentah hanya 4,0 ml.

## Catatan Layer S3 (untuk Caption / Pinned Comment)

- Air di dalam PCB yang masih teraliri arus baterai memicu korosi elektrolitik pada jalur tembaga dan kaki IC, sehingga mematikan HP segera adalah langkah paling menentukan.
- Langkah pengeringan berangin berlaku untuk air tawar bersih. Jika HP terkena air laut, air kolam berklorin, atau minuman manis, residu garam dan gula tetap tertinggal setelah kering dan butuh pembersihan papan sirkuit memakai isopropil alkohol 90%+ oleh teknisi.
- Panas dari pengering rambut berisiko melunakkan lem gasket tahan air (water-resistance seal) dan merusak komponen sensitif di sekitar baterai serta layar.
