# Bedah video referensi: `rafale-kri-sriwijaya.mp4`

Analisis ini membedah video [rafale-kri-sriwijaya.mp4](rafale-kri-sriwijaya.mp4) dari kanal YouTube **Kaliber Lab** ([youtube.com/shorts/jIbDP8DRIDw](https://youtube.com/shorts/jIbDP8DRIDw), judul asli *"Kenapa Rafale nggak bisa dipakai di KRI Sriwijaya? #Shorts"*, diunggah 6 Desember 2026; per 15 Desember 2026 tercatat 1.555.100 views dan 24.102 likes dari metadata `yt-dlp`). Video berdurasi sekitar 2 menit 8 detik ini menjelaskan secara teknis dan visual 3D mengapa jet tempur Rafale TNI AU tidak bisa beroperasi dari dek kapal induk KRI Sriwijaya-100.

## Spesifikasi teknis terukur

Data di bawah diambil langsung menggunakan `ffprobe` pada berkas MP4 hasil unduhan format 1080p (`137+140`).

| Parameter | Nilai terukur | Catatan produksi |
| --- | --- | --- |
| Resolusi dan rasio | `1080 x 1920` (9:16 portrait), `SAR 1:1`, `bt709` | Sudah sesuai resolusi master `explainer-engine` (`1080 x 1920`). |
| Frame rate dan durasi | `30 fps` konstan (`3849` frame), video `128,30 detik`, audio `128,36 detik` | Durasi ~2 menit 8 detik untuk explainer mendalam bertempo sedang. |
| Ukuran berkas dan bitrate | `41.947.562` byte (`40,00 MB`), bitrate total `2614 kbps` (video `2479 kbps`, audio `128 kbps`) | Ukuran lebih besar daripada explainer vektor datar karena banyak gerak air laut, bayangan 3D, dan kamera bergerak di hampir seluruh frame. |
| Codec dan container | Video H.264 High (`avc1`, profile 100, `yuv420p`), audio AAC (`mp4a`, `44,1 kHz` stereo), container `isom` (`Lavf61.7.100` saat merge `yt-dlp`) | Kompatibel penuh dengan seluruh pipeline editing dan platform short-form. |
| Pengukuran loudness | Tidak diukur secara instrumen | Build `ffmpeg` bawaan Remotion di mesin lokal tidak menyertakan filter `ebur128`, sehingga angka LUFS tidak diukur. |

## 1. Bedah naskah, struktur penjelasan, dan teknik retensi

Total naskah lisan berjumlah sekitar 250 kata dalam 128 detik (laju bicara rata-rata sekitar 117 kata per menit). Tempo sengaja dibuat tenang dan memberi jeda agar penonton sempat membaca angka jarak dalam meter, label perbandingan teknis (`ILUSTRASI · SKALA SAMA`), serta catatan sumber di sudut layar.

### Kronologi segmen dari awal sampai akhir

| Waktu | Kicker dan judul layar | Ringkasan visual 3D dan isi VO | Teknik retensi dan kejelasan |
| --- | --- | --- | --- |
| `00:00-00:03` | `KL KALIBER LAB` · `RAFALE` lalu `RAFALE + KAPAL INDUK` | Rafale terbang persis di atas dek KRI Sriwijaya-100, lalu melayang di atas tanda tanya oranye di titik pendaratan dek. VO: "Indonesia punya Rafale dan kapal induk. Kenapa nggak bisa digabung?" | Pertanyaan langsung di 3 detik pertama yang mempertemukan dua berita populer di satu layar. |
| `00:04-00:11` | `23.01.2026 · PEKANBARU` (`1..3 RAFALE TIBA`) lalu `24.09.2026 · TANJUNG PRIOK` (`KRI SRIWIJAYA-100 RESMI MASUK TNI AL`) | Tiga Rafale mendarat berurutan di landasan dengan badge nomor `1`, `2`, `3` (`RAFALE B · DUA KURSI`), disambung adegan upacara peresmian KRI Sriwijaya-100 dengan barisan prajurit dan bendera Merah Putih berkibar. | Menanam jangkar waktu dan fakta konkret di awal sebelum masuk ke hitungan teknis. |
| `00:12-00:18` | `<< DI VIDEO SEBELUMNYA` · `BELUM ADA JET DARI DEK INI` lalu `LALU... RAFALE?` | Pemutar video mini (`seekbar` oranye) memutar reka adegan video sebelumnya (`REKONSTRUKSI TANJAKAN`), lalu memotong ke Rafale yang mendekati dek KRI Sriwijaya. | Menghubungkan episode ini dengan episode sebelumnya (*cross-reference*) untuk memicu penonton membuka video lain di kanal. |
| `00:19-00:23` | `COBA KITA UKUR` · `DEK TERBANG KRI SRIWIJAYA` (`±174M`) | Kamera top-down menyorot KRI Sriwijaya dengan pita ukur kuning menyala dari `BURITAN` ke `HALUAN` (`50`, `100`, `150`, berhenti di `±174 M`). | Visualisasi pengukuran langsung di atas kapal membuat angka 174 meter terasa konkret. |
| `00:24-00:37` | `MENURUT DASSAULT` · `LANDASAN BIASA` (`450 M`) lalu `LEWAT DARI HALUAN` (`2,5x DEK`) | Rafale mendarat di landasan darat dengan pita kuning panjang `450 M` (diikuti animasi kawat parasut rem hijau yang dicoret sebagai konteks *"TANPA PARASUT REM"*), lalu pita `450 M` berwarna oranye ditempelkan langsung di atas KRI Sriwijaya hingga memanjang jauh melewati haluan (`1x DEK`, `2x DEK`, `> 2,5 kali dek`). | Perbandingan skala 1:1 ("penggarisnya lewat dari haluan") menjelaskan masalah fisika tanpa rumus rumit. |
| `00:38-00:45` | `ANGIN HALUAN` · `KAPAL MELAJU MELAWAN ANGIN` lalu `PERKIRAAN TETAP LEBIH PANJANG` | Garis arus angin berhembus ke haluan, disusul kotak diagram vektor sederhana (`KECEPATAN PESAWAT` dikurangi `KAPAL + ANGIN`), lalu pita oranye dengan catatan jujur `HITUNGAN KASAR KALIBER LAB · BUKAN DATA RESMI` yang tetap melewati ujung dek. | Mengantisipasi sanggahan komentar ("kan kapal bisa melaju melawan angin!") sekaligus menandai batas antara data pabrikan dan perkiraan pembuat video. |
| `00:46-00:59` | `LALU... KAPAL INDUK PRANCIS BISA?` -> `KAIT EKOR TURUN` -> `KRI SRIWIJAYA TIDAK PUNYA KABEL` | Kamera menyorot Rafale M menurunkan kait ekor oranye menangkap kabel baja di dek kapal induk Prancis dan berhenti di `105 M`, lalu beralih ke dek KRI Sriwijaya tempat garis kabel bayangan meledak/hilang dengan tanda `✗`. | Kontras langsung menjawab pertanyaan "lalu kok Prancis bisa?" lewat satu komponen fisik yang hilang: kait dan kabel penahan. |
| `01:00-01:06` | `DIRANCANG UNTUK HARRIER` -> `MASALAHNYA BUKAN CUMA KABEL` | Model AV-8B Harrier turun tegak lurus (`TURUN TEGAK`) di atas dek KRI Sriwijaya, lalu kembali ke penolakan kabel dengan garis kuning di dek. | Menjelaskan fungsi asli dek pendek kapal induk tersebut sebelum masuk ke masalah kedua. |
| `01:07-01:21` | `RAFALE INDONESIA VERSI DARAT` -> `BEDANYA: RODA DAN KAIT` | Tampilan samping dua pesawat (`RAFALE B · TNI AU` vs `RAFALE M · KAPAL INDUK`), menyorot penguatan roda pendarat dan kait pada versi laut (`DIBUAT UNTUK MENGHANTAM DEK`), lalu menunjukkan Rafale TNI AU di dek kapal dengan label `BUKAN UNTUK DEK KAPAL`. | Membantah solusi instan ("tinggal pasang kabel saja di dek") memakai perbedaan struktur rangka pesawat. |
| `01:22-01:43` | `RAFALE M VERSI LAUT LEWAT TANJAKAN` -> `OKTOBER 2026 PENDARATAN PERTAMA INS VIKRANT` -> `DEK SEPENDEK INI BELUM PERNAH DICOBA` | Rafale M lepas landas dari tanjakan uji darat India (`GOA · JANUARI 2022`), mendarat dengan kabel di INS Vikrant (`29 OKTOBER 2026`), lalu perbandingan top-down skala sama antara INS Vikrant (`262 M`) dan KRI Sriwijaya (`±180 M`). Diakhiri simulasi Rafale TNI AU lepas landas tetapi pita `450 M` tetap tidak muat untuk pulang. | Perbandingan top-down dua kapal (*side-by-side*) dan kalimat ringkas "kalaupun bisa pergi, dia nggak bisa pulang" menutup celah argumen tentang *ski-jump*. |
| `01:44-01:56` | `TANJUNG PRIOK · 24.09.2026` · `JET YANG DIHARAPKAN` (`HARRIER ATAU F-35B`) | Kembali ke upacara peresmian dengan kutipan `LAKSAMANA TNI MUHAMMAD ALI` (`KSAL`), siluet hologram pesawat mendarat tegak (`HARRIER`, `F-35B`) dengan stempel merah `BELUM DIPESAN` dan `TERGANTUNG ANGGARAN`. | Mengembalikan diskusi teknis ke realitas kebijakan dan anggaran pengadaan yang diucapkan pejabat resmi. |
| `01:57-02:08` | `SAMA-SAMA BARU` -> `LANDASAN 450 M / DEK 174 M` -> Loop akhir `DAN ITU SEBABNYA...` | Rafale dan KRI Sriwijaya terbang beriringan dengan tag tanggal, rekap visual pita `450 M` vs `174 M`, lalu pada `02:07` Rafale kembali melintas di atas dek pada posisi identik frame `00:00` dengan VO: *"Dan itu sebabnya, walaupun hari ini..."* yang menyambung langsung ke kalimat `00:00` (*"...Indonesia punya Rafale dan kapal induk. Kenapa nggak bisa digabung?"*). | Rekap dua angka inti + *seamless audio-visual loop* yang mendorong penayangan ulang (*rewatch*). |

### Pola bahasa dan disiplin atribusi

Naskah memakai bahasa Indonesia lisan yang ringkas, lugas, dan menjaga nada objektif sepanjang dua menit. Kekuatan utamanya ada pada disiplin penandaan sumber dan status visual di pojok kiri layar (`ILUSTRASI · LANDASAN GENERIK`, `MENURUT DASSAULT`, `HITUNGAN KASAR KALIBER LAB · BUKAN DATA RESMI`, `MENURUT KEMENTERIAN ANGKATAN BERSENJATA PRANCIS`, `MENURUT AL INDIA`, `ILUSTRASI · BUKAN PESANAN`). Transparansi ini menjaga kredibilitas video di mata audiens militer/teknologi yang kritis sekaligus menghindari klaim berlebihan.

## 2. Bedah gaya visual (3 lapis), komposisi, tipografi, dan audio

Mengacu pada taksonomi tiga lapis di [gaya-visual-per-kategori.md](../gaya-visual-per-kategori.md), video ini memakai kombinasi sekitar 75% Low-Poly / Stylized 3D Motion (pesawat, kapal induk, pelabuhan, lautan, pergerakan kamera 3D bebas) dan 25% Editorial Data-Motion (pita ukur animasi, penomoran jarak meter bergulir, perbandingan top-down kapal skala 1:1, diagram vektor kecepatan, serta label sumber). Dalam peta modul workspace, gaya penceritaan berbasis peristiwa, fakta sejarah/kebijakan resmi, dan penjelasan teknisnya berada di irisan **Modul 1 (Edukasi cara kerja)** dan **Modul 2 (Dokumenter mini)**, dengan elemen perbandingan kubu khas **Modul 4**.

### Anatomi 5 lapisan visual

1. Dunia 3D low-poly bergaya bersih: seluruh objek (Rafale B/M, Harrier, F-35B, KRI Sriwijaya, INS Vikrant, kapal induk Prancis, pangkalan udara, dermaga Tanjung Priok) memakai model poligon sederhana tanpa tekstur foto berat, tetapi dipasangi pencahayaan matahari hangat, bayangan jatuh tajam, jejak buih air laut, dan asap ban mendarat agar tetap terasa hidup.
2. Overlay grafis 2D/3D terukur: pita jarak berwarna kuning dan oranye dengan garis tick per 50-100 meter menempel langsung ke ruang 3D dek kapal dan landasan, disertai efek hologram biru-hijau untuk hal yang masih bersifat hipotesis (kabel bayangan, pesawat Harrier/F-35B yang belum dipesan).
3. Header kiri atas konsisten: kombinasi baris konteks kecil berwarna kuning/oranye (`kicker` seperti `DEK TERBANG KRI SRIWIJAYA`, `MENURUT DASSAULT`) di atas judul putih tebal rata kiri, diimbangi logo watermark kecil `KL KALIBER LAB` di kanan atas.
4. Lencana sumber dan penyangkalan di atas caption: kotak kecil berlatar gelap di kiri bawah panggung (`ILUSTRASI · MODEL SEDERHANA`, `BUKAN DATA RESMI`, `GERAK DIPERLAMBAT`) memisahkan mana fakta resmi dan mana simulasi visual.
5. Caption satu baris pendek di zona tengah-bawah: pil gelap semi-transparan berisi 1 sampai 5 kata dengan warna teks putih untuk kata pengantar dan stabilo blok kuning pada frasa kunci atau pewarnaan oranye pada kata kunci di dalam kotak hitam.

### Desain audio dan karakter VO

Suara narator pria berbahasa Indonesia terdengar tenang, berwibawa seperti presenter dokumenter teknologi/pertahanan, tanpa intonasi heboh. Di bawah narasi mengalir BGM sinematik pelan bertempo stabil ditambah SFX kontekstual yang terukur: deru jet melintas di pembuka dan transisi, bunyi klik atau geser halus saat pita jarak memanjang, bunyi *pop* saat label data muncul, serta suara detak atau gesekan saat kabel penahan dan garis silang muncul.

## 3. Audit safe zone 9:16 terhadap standar `explainer-engine` (`multi`)

Saat diukur terhadap aturan profil `multi` di [inti-brand.md](../../brand/inti-brand.md) (`x 65-940`, `y 270-1250`, rel kanan `x <= 900` untuk `y >= 800`, kanvas `1080 x 1920`), video ini lebih dioptimalkan untuk YouTube Shorts daripada lintas IG/FB Reels.

| Area layar | Kondisi pada `rafale-kri-sriwijaya.mp4` | Risiko di platform 9:16 | Penyesuaian untuk `explainer-engine` (`multi`) |
| --- | --- | --- | --- |
| Header kiri atas dan logo kanan atas | Berada di kisaran `y ~6-15%` (`~115-290 px` pada `1920 px`), logo `KL KALIBER LAB` di kanan atas (`y ~6%`) | Di TikTok (`0-230 px`), IG Reels (`0-270 px`), FB Reels (`0-270 px`), dan YT Shorts (`0-260 px`), kicker teratas dan logo kanan atas rawan tertutup bar pencarian, ikon kamera, atau tombol profil atas. | Mulai teks judul di `y 270-420`, dan pindahkan logo kanal hanya ke fase `OutroLoop` sesuai prinsip tanpa logo di awal video. |
| Objek 3D dan pita ukur tengah | Berada di kisaran `y ~22-72%` (`~420-1380 px`) | Di YouTube Shorts (`bawah 500 px`, batas `y 1420`) seluruh visual 3D masih aman; namun di Instagram dan Facebook Reels (`bawah 670-680 px`), bagian bawah visual di `y > 1250` mulai bersentuhan dengan deskripsi kanal. | Pusatkan objek utama dan label informasi di band stage `y 430-1120` (pusat `y = 790`). |
| Kotak label sumber dan caption | Kotak sumber `ILUSTRASI` berada di sekitar `y ~76-82%` dan pil caption berada di kisaran `y ~83-87%` (`~1590-1670 px`) | Di YouTube Shorts dan TikTok masih terbaca di atas judul video, tetapi di IG Reels dan FB Reels (`y > 1250`) kotak label sumber maupun caption akan tertutup teks caption dan tombol audio/username. | Naikkan caption ke band `y 1130-1245` dan jaga label sumber `<SourceTag>` di dalam area aman `y <= 1120`, `x <= 900`. |

## 4. Inventaris aset, beban produksi, dan perkiraan stack pembuat asli

### Inventaris aset utama

1. Aset 3D dan lingkungan: model low-poly KRI Sriwijaya-100 (beserta detail dek miring, marka jalan, kru dek, dan bangsal pulau), kapal induk Prancis, INS Vikrant, jet Rafale B (dua kursi, livery TNI AU), Rafale M (versi laut dengan kait ekor), AV-8B Harrier, F-35B, lingkungan laut beranimasi gelombang, pangkalan udara generik (menara ATC, pohon palem, landasan), pelabuhan Tanjung Priok (crane biru, gudang, kontainer, bendera), dan landasan tanjakan uji Goa.
2. Aset overlay grafis 2D: sistem header kiri atas, widget mini-player pemutar ulang video sebelumnya (`<< DI VIDEO SEBELUMNYA`), pita pengukur jarak animasi (`44 M -> 174 M`, `90 M -> 450 M`), kotak diagram vektor kecepatan angin, label anotasi panah garis putih, stiker/badge sumber di kiri bawah, dan pil caption stabilo kuning.
3. Aset audio: satu trek VO penuh, satu trek BGM instrumental bertempo stabil, serta efek suara pesawat jet, deru mesin, klik meteran, dan efek penanda visual.

### Perkiraan stack pembuat asli dan relevansi biaya M2

Video ini memakai perenderan **3D Low-Poly (Blender atau Cinema 4D / Unreal)** untuk seluruh adegan kapal, pesawat, dan kamera orbit/top-down, lalu digabung di tahap komposisi (After Effects, Premiere, atau motion engine 2D) untuk menyisipkan header tipografi, widget seekbar video sebelumnya, pita ukur 2D/3D, label atribusi sumber, serta caption kata per kata.

Sesuai catatan kapasitas di [gaya-visual-per-kategori.md](../gaya-visual-per-kategori.md), gaya **Low-Poly 3D penuh** membutuhkan waktu produksi sangat tinggi (estimasi 10-25+ jam per video di MacBook Pro M2 tanpa CUDA/OptiX) dan tidak realistis bila dipaksakan oleh satu orang untuk target 4 video per minggu. Untuk `explainer-engine`, kekuatan konsep video ini lebih tepat diserap pada bagian desain informasi, komposisi perbandingan, dan teknik naskahnya dalam format 2D/2.5D yang ringan dirender.

## 5. Pelajaran dan peta adaptasi ke `explainer-engine`

Pola terkuat dari `rafale-kri-sriwijaya.mp4` yang bernilai tinggi untuk diadaptasi ke `explainer-engine` tanpa harus membangun pipeline 3D penuh:

| Pola unggulan dari `rafale-kri-sriwijaya.mp4` | Cara adaptasi ringan di `explainer-engine` (2D / 2.5D) | Contoh topik target di [roadmap-2026.md](../roadmap-2026.md) |
| --- | --- | --- |
| Perbandingan skala 1:1 secara visual (`174 M` vs pita `450 M`, INS Vikrant `262 M` vs Sriwijaya `±180 M`) | Pakai komponen `Analogy.tsx` atau `FlowDiagram.tsx` dengan bar/pita proporsional dimulai dari nol agar selisih ukuran langsung terlihat tanpa perlu model 3D. | `HP-067` (ukuran sensor kamera 108MP vs 12MP), `NEW-17` (lebar jalan tol vs gerbang macet pada internet 100 Mbps), `HP-012` (HP 2 juta vs flagship lama) |
| Penanda transparansi status visual (`ILUSTRASI`, `BUKAN DATA RESMI`, `MENURUT DASSAULT`) | Gunakan badge label sumber konsisten di dalam batas aman `VisualFrame` (`Stage.tsx`) untuk membedakan data pabrikan resmi dari analogi atau estimasi kanal. | Seluruh episode Modul 2 (Dokumenter mini) dan Modul 4 (Mitos vs Fakta / Adu Fakta) |
| Antisipasi komentar skeptis ("kan kapal bisa melawan angin") lalu uji ulang dengan visual | Masukkan satu beat bantahan singkat di fase tengah `FlowDiagram` atau `Analogy` sebelum masuk ke simpulan akhir. | `HP-064` (mitos beras), `HP-019` (tutup recent apps), `HP-167` (mitos cas 100%) |
| *Seamless loop* kalimat akhir ke kalimat pembuka (`"Dan itu sebabnya, walaupun hari ini..." -> "...Indonesia punya Rafale..."`) | Terapkan pada penutup `OutroLoop.tsx` atau kalimat transisi akhir `naskah.md` bila tidak menutup dengan CTA komentar terpisah, sehingga penonton terdorong memutar ulang detik awal. | Episode edukasi singkat Modul 1 dan Modul 4 yang mengejar completion rate tinggi |
| Struktur pembuktian dua faktor ("bukan cuma A, B juga tidak cocok") | Pecah alasan teknis menjadi dua atau tiga langkah berurutan pada `FlowDiagram.tsx` dengan tempo 2-3 detik per beat dan caption stabilo `Captions.tsx` di `y 1130-1245`. | `HP-011` (cara kerja layar sentuh), `NEW-20` (kenapa WiFi kamar ujung lemot), `NEW-19` (satu cloud tumbang, banyak app ikut error) |
