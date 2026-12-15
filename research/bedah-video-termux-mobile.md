# Bedah video referensi: `termux-mobile.mp4`

Analisis ini membedah video [termux-mobile.mp4](video-reference/termux-mobile.mp4) dari sisi spesifikasi teknis berkas, penulisan naskah, gaya visual dan audio, kepatuhan safe zone 9:16 terhadap standar `explainer-engine`, inventaris aset, hingga perkiraan stack pembuat asli dan cetak biru replikasinya. Video ini merupakan tutorial teknis berdurasi hampir dua menit tentang cara mengubah HP Android lama menjadi server file pribadi memakai enam perintah Termux (`copyparty`, `termux-wake-lock`), akses Wi-Fi lokal, dan `Tailscale`.

## Spesifikasi teknis terukur

Data di bawah diambil langsung dari pembacaan atom container MP4 (`ftyp`, `mvhd`, `tkhd`, `mdhd`, `stsd`, `stts`) dan properti berkas pada sistem lokal.

| Parameter | Nilai terukur | Catatan produksi |
| --- | --- | --- |
| Resolusi dan rasio | `720 x 1280` (9:16 portrait) | Untuk produksi baru di `explainer-engine`, gunakan `1080 x 1920`. |
| Frame rate dan durasi | `30 fps` konstan (`timescale 15360`, `delta 512`, `3292` frame); video `109,73 detik`, audio `109,85 detik` | Durasi ~1 menit 50 detik cocok untuk tutorial langkah demi langkah yang padat tanpa jeda kosong. |
| Ukuran berkas dan bitrate | `4.608.160` byte (`4,39 MB`), bitrate gabungan rata-rata sekitar `336 kbps` | Ukuran sangat ringan karena seluruh visual berupa vektor datar dan mockup UI tanpa footage kamera. |
| Codec dan container | Container `isom` (`isom/iso2/avc1/mp41`), video H.264 (`avc1`, signature `AVC Coding`), audio AAC (`mp4a`, `44,1 kHz`, ukuran frame `2048` sampel khas HE-AAC) | Signature `AVC Coding` dan resolusi `720 x 1280` menandakan berkas kemungkinan sudah melewati kompresi ulang platform distribusi. |
| Pengukuran loudness | Tidak diukur secara instrumen | `ffprobe` dan `ffmpeg` tidak terpasang di PATH mesin lokal ini, sehingga pemisahan bitrate video terhadap audio dan angka loudness LUFS tidak diukur. |

## 1. Bedah naskah, alur tutorial, dan teknik retensi

Video membagi tutorial menjadi 9 segmen berurutan yang membungkus 6 perintah inti Termux ditambah penjelasan penggunaan, keamanan password, kestabilan proses di latar belakang, akses luar jaringan via Tailscale, dan peringatan baterai. Total naskah lisan berjumlah sekitar 230 kata dalam 110 detik (laju bicara rata-rata sekitar 125 kata per menit karena diselingi jeda singkat untuk animasi ketik terminal dan demonstrasi browser).

### Kronologi segmen dari awal sampai akhir

| Waktu | Judul layar kiri atas | Tracker progres | Ringkasan visual dan isi VO | Teknik retensi dan kejelasan |
| --- | --- | --- | --- | --- |
| `00:00-00:06` | `HP lama nganggur? Jadi server pribadi` | Pil `cuma 6 perintah` lalu `PERINTAH 0/6` | HP berdebu dan bersarang laba-laba berubah menyala (`SERVER ON`, `online :3923`), lalu 6 kartu bernomor `1` sampai `6` mengipas di tengah layar. VO: "Pernah kepikiran, HP lama yang udah nggak kepake bisa jadi server pribadi? Caranya cuma butuh enam perintah." | Hook visual kontras langsung di detik 0 (HP mati berdebu ke server aktif) disertai janji angka konkret "6 perintah". |
| `00:07-00:13` | `Termux: terminal Linux di HP` | `PERINTAH 0/6` (0/6 titik aktif) | Layar HP menampilkan antarmuka `F-Droid` mencari `termux`, progress bar `Memasang... 16%` sampai `90%` lalu tombol `BUKA`. Pil bawah HP berganti dari `Termux = terminal Linux di Android` ke `Root? nggak perlu ✓`. | Menjawab keraguan pemula sejak awal (sumber install jelas dan tanpa root) sebelum perintah pertama diketik. |
| `00:14-00:26` | `Pasang server file di HP` | `PERINTAH 1/6` ke `2/6` | Masuk layar terminal Termux. Pembesar perintah di bawah layar menampilkan ketikan `pkg install python python-pip` (output mock `python 3.14.18` dan `python-pip 26.3.1`), lalu `pip install copyparty` dengan progress bar hijau `100%`. | Kotak pembesar perintah membuat flag dan nama paket terbaca jelas meski teks asli di dalam mockup terminal berukuran kecil. |
| `00:27-00:39` | `Pasang server file di HP` | `PERINTAH 3/6` ke `4/6` | Ketikan `termux-setup-storage` memunculkan dialog izin sistem Android (`Izinkan`) yang otomatis tertekan. Lanjut `cd ~/storage/shared`, lalu empat kartu folder (`DCIM`, `Documents`, `Download`, `Pictures`) muncul mengapit HP. | Setiap perintah CLI langsung diterjemahkan ke dampak nyata di HP lewat dialog izin dan ikon folder yang akrab. |
| `00:40-01:00` | `Jalankan server + password` | `PERINTAH 5/6` | Ketikan `copyparty --qr -a usop:rahasia -v .::rw,usop` dibedah satu per satu dengan pil penjelas (`--qr = kode QR`, `-a = akun + password`, `-v = folder + izin`). Muncul overlay `akun: usop` dengan 3 lencana (`baca ✓`, `upload ✓`, `orang lain ✗`), lalu terminal menampilkan QR code dan alamat `http://192.168.1.34:3923/` disertai pil `Server hidup di port 3923 ✓`. | Mengurai perintah CLI panjang menjadi tiga bagian kecil dan memvisualkan aturan akses agar penonton tidak sekadar menyalin tanpa paham. |
| `01:01-01:14` | `Buka dari laptop lewat Wi-Fi` | `PERINTAH 5/6` | Layout melebar menjadi laptop di kiri dan HP di kanan terhubung panah putus-putus `Wi-Fi yang sama`. Kursor laptop mengetik `192.168.1.34:3923`, login, membuka folder `Download/`, mengunduh `catatan.pdf`, dan mengunggah `laporan.docx` hingga muncul badge `+1 file di HP` dan `terupload ✓`. | Pembuktian dua arah (download dan upload) memperlihatkan manfaat praktisnya sebelum masuk ke peringatan teknis. |
| `01:15-01:22` | `Password itu wajib` | `PERINTAH 5/6` | Dua kartu bersebelahan: sisi kiri berbingkai merah `TANPA password` (HP tetangga, laptop tamu, HP adik, dan usop semua bisa `baca ✓`/`lihat ✓`), sisi kanan berbingkai hijau `DENGAN password` (tiga perangkat lain diblokir `403 ✗`, hanya `usop` yang masuk). | Perbandingan biner merah terhadap hijau membuat risiko keamanan jaringan lokal langsung terlihat dalam 7 detik. |
| `01:23-01:31` | `Biar server nggak dimatikan` | `PERINTAH 6/6` | Sesi baru mengetik `termux-wake-lock`, notifikasi Android `wake lock aktif` muncul, layar HP meredup namun status `layar mati, server tetap jalan ✓`. Kabel charger tercolok di bawah HP, lalu layar berpindah ke pengaturan `Baterai aplikasi` memilih opsi `Tidak dibatasi`. | Menutup masalah klasik Android yang sering mematikan proses latar belakang setelah layar terkunci. |
| `01:32-01:41` | `Dari luar rumah? Pakai Tailscale` | `PERINTAH 6/6` | Diagram dua gedung: `RUMAH` (server + router) dan `KANTOR / KAFE` (laptop). Koneksi awal gagal (`x nggak bisa`), lalu muncul badge `Tailscale` akun sama (`U`) pada kedua perangkat. Garis terowongan biru `terenkripsi` menghubungkan keduanya ke `100.x.y.z:3923` dengan badge router `tanpa diatur ✓`. | Memberi jalur lanjutan bagi penonton yang ingin akses jarak jauh tanpa perlu konfigurasi port forwarding router. |
| `01:42-01:49` | `Hati-hati, baterai menggembung` lalu `HP lama kerja lagi!` | `PERINTAH 6/6` | X-ray baterai oval di tengah HP menggelembung disertai ikon segitiga peringatan kuning dan pil `dicas terus -> bisa menggembung`. Frame terakhir kembali ke layar `SERVER ON` dengan tombol CTA kuning `Simpan videonya`. | Mengakhiri tutorial dengan pengingat keselamatan hardware yang jujur lalu CTA simpan agar video masuk daftar rujukan penonton. |

### Pola bahasa dan catatan perbaikan VO

Naskah memakai bahasa Indonesia lisan yang santai dan langsung (`"udah nggak kepake"`, `"nggak perlu root"`, `"tinggal izinkan"`, `"kebagi"`), sehingga materi CLI Linux tidak terasa kaku bagi pengguna HP biasa. Setiap istilah teknis langsung diikuti fungsi nyatanya, misalnya menjelaskan bahwa `copyparty` adalah program server file yang ringan dan `cd ~/storage/shared` adalah folder tempat foto serta dokumen disimpan.

Ada dua titik pengucapan di audio yang bisa diperbaiki bila naskah sejenis diproduksi di workspace ini:

1. Pada detik `00:33`, perintah `cd ~/storage/shared` terbaca `"cd storage shared"` tanpa menyebut tanda tilde (`~`) atau garis miring, padahal di layar tertulis lengkap `~/storage/shared`.
2. Pada detik `00:46`, flag `-v .::rw,usop` terdengar rapat saat mengeja titik, titik dua ganda, dan koma sekaligus.

Jika diadaptasi ke pipeline `explainer-engine`, pemisahan `vo` (teks baku untuk caption) dan `ttsText` (ejaan lisan plus `<short pause>`) akan menjaga teks perintah di layar tetap persis sementara pelafalan TTS lebih natural dan tidak terburu-buru.

## 2. Bedah gaya visual, tata letak, dan audio

Mengacu pada kerangka tiga lapis di [gaya-visual-per-kategori.md](gaya-visual-per-kategori.md), video ini memakai kombinasi sekitar 70% gaya UI-Mockup & Kinetic Typography, 20% Flat 2D Vector (latar ruangan, dialog izin, baterai), dan 10% Technical Line Art / Diagram Jaringan (aliran Wi-Fi, matriks akses tanpa/dengan password, dan terowongan Tailscale). Dalam klasifikasi brand workspace, strukturnya paling dekat dengan Modul 1 (Edukasi cara kerja dan panduan praktis), meminjam disiplin kejelasan kode terminal dari Modul 5 serta rambu peringatan Modul 3 pada segmen keamanan password dan baterai menggembung.

### Anatomi 6 lapisan komposisi

1. Latar ruangan flat 2D konstan: dinding krem muda, rak buku plus pot tanaman di kiri atas, jendela langit berawan di kanan atas, dan meja kayu horizontal di sepertiga bawah. Latar tidak pernah berganti sepanjang 109 detik sehingga perpindahan antara tampilan HP, laptop, dan diagram tetap terasa berada di satu ruang yang sama.
2. Header kiri atas dua baris: baris pertama berwarna gelap (konteks topik) dan baris kedua berwarna biru atau hijau (judul langkah atau hasil).
3. Tracker progres persisten: pil gelap `PERINTAH X/6` di bawah header dengan enam titik indikator yang berubah warna hijau bertahap dari `0/6` hingga `6/6`.
4. Panggung utama adaptif: berubah bentuk sesuai kebutuhan penjelasan, mulai dari satu HP di tengah (`00:00-01:00`, `01:23-01:31`, `01:42-01:49`), pasangan laptop dan HP (`01:01-01:14`), dua kartu perbandingan akses (`01:15-01:22`), hingga kartu diagram dua gedung (`01:32-01:41`).
5. Pembesar perintah (`Command Zoom Bar`): pita gelap lebar di depan mockup HP yang menampilkan perintah yang sedang diketik dengan ukuran huruf jauh lebih besar daripada isi layar terminal, ditambah pil anotasi kecil tepat di atas argumen CLI (`--qr`, `-a`, `-v`).
6. Caption satu baris berstabilo kuning: memakai pil gelap dengan teks putih dan sorot blok kuning pada kata yang sedang terucap (rata-rata 1 sampai 4 kata per tampilan).

### Desain audio dan karakter VO

Pengisi suara pria berbicara dengan tempo sedang, intonasi datar-hangat yang mantap, dan artikulasi konsonan yang bersih pada nama paket (`Termux`, `F-Droid`, `copyparty`, `Tailscale`). Audio musik latar dan SFX nyaris tidak terdengar atau sangat tipis di bawah suara bicara, sehingga pendengar yang menyimak sambil mempraktikkan perintah di HP tidak terganggu efek suara berlebihan.

## 3. Audit safe zone 9:16 terhadap standar `explainer-engine`

Saat dibandingkan dengan acuan profil `multi` di [inti-brand.md](../brand/inti-brand.md) (`x 65-940`, `y 270-1250`, rel kanan `x <= 900` untuk `y >= 800`, kanvas `1080 x 1920`), tata letak asli `termux-mobile.mp4` punya beberapa titik yang rawan tertutup antarmuka aplikasi media sosial bila langsung diunggah lintas platform.

| Area layar | Kondisi pada `termux-mobile.mp4` | Risiko di platform 9:16 | Penyesuaian untuk `explainer-engine` (`multi`) |
| --- | --- | --- | --- |
| Header kiri atas | Baris pertama judul berada di kisaran `10-18%` tinggi frame (setara `y ~190-340` pada `1920 px`) | Di TikTok (`0-230 px`), IG Reels (`0-270 px`), FB Reels (`0-270 px`), dan YT Shorts (`0-260 px`), baris pertama judul sangat mepet atau terpotong bar pencarian dan tab atas. | Tempatkan judul dan tracker progres di band headline aman `y 270-420`. |
| Caption bawah | Pil caption berada di kisaran `74-78%` tinggi frame (setara `y ~1420-1500` pada `1920 px`) | Masih aman di TikTok dan YouTube Shorts, tetapi tertutup teks deskripsi dan username pada Instagram Reels (`bawah 670 px`, batas `y 1250`) serta Facebook Reels (`bawah 680 px`, batas `y 1240`). | Naikkan caption ke band `y 1130-1245` pada profil `multi`, atau render versi per platform dengan `--profile all-platforms`. |
| Tepi kanan panggung | Kartu folder `Download`/`Pictures` (`00:36`), kartu hijau `DENGAN password` (`01:20`), dan ikon segitiga kuning (`01:43`) melebar mendekati tepi kanan frame (`x > 920`) | Tumpuk atau berhimpitan dengan tombol like, komentar, dan share pada `x > 900` untuk area bawah (`y >= 800`). | Kunci seluruh komponen dan ikon informasional di dalam `VisualFrame` (`x 65-900` untuk `y >= 800`). |
| Kredensial contoh di demo | Memakai akun contoh `usop:rahasia` (fiktif) | Aman dari kebocoran data asli, namun penonton pemula bisa menyalin password `rahasia` secara harfiah untuk server nyata. | Tambahkan satu baris catatan singkat di layar agar penonton mengganti sandi contoh dengan password acak sebelum dipakai. |

## 4. Inventaris aset dan arsitektur komponen

Bila format tutorial teknis ini direplikasi sebagai template di workspace, asetnya terbagi dua:

### Aset sistem yang dapat dipakai ulang lintas episode

1. Latar ruangan flat 2D atau backdrop tema editorial yang konsisten sepanjang video.
2. `PhoneMockup` dengan beberapa state layar: layar mati retak/berdebu, launcher toko aplikasi (`F-Droid`), emulator terminal (`Termux`), dialog izin sistem Android, layar pengaturan baterai, dan status aktif (`SERVER ON`).
3. `StepProgressHUD`: pil penghitung langkah (`PERINTAH 0/6` hingga `6/6`) dengan indikator titik progres.
4. `CommandZoomBar`: kotak zoom perintah CLI dengan kursor ketik dan pil anotasi argumen yang menyorot flag tertentu.
5. `LaptopBrowserMockup`: bingkai browser untuk simulasi halaman login, daftar folder, dan animasi upload/download berkas.
6. `SecurityCompareCards`: panel perbandingan dua kondisi (kiri merah dilarang/berisiko vs kanan hijau aman) lengkap dengan garis koneksi node perangkat.
7. `NetworkTunnelDiagram`: diagram dua lokasi dengan garis koneksi putus-putus dan jalur terowongan terenkripsi.
8. `BatterySwellOverlay` dan badge peringatan segitiga.
9. Lapisan caption satu baris dengan sorot kata aktif.

### Aset dan data khusus episode

1. Daftar 6 string perintah Termux beserta deskripsi flag (`--qr`, `-a`, `-v`).
2. Data dummy simulasi: nama aplikasi `Termux` dan paket `copyparty`, versi mock `python 3.14.18` / `python-pip 26.3.1`, tanggal `2026-12-14`, nama berkas `catatan.pdf` dan `laporan.docx`, serta alamat IP contoh (`192.168.1.34:3923` dan `100.x.y.z:3923`).
3. Berkas audio narasi (`vo/scene-NN.wav`) dan timestamp kata hasil alignment.

## 5. Perkiraan stack pembuat asli dan cetak biru replikasi di `explainer-engine`

### Indikasi stack pembuat asli

Empat bukti langsung dari hasil pemeriksaan visual dan berkas menunjukkan video ini hampir pasti dirender secara programatik berbasis kode (seperti Remotion atau engine HTML/SVG-to-video), bukan rekaman layar manual yang diedit di timeline GUI:

1. Ukuran berkas hanya `4,39 MB` untuk durasi `109,85 detik` (~`336 kbps` gabungan) karena seluruh permukaan UI bersih tanpa noise piksel rekaman layar kamera HP asli.
2. Seluruh antarmuka (`F-Droid`, terminal Termux, dialog izin Android, pengaturan baterai, dan browser laptop) digambar sebagai komponen vektor tajam dengan font sans-serif dan monospace yang konsisten.
3. Terminal dan halaman web menampilkan data terprogram yang fiktif/terjadwal: `python 3.14.18`, `python-pip 26.3.1`, serta tanggal berkas `2026-12-14` pada daftar folder `copyparty`.
4. Pergerakan kamera layout (HP menggeser ke kanan saat laptop masuk), perubahan angka `PERINTAH X/6`, serta posisi pil caption dan pembesar perintah berada pada koordinat piksel yang seragam dari awal sampai akhir.

Metadata `AVC Coding` tanpa tag encoder `Lavf`/`Remotion` pada container `isom` dan resolusi turun ke `720 x 1280` menandakan berkas sumber aslinya kemungkinan sudah diekspor ulang lewat sistem distribusi atau kompresor pihak ketiga.

### Peta replikasi di `explainer-engine`

Sebagian besar arsitektur visual video ini langsung kompatibel dengan `explainer-engine`:

| Kebutuhan di video referensi | Padanan yang sudah ada di `explainer-engine` | Tambahan bila direplikasi (aturan 3 episode) |
| --- | --- | --- |
| Kanvas 9:16 + batas safe zone | `layoutProfiles.ts` (`multi`, `full`, atau profil per platform) + `SafeZoneOverlay` | Tidak perlu baru; cukup pakai `useLayoutProfile()`. |
| Mockup HP dan layar aplikasi | `MockupMotion.tsx` (pola `<PhoneMockup>` di brand kit) + `VisualFrame` | Varian state terminal, dialog izin Android, dan pengaturan baterai bila akan dipakai berulang. |
| Pembesar perintah dan anotasi flag | Belum ada komponen khusus pembesar CLI | Bangun `CommandZoomBar` hanya jika minimal 3 episode tutorial CLI/prompt membutuhkannya; untuk 1-2 episode, susun dari kartu teks dan `FlowDiagram`. |
| Tracker langkah `PERINTAH X/6` | Belum ada tracker titik langkah persisten di header | Bisa ditambahkan sebagai prop opsional di `Headline` atau HUD episode bila seri tutorial multi-langkah dijadikan serial tetap. |
| Perbandingan aman vs bahaya dan diagram Tailscale | `FlowDiagram` (dengan `nodeLabels` di `episode.json`) dan `Analogy` | Sudah cukup memakai `Analogy` (perbandingan 2 kartu) dan `FlowDiagram` (alur jaringan rumah ke kantor). |
| Caption satu baris stabilo kuning | `Captions.tsx` + `npm run ep:captions` (Whisper + DP alignment) | Sudah sesuai aturan maksimal 3 kata / 20 karakter di `y 1130-1245`; hanya tinggal memisahkan `vo` dan `ttsText` untuk baris CLI. |
| Avatar pendamping (opsional) | `TalkingHead` (`y = 1350`, `size = 164`) + `npm run ep:lipsync` | Bisa ditambahkan di zona ambient bawah bila ingin menyamakan persona kanal utama. |

### Penerapan ke backlog konten workspace

Pola visual `termux-mobile.mp4` (panggung UI-Mockup + Command/Input Zoom Bar + perbandingan risiko 2 kartu + diagram jaringan sederhana) sangat cocok diadopsi untuk episode tutorial praktis dan edukasi sistem di [roadmap-2026.md](roadmap-2026.md), terutama slot seperti `NEW-14` (cara cek email atau nomor HP di kebocoran data), `NEW-06` (cara cek syarat dan ketentuan memakai AI di HP), `NEW-15` (perbandingan login OTP SMS vs authenticator vs Passkey), serta `NEW-01` (trik menulis prompt 3 lapis agar jawaban AI tidak ngawur). Untuk mengganti perintah CLI yang spesifik pada audiens awam, `CommandZoomBar` tinggal diubah menjadi `PromptZoomBar` atau `UrlZoomBar` agar isi input di HP tetap terbaca tajam di layar 9:16 tanpa merusak safe zone profil `multi`.
