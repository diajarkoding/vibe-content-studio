# Bedah video referensi: `argosatlas.mp4`

Analisis ini membedah video [argosatlas.mp4](argosatlas.mp4) dari sisi spesifikasi teknis berkas, penulisan naskah 6 bab, gaya visual tiga lapis, kepatuhan safe zone 9:16 terhadap standar `explainer-engine`, inventaris aset, hingga peta adaptasinya ke proyek workspace ini. Video berdurasi sekitar 53 detik dari akun `@sencer.vx` ini mengulas platform peta OSINT `argosatlas.com` yang menghimpun 225 ribu kamera publik, radar pesawat ADS-B, kapal AIS, layer bencana dan infrastruktur, klarifikasi legalitas feed publik, serta batas fitur gratis dan berbayar.

## Spesifikasi teknis terukur

Data di bawah diambil langsung dari pembacaan atom container MP4 (`ftyp`, `mvhd`, `tkhd`, `mdhd`, `stsd`, `stts`) dan properti berkas pada sistem lokal.

| Parameter | Nilai terukur | Catatan produksi |
| --- | --- | --- |
| Resolusi dan rasio | `720 x 1280` (9:16 portrait) | Untuk produksi baru di `explainer-engine`, gunakan `1080 x 1920`. |
| Frame rate dan durasi | `30 fps` konstan (`timescale 15360`, `delta 512`, `1589` frame); video `52,97 detik`, audio `53,08 detik` | Durasi ~53 detik masuk rentang ideal 45-60 detik untuk explainer padat info. |
| Ukuran berkas dan bitrate | `3.613.778` byte (`3,45 MB`), bitrate gabungan rata-rata sekitar `545 kbps` | Ukuran kecil karena visual dibangun dari kartu UI datar, tipografi besar, dan beberapa tangkapan gambar statis. |
| Codec dan container | Container `isom` (`isom/iso2/avc1/mp41`), video H.264 (`avc1`, signature `AVC Coding`), audio AAC (`mp4a`, `48,0 kHz`, frame `2048` sampel khas HE-AAC) | Signature `AVC Coding` dan resolusi `720 x 1280` menunjukkan berkas kemungkinan melewati kompresi ulang platform distribusi. |
| Pengukuran loudness | Tidak diukur secara instrumen | `ffprobe` dan `ffmpeg` tidak terpasang di PATH mesin lokal ini, sehingga pemisahan bitrate per stream dan angka loudness LUFS tidak diukur. |

## 1. Bedah naskah, struktur 6 bab, dan teknik retensi

Naskah penuh berjumlah sekitar 128 kata dalam 53 detik (laju bicara rata-rata sekitar 144 kata per menit). Ritmenya terasa cepat dan rapi karena setiap kalimat langsung memicu kemunculan kartu atau perpindahan polaritas latar dengan jeda singkat antar bab.

### Kronologi 6 bab dari awal sampai akhir

| Bab dan waktu | Tema layar dan posisi avatar | Elemen layar utama | Transkrip kunci dan teknik retensi |
| --- | --- | --- | --- |
| 1. Hook angka dan gratis (`00:00-00:04`, 5 dtk) | Terang (`#F2FAF4`), avatar jubah putih di kiri | Pil alamat `argosatlas.com` (`LIVE · 190+ NEGARA`), counter `000.000` melesat ke `225.321` (`Kamera Publik Live · 23.934 Stream`), inset `LIVE · I-95 BRONX CCTV`, stempel lime `GRATIS DI BROWSER ✓`, bar `TANPA INSTALL APLIKASI | 100% BROWSER`. | "Website ini bisa nunjukin 225 ribu kamera secara live di browser, secara gratis!" Langsung membuka dengan angka besar, bukti gambar peta kota, dan janji akses tanpa biaya. |
| 2. Skala peta utama (`00:05-00:16`, 12 dtk) | Gelap (`#0E1A16`), avatar jubah hitam di kanan | Header `LIVE MAP Argos Atlas` (`190+ NEGARA`), susunan Bento Grid 1+2 bertahap: `225.321 Kamera Jalan & Kota`, `320 JET MILITER / 10.359+ Pesawat (Radar ADS-B Live)`, `AIS MARITIM / 20.729+ Kapal (Laut Real-Time)`. | Menjelaskan nama situs dan memperluas skala cakupan (darat ke udara ke laut) setiap 3-4 detik lewat tiga kartu bertahap. |
| 3. Eskalasi layer OSINT (`00:17-00:26`, 10 dtk) | Terang (`#F2FAF4`), avatar jubah putih di kiri | Header `OSINT Layer Ekstrem` (`REAL-TIME`), Bento Grid 2x2 bertahap: `DARK SHIPS / Matikan Sinyal (AIS Off)`, `16 FRONTLINE / Garis Konflik (1.544 Verified)`, `USGS · NASA / Gempa & Api (NASA FIRMS)`, `KABEL LAUT / Kabel Bawah Laut (2Africa 45K km)`, plus bar `1 PETA BENCANA & INFRASTRUKTUR | INDONESIA: 46 NORMAL`. | Eskalasi ke fitur langka (kapal gelap, garis konflik, titik api satelit, kabel bawah laut) ditambah lokalisasi cepat `INDONESIA: 46 NORMAL` agar terasa relevan bagi penonton lokal. |
| 4. Klarifikasi legalitas (`00:27-00:36`, 10 dtk) | Gelap (`#0E1A16`), avatar jubah hitam di kanan | Header `FAKTA Kenapa Legal?` (`FEED PUBLIK`), blok koreksi `HACK CCTV PRIBADI ✗` dicoret merah mengarah ke `AGREGATOR PUBLIK ✓`, 3 kartu bernomor (`01 CCTV JALAN PUBLIK`, `02 RADAR ADS-B & AIS`, `03 DATA SATELIT & BENCANA`), kotak privasi resmi `argosatlas.com/en/attributions` (`Tanpa pengenalan wajah / pelat nomor`). | Menjawab skeptisisme penonton ("kok bisa legal?") dengan membatalkan dugaan hack lewat visual coret merah dan memaparkan sumber terbuka resminya. |
| 5. Transparansi Gratis vs Pro (`00:37-00:48`, 12 dtk) | Terang (`#F2FAF4`), avatar jubah putih di kiri | Header `JUJUR Gratis vs Pro` (`CEK BATASNYA`), dua kartu sejajar: `GRATIS · €0` (`AKUN LOGIN`: Peta 2D Live Penuh, ada iklan dan kuota kamera harian) vs `PAKET PRO` (`DISTRICT+`: Globe 3D Interaktif, Rekam Kamera & ARGOS AI), plus bar bawah `Buka peta wajib login akun gratis (Google / OTP Email) | TANPA INSTALL`. | Membangun kredibilitas kanal dengan mengungkap batas gratis (iklan, kuota harian, wajib login) sebelum penonton kecewa setelah mencoba sendiri. |
| 6. CTA interaktif (`00:49-00:53`, 5 dtk) | Terang (`#F2FAF4`), avatar jubah putih di tengah diperbesar | Kartu ringkas `argosatlas.com` (`GRATIS 2D`), tombol `Simpan` dan `+ Follow` yang diklik bergantian oleh animasi kursor. | "Simpan video ini biar nggak lupa, dan follow buat update tool AI keren tiap hari!" |

### Pola penulisan dan catatan ketidaksinkronan

Formula naskah bergerak mengikuti alur enam langkah yang rapat: Hook angka dan gratis -> Bukti skala -> Eskalasi fitur langka -> Bantah keraguan legalitas -> Jujur soal batasan paket -> CTA. Penambahan label `INDONESIA: 46 NORMAL` pada detik `00:25` langsung menambat perhatian penonton Indonesia meski peta sumbernya bersifat global.

Terdapat satu ketidaksinkronan kecil di kalimat penutup (`00:50`): VO mengajak penonton follow untuk *"update tool AI keren tiap hari"*, padahal sepanjang video yang diulas adalah peta aggregator OSINT gratis, sedangkan fitur AI (`ARGOS AI`) baru disebut sekilas berada di paket berbayar. Saat mengadaptasi pola ini ke `explainer-engine`, kalimat penutup sebaiknya menempel langsung pada kategori topik yang baru saja dibahas (misalnya tool OSINT, peta publik, atau privasi digital).

## 2. Bedah gaya visual (3 lapis), komposisi, tipografi, dan audio

Mengacu pada kerangka tiga lapis di [gaya-visual-per-kategori.md](../gaya-visual-per-kategori.md), video ini memadukan sekitar 65% gaya Bento Grid & UI-Mockup, 20% Editorial Data-Motion (kartu bernomor, koreksi miskonsepsi, perbandingan dua kolom), dan 15% Modular 2D Cutout Character (avatar presenter). Pola tersebut selaras dengan acuan silang Modul 1 (Edukasi cara kerja layanan web), Modul 4 (perbandingan `Gratis vs Pro` dan klarifikasi miskonsepsi), serta sentuhan Modul 3 (batasan privasi dan transparansi syarat login).

### Lima mekanik visual utama

1. Pembalikan polaritas latar antar-bab: latar bergantian antara hijau pastel sangat terang (`#F2FAF4`) dan hijau emerald sangat gelap (`#0E1A16`) setiap pindah bab (`Terang -> Gelap -> Terang -> Gelap -> Terang`). Perubahan kontras ini menjadi pemisah bab yang jelas tanpa perlu animasi transisi berat.
2. Avatar 2D berganti posisi dan warna kostum: avatar memakai jubah putih saat latar terang dan jubah hitam saat latar gelap, lalu bergantian posisi (`kiri -> kanan -> kiri -> kanan -> kiri -> tengah`). Pil watermark `@sencer.vx` selalu ditempatkan di sisi berseberangan untuk menyeimbangkan ruang bawah.
3. Penggabungan caption di zona atas: alih-alih meletakkan subtitle di bawah atau tengah-bawah, teks lisan ditempatkan di bagian atas layar (`y ~10-16%`) sebagai dua baris tipografi besar. Kata pengantar dibuat lebih redup, sedangkan kata kunci diberi stabilo lime dan ukuran lebih kontras, sehingga area tengah (Bento Grid) dan bawah (avatar) bersih dari tumpukan teks.
4. Kemunculan kartu Bento bertahap sinkron VO: setiap kartu muncul satu per satu tepat ketika poinnya diucapkan (misalnya 4 kartu OSINT di detik `00:17-00:26`), dipadukan rolling counter `000.000 -> 225.321` di detik `00:00-00:02` dan animasi kursor klik tombol `Simpan` dan `+ Follow` di akhir video.
5. Kode warna fungsional konsisten: hijau lime dipakai untuk tag positif, stempel `GRATIS DI BROWSER ✓`, dan highlight caption; merah dipakai untuk miskonsepsi yang dicoret (`HACK CCTV PRIBADI ✗`) dan batasan iklan/kuota; font monospace dipakai untuk alamat web, angka live, dan label teknis.

### Desain audio dan karakter VO

Pengisi suara pria berbahasa Indonesia membawakan naskah dengan tempo bersemangat namun jelas, menaikkan intonasi di kata angka (`225 ribu`, `190 negara`, `10 ribu pesawat`, `20 ribu kapal`) dan kalimat tanya (`"Terus kok bisa legal?"`). Di belakang VO terdapat BGM elektronik ringan bertempo stabil dan SFX tipis (*pop* lembut saat kartu mendarat, *click* saat tombol `Simpan` dan `+ Follow` ditekan).

## 3. Audit safe zone 9:16 terhadap standar `explainer-engine` (`multi`)

Saat diukur terhadap aturan profil `multi` di [inti-brand.md](../../brand/inti-brand.md) (`x 65-940`, `y 270-1250`, rel kanan `x <= 900` untuk `y >= 800`, kanvas `1080 x 1920`), posisi elemen `argosatlas.mp4` sangat kuat di area tengah namun masih punya tiga titik rawan di batas atas, tepi kanan bawah, dan area avatar.

| Area layar | Kondisi pada `argosatlas.mp4` | Risiko di platform 9:16 | Penyesuaian untuk `explainer-engine` (`multi`) |
| --- | --- | --- | --- |
| Teks caption zona atas | Berada di kisaran `y ~10-16%` (setara `~190-305 px` pada `1920 px`) | Baris pertama masuk ke zona UI pencarian/tab atas TikTok (`0-230 px`), IG/FB Reels (`0-270 px`), dan YT Shorts (`0-260 px`). | Turunkan ke band headline `y 270-420`, atau kembalikan caption lisan ke `y 1130-1245` bila memakai pola standar `Captions.tsx`. |
| Panggung Bento Grid tengah | Berada di kisaran `y ~18-60%` (`~350-1150 px`), tetapi sisi kanan kartu baris bawah (terutama grid `2x2` dan kartu `PAKET PRO`) melebar sampai `x ~92-94%` | Secara vertikal 100% bebas dari area caption bawah platform, namun sudut kanan kartu pada `y >= 800` mendekati kolom ikon like/comment/share (`x > 900`). | Bungkus di dalam `VisualFrame` dengan batas lebar `x 65-900` untuk `y >= 800`. |
| Avatar bawah dan watermark | Avatar berdiri di `y ~68-94%` (`~1300-1800 px`) di kiri, kanan, dan tengah | Di IG Reels dan FB Reels (`bawah 670-680 px`, batas `y 1250`), separuh tubuh avatar di posisi kiri tertutup deskripsi/username, sedangkan di posisi kanan tertutup rel tombol aksi. | Pakai ukuran ringkas `<TalkingHead />` (`size = 164`, `y = 1350`) yang hanya mengisi celah aman ambient, dan hindari jangkar `left` untuk profil `ig-reels`/`fb-reels`. |

## 4. Inventaris aset dan perkiraan stack pembuat asli

### Aset sistem dan aset episode

1. Aset sistem reusable: sistem tema dual-polarity (Terang `#F2FAF4` / Gelap `#0E1A16`), komponen caption atas dengan highlight stabilo lime, header pil (`tag` kiri + `judul` + `tag` kanan), kartu Bento 1/2/4 kolom dengan badge sudut dan footer status, rolling counter angka, blok koreksi panah merah ke hijau, baris daftar bernomor (`01..03`), dua kartu perbandingan `Gratis vs Pro`, tombol CTA animasi klik kursor, avatar 2D dengan 2 set kostum (putih/hitam) plus beberapa pose tangan, serta pil watermark kanal.
2. Aset khusus episode: 7 tangkapan layar peta dan antarmuka `argosatlas.com` (peta kota + inset CCTV I-95 Bronx, radar ADS-B pesawat, peta AIS kapal, kartu kapal gelap/garis konflik/USGS-NASA/kabel laut `2Africa`, preview peta 2D vs globe 3D), data statistik terverifikasi per kartu, dan berkas audio VO + SFX.

### Perkiraan stack pembuat asli

Ukuran berkas yang hanya `3,45 MB` untuk 53 detik video penuh animasi UI, mulusnya counter `000.000 -> 225.321`, konsistensi piksel pergeseran tema Terang/Gelap, kemunculan kartu Bento presisi tinggi, serta animasi kursor di akhir mengarah kuat pada pipeline programatik berbasis kode (seperti Remotion atau engine HTML/CSS/React-to-video). Metadata container `isom` dengan signature `AVC Coding` dan resolusi `720 x 1280` menunjukkan berkas tersebut kemungkinan hasil ekspor ulang platform distribusi dari master `1080 x 1920`.

## 5. Pelajaran dan peta adaptasi ke `explainer-engine`

Video ini memberi beberapa pola yang bisa langsung diadaptasi ke `explainer-engine` sambil tetap mematuhi aturan 3 episode (`explainer-engine/AGENTS.md`) dan batas zona `multi`:

| Pola unggulan dari `argosatlas.mp4` | Padanan dan rencana adopsi di `explainer-engine` | Modul / topik target di [roadmap-2026.md](../roadmap-2026.md) |
| --- | --- | --- |
| Pembalikan polaritas latar Terang vs Gelap antar-bab | Dapat diaktifkan lewat prop tema latar per scene di `episode.json` untuk memisahkan fase Hook, Fakta, dan Verifikasi tanpa transisi berat. | Semua modul, terutama Modul 1, 3, dan 4 |
| Avatar berganti posisi kiri/kanan dan berpindah ke tengah saat Outro | Sudah didukung langsung oleh `<TalkingHead />` dengan `NarratorCue.moveTo` (glide `Easing.inOut(Easing.cubic)` + *banking* halus). | Semua episode ber-narrator |
| Kartu Bento 2x2 bertahap dan dua kartu perbandingan `Gratis vs Pro` | Untuk 1-2 episode, susun dari `Analogy` atau `FlowDiagram`; jadikan komponen `BentoGridCard` terpisah hanya jika dipakai >= 3 episode. | `NEW-05` (Google biasa vs AI Search), `NEW-15` (OTP SMS vs Authenticator vs Passkey), `HP-067` (108MP vs 12MP) |
| Blok koreksi miskonsepsi (`X` dicoret merah mengarah ke `✓` hijau) | Sangat efektif untuk membuka segmen klarifikasi mitos atau cara kerja legal/aman menggunakan `Analogy` atau `FlowDiagram`. | `HP-128` (bukan sadap mic, tetapi tracking), `NEW-18` (di mana sebenarnya Cloud berada), serial *Mitos HP Dibongkar* |
| Simulasi kursor menekan tombol `Simpan` / CTA | Dapat ditambahkan di dalam `OutroLoop` setelah logo dan sonic logo muncul pada fase penutup (di luar 3 detik awal). | Seluruh episode serial edukasi dan tips praktis |
