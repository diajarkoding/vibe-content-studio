# Bedah video referensi: `sebelum-nonton-doomsday.mp4`

Analisis ini membedah video [sebelum-nonton-doomsday.mp4](video-reference/sebelum-nonton-doomsday.mp4) dari sisi penulisan naskah, gaya visual dan audio, inventaris aset, alur produksi, hingga perkiraan tools pembuat asli serta opsi replikasinya di `explainer-engine`.

## Spesifikasi teknis terukur

Data di bawah diambil langsung menggunakan `ffprobe` dari berkas sumber.

| Parameter | Nilai terukur | Catatan produksi |
| :--- | :--- | :--- |
| Resolusi dan rasio | `720 x 1280` (9:16 portrait) | Progressive, `yuv420p`, `bt709`. Untuk produksi baru, naikkan ke `1080 x 1920`. |
| Frame rate dan durasi | `30 fps`, `171,70 detik` (`5151` frame) | Sekitar 2 menit 51,7 detik, cocok untuk format rekap berseri. |
| Video codec dan bitrate | H.264 High (`avc1`, profile 100), `1648 kbps` | Ukuran total file `36,90 MB` (`36.896.511` byte), bitrate total `1718 kbps`. |
| Audio stream | AAC (`mp4a`, HE-AAC profile 4), `44,1 kHz` stereo, `64,5 kbps` | Durasi audio `171,82 detik`. |
| Metadata dan loudness | Container `isom`, encoder `AVC Coding` | Metadata tidak mencantumkan nama software editor. Build `ffmpeg` lokal tidak menyertakan filter `ebur128` atau `loudnorm`, jadi tingkat LUFS tidak diukur. |

## 1. Bedah penulisan naskah dan struktur storytelling

Video ini merangkum 19 judul Marvel Cinematic Universe (MCU) menuju *Avengers: Doomsday* dalam format berseri. Part 1 membahas Berkas `01/19` sampai `10/19`, yang mencakup penutup Fase 3, seluruh Fase 4, dan pembuka Fase 5.

### Kronologi segmen dari awal sampai akhir

| Segmen dan waktu | Judul dan label layar | Ringkasan isi dan kutipan kunci VO | Teknik retensi dan humor |
| :--- | :--- | :--- | :--- |
| `00:00-00:11` Hook dan premis | `SEBELUM NONTON AVENGERS: DOOMSDAY PART 1` | "Lupa apa saja yang terjadi setelah Endgame? Wajar. Marvel rilis lebih cepat daripada kita sempat nonton. Ini rangkuman kilatnya sebelum Avengers: Doomsday. Plus kita hitung setiap kali Doctor Doom nongol. Gas!" | Pertanyaan empatik langsung di detik pertama, janji daftar 19 judul, lalu gamifikasi radar `DOOM TERDETEKSI`. |
| `00:12-00:46` Berkas `01/19` | *Avengers: Endgame* (`2019 • FILM`, `FASE 3`) | Tony Stark gugur ("I am Iron Man"), Natasha gugur demi Soul Stone, Steve kembali ke masa lalu dan mewariskan perisai ke Sam Wilson. Masuk ke twist *Endgame Encore* 2026: rekaman bunker Bruce Banner, suara Doom, Hulk mengaum, Banner lenyap, tinggal rune hijau di lantai (`DOOM TERDETEKSI #1`). Suara palu di akhir kredit ternyata Doom menempa topengnya sendiri. | Twist segar di tengah segmen pembuka dan punchline meta tentang aktor ganda: "Pemerannya sama-sama Robert Downey Jr. Jadi ya, masih satu bengkel." |
| `00:47` Intertitle fase | `FASE 4: MULTIVERSE SAGA DIMULAI (BERKAS 02-09)` | Layar merah penuh tanpa VO panjang sebagai pemisah bab. | Reset visual cepat sebelum masuk rangkaian serial dan film baru. |
| `00:48-01:05` Berkas `02/19` | *WandaVision* (`2021 • SERIAL DISNEY+`, `FASE 4`) | Wanda menyulap satu kota jadi sitkom, bangkit sebagai Scarlet Witch, menemukan Darkhold, dan kehilangan anak-anaknya. Vision versi putih terbang entah ke mana. | Humor ringan "Healing paling ekstrem" plus open loop lewat kalimat "Simpan dulu, nanti dia balik" dan pita `LANJUT DI BERKAS 18`. |
| `01:06-01:15` Berkas `03/19` | *The Falcon and the Winter Soldier* (`2021 • SERIAL DISNEY+`, `FASE 4`) | Sam Wilson resmi menjadi Captain America baru. John Walker dicopot lalu direkrut menjadi U.S. Agent. | Punchline dunia kerja untuk perubahan status Walker: "Pindah kerja tanpa wawancara!" |
| `01:16-01:28` Berkas `04/19` | *Loki Season 1* (`2021 • SERIAL DISNEY+`, `FASE 4`) | Loki ditangkap TVA, lalu Sylvie membunuh He Who Remains sehingga timeline langsung bercabang tanpa kendali. | Komentar kasual "yang birokrasinya bikin pusing tujuh keliling" untuk meringkas konsep TVA yang rumit. |
| `01:29-01:38` Berkas `05/19` | *Shang-Chi and the Legend of the Ten Rings* (`2021 • FILM`, `FASE 4`) | Shang-Chi mewarisi Ten Rings yang memancarkan sinyal aneh. Sinyal itu diselidiki oleh Wong, Bruce Banner, dan Captain Marvel. | Julukan jenaka untuk tim penyelidik: "tim paling overqualified sedunia". |
| `01:39-01:51` Berkas `06/19` | *Spider-Man: No Way Home* (`2021 • FILM`, `FASE 4`) | Mantra Doctor Strange gagal dan membuka pintu multiverse. Tiga generasi Spider-Man (Tobey, Tom, Andrew) bertemu, lalu Peter merelakan seluruh dunia melupakan dirinya. | Referensi budaya pop internet: "meme saling tunjuk jadi kenyataan" disertai sticky note hijau bertulis `MEME JADI NYATA`. |
| `01:52-02:08` Berkas `07/19` | *Doctor Strange in the Multiverse of Madness* (`2022 • FILM`, `FASE 4`) | Memperkenalkan *Incursion* sebagai tabrakan dua semesta. Wanda meruntuhkan Gunung Wundagore dan tampak tewas tertimpa reruntuhannya, lalu Clea merekrut Strange membereskan *Incursion*. | Analogi jalan tol untuk menjelaskan istilah fiksi ilmiah: "Bayangkan tabrakan beruntun di jalan tol, tapi skalanya alam semesta." Ditambah sticky note `INGAT TEMPAT INI`. |
| `02:09-02:19` Berkas `08/19` | *Thor: Love and Thunder* (`2022 • FILM`, `FASE 4`) | Jane Foster gugur sebagai Mighty Thor, lalu Thor mengadopsi Love, putri mantan musuhnya, Gorr. | Punchline penutup segmen yang akrab di telinga penonton lokal: "Dewa petir resmi jadi bapak-bapak." |
| `02:20-02:31` Berkas `09/19` | *Black Panther: Wakanda Forever* (`2022 • FILM`, `FASE 4`) | Setelah T'Challa wafat, Shuri menjadi Black Panther baru dan melawan Namor, raja bawah laut bersayap di pergelangan kaki. | Komentar kering menyambung detail desain karakter: "Iya, di kaki. Hemat tempat." |
| `02:32` Intertitle fase | `FASE 5: MULTIVERSE SAGA BERLANJUT (BERKAS 10-15)` | Layar merah penuh sebagai pembatas sebelum masuk Fase 5. | Memberi jeda ritme agar penonton sadar progres sudah berganti fase. |
| `02:33-02:43` Berkas `10/19` | *Ant-Man and the Wasp: Quantumania* (`2023 • FILM`, `FASE 5`) | Scott Lang mengalahkan satu varian Kang di Quantum Realm, tetapi masih ada ribuan Kang lain yang menunggu. | Penutup ringkas yang mudah diingat: "Kalah satu, datang seribu." |
| `02:44-02:51` Penutup dan cliffhanger | `SKOR SEMENTARA DOOM TERDETEKSI: 1` dan `BERSAMBUNG... LANJUT KE PART 2` | Kamera mundur ke papan gabus penuh; poster 01-10 dibuat redup, sedangkan poster 11-19 tetap terang dengan stempel `+3 LAGI` dan `DI PART 2`. | Hook lanjutan yang memberi alasan konkret untuk menonton bagian berikutnya. |

### Pola penulisan dan gaya bahasa

Setiap berkas berdurasi 10 sampai 18 detik (kecuali Berkas 01 yang membawa dua twist tambahan) dan selalu memakai pola tiga ketukan: sebut judul dan format rilis, padatkan satu atau dua poin plot yang berdampak ke cerita besar, lalu tutup dengan analogi, komentar kering, atau pengingat ke episode berikutnya.

Naskah penuh berjumlah sekitar 335 kata dalam 171 detik. Laju bicara efektifnya sekitar 120 kata per menit, namun tetap terasa cepat karena ada jeda untuk efek suara, kutipan dialog singkat, dan perpindahan kamera. Kalimat dibuat pendek, rata-rata 5 sampai 12 kata, memakai bahasa Indonesia lisan yang santai tanpa imbuhan kaku. Penulis juga menggabungkan tiga mekanik agar penonton bertahan sampai akhir: penanda progres `BERKAS XX/19`, radar hitung `DOOM TERDETEKSI`, serta rujukan ke depan seperti `LANJUT DI BERKAS 18` dan `+3 LAGI DI PART 2`.

## 2. Bedah style visual, tipografi, kamera, dan audio

### Konsep papan investigasi dan cut-in

Tulang punggung visualnya adalah papan gabus investigasi (*corkboard evidence board*), lengkap dengan foto polaroid, pin berwarna, catatan tempel, kartu indeks bergaris, stempel karet bernoda (*grunge stamp*), dan benang merah penghubung. Saat ada momen yang butuh tekanan emosi atau penjelasan konsep, visual langsung beralih penuh layar (*full-bleed cut-in*), seperti latar topeng besi Doctor Doom di awal dan akhir Berkas 01, tampilan rekaman `REC` ala CCTV di bunker Bruce Banner, cuplikan adegan penuh untuk U.S. Agent, cabang timeline Loki, Ten Rings, Mighty Thor, serta diagram 2D dua bola semesta untuk *Incursion*.

### Palet warna fungsional

Warna di video ini dibagi berdasarkan peran informasinya:

- Latar papan gabus: cokelat hangat bertekstur dengan vignette gelap di tepi agar foto di tengah selalu menonjol.
- Merah investigasi: dipakai untuk benang penghubung, pita judul di atas poster, stempel status utama (`GUGUR`, `RESMI`, `DICOPOT`, `DITANGKAP`, `DIKALAHKAN`), blok highlight caption, dan layar pemisah antar-fase.
- Hijau neon radar: khusus untuk elemen yang terhubung ke ancaman Doctor Doom, yaitu panel `DOOM TERDETEKSI`, rune sihir di lantai bunker, garis penanda `TEWAS?` atau target tertentu, serta stempel `TOPENG DOOM` dan `+3 LAGI`.
- Stasioneri pastel dan kertas: bingkai foto putih, sticky note kuning, pink, dan hijau mint, serta kartu indeks putih bergaris tipis untuk catatan fakta tambahan.

### Sistem kamera 2.5D dan HUD tetap

Seluruh poster dan foto disusun di atas satu bidang papan gabus virtual yang luas. Perpindahan antar-poin memakai gerakan pan dan zoom cepat mengikuti tarikan benang merah dengan *motion blur* ringan. Di awal dan akhir video, kamera ditarik jauh ke belakang (*zoom out*) agar penonton melihat keseluruhan peta 19 berkas sekaligus.

Di bagian atas layar terdapat HUD tiga pil yang bertahan hampir di seluruh segmen papan gabus: nomor progres `BERKAS XX/19` dengan animasi angka bergulir saat berganti bab, status `● DOOM 0` (berubah menjadi `● DOOM 1` setelah radar menyala), dan label `FASE 3`, `FASE 4`, atau `FASE 5`.

### Tipografi dan tata letak caption

Caption ditempatkan di zona tengah-bawah layar (sekitar 62% sampai 72% tinggi frame), terdiri dari satu sampai dua baris singkat berisi 1 hingga 4 kata per tampilan. Huruf memakai sans-serif tebal kapital semua (*all caps*) dengan bayangan gelap agar tetap terbaca di atas foto atau papan gabus. Kata yang sedang diucapkan mendapat kotak sorot merah di belakangnya, sementara nama tokoh atau istilah kunci diberi warna teks kuning, misalnya `TONY STARK`, `ENDGAME`, `SCARLET WITCH`, atau `QUANTUM REALM`. Judul adegan penting di luar papan memakai teks putih besar di area tengah atas, seperti `TEN RINGS`, `INCURSION`, atau `U.S. AGENT`.

### Desain audio dan karakter VO

Voice over dibawakan oleh suara pria berbahasa Indonesia dengan tempo bersemangat dan artikulasi rapat. Pengisi suara tidak datar: ada penekanan nada saat menyebut kutipan seperti `"I am Iron Man"` dan tawa pendek alami saat melontarkan komentar tentang Robert Downey Jr. atau sayap kaki Namor.

Latar musik memakai track sinematik ritmis bernada rendah yang volumenya diturunkan (*ducking*) setiap kali VO masuk, sehingga suara narator tetap dominan. Efek suara dipakai rapat mengikuti gerakan layar: suara geser (*whoosh*) saat kamera mengikuti benang merah, dentuman stempel karet ketika cap `GUGUR` atau `RESMI` jatuh, bunyi klik atau gesekan kertas saat foto mendarat, bunyi ping radar saat Doom terdeteksi, derau CRT saat sinyal bunker hilang, dentang palu logam di akhir kredit Endgame, dan auman monster saat Hulk disebut.

## 3. Inventaris assets

Jika proyek ini dibedah untuk kebutuhan produksi ulang, asetnya terbagi menjadi aset sistem yang bisa dipakai berkali-kali, aset khusus episode, dan pustaka audio.

### Aset reusable dan prosedural

- Tekstur papan gabus mulus (*seamless corkboard*) ukuran besar untuk kanvas pan dan zoom.
- Bingkai foto polaroid (rasio potret untuk poster, lanskap untuk cuplikan adegan) lengkap dengan bayangan jatuh.
- Pin papan (*pushpin*) 4 warna (biru, merah, kuning, hijau), selotip hitam (*masking tape*), sticky note 3 warna, dan kartu indeks bergaris.
- Generator atau template stempel karet bertekstur usang (*grunge stamp*) dalam varian merah, hijau, dan biru.
- Garis benang merah dinamis yang menghubungkan dua titik koordinat antar-elemen, serta penanda lingkaran hijau gambar tangan (*hand-drawn circle*).
- Elemen HUD atas (`BERKAS`, indikator `DOOM`, dan badge `FASE`), panel radar CRT `DOOM TERDETEKSI`, overlay viewfinder `REC 00:02` dengan garis pindai (*scanline*), grafik vektor rune hijau, animasi garis bercabang untuk *timeline*, dan diagram vektor dua bola semesta untuk *Incursion*.

### Aset editorial per episode

- 19 gambar poster resmi film dan serial MCU sebagai isi papan ikhtisar (10 poster pertama mendapat tampilan penuh saat dibahas).
- Sekitar 25 sampai 30 gambar diam atau cuplikan video pendek adegan kunci MCU (termasuk meme tiga Spider-Man saling tunjuk).
- 1 gambar latar close-up topeng besi Doctor Doom untuk pembuka, segmen bunker, dan penanda tempaan topeng.

### Aset audio

- 1 trek narasi VO utama yang sudah dipotong bersih tanpa jeda mati panjang.
- 1 hingga 2 trek BGM sinematik bertempo stabil agar mudah dipotong saat intertitle fase muncul.
- Sekitar 10 sampai 15 berkas SFX pendek yang dipakai berulang untuk aksi visual berulang (whoosh kamera, stempel jatuh, pin menancap, ketikan/pop teks, bunyi radar, glitch TV, dentang besi).

> [!NOTE]
> Jika format ini direplikasi untuk publikasi komersial menggunakan poster dan cuplikan film berhak cipta, perhatikan batasan *fair use* atau sistem klaim otomatis platform: gunakan cuplikan pendek di bawah beberapa detik, beri transformasi visual yang kuat (seperti bingkai papan gabus dan anotasi), dan hindari audio asli film yang panjang.

## 4. Proses pembuatan (workflow end-to-end)

Alur kerja produksi video seperti ini bergerak paling cepat bila struktur datanya dikunci lebih dulu sebelum masuk ke animasi:

1. Riset dan penyaringan fakta: kumpulkan semua judul yang relevan (19 judul), lalu buang subplot yang tidak berdampak ke *Avengers: Doomsday*. Ambil hanya perubahan status karakter, objek penting (Darkhold, Ten Rings), atau konsep baru (TVA, Incursion).
2. Penulisan naskah berpola tetap: tulis rangkuman 10-18 detik per judul memakai pola fakta + punchline/analogi, sambil menandai di mana radar Doom berbunyi dan judul mana yang harus diberi pengingat lintas berkas.
3. Produksi VO dan penandaan waktu: rekam atau generate audio VO, rapikan jeda napas agar rapat, lalu catat timestamp masuk dan keluar setiap berkas sebagai patokan animasi.
4. Kurasi aset editorial: siapkan folder berisi 19 poster dan 2-4 gambar atau klip pendek per berkas yang sudah dinamai sesuai nomor urut.
5. Penyusunan kanvas 2.5D dan animasi komponen: tata semua berkas di satu papan gabus besar (atau bangun secara programatik), sambungkan tiap titik dengan animasi tarikan benang merah, lalu pasangkan gerakan kamera dari satu koordinat ke koordinat berikutnya. Tambahkan *cut-in* penuh layar pada momen yang butuh fokus atau jeda variasi visual.
6. Sinkronisasi caption per kata: transkripsikan VO ke level kata agar kotak sorot merah dan penebalan warna kuning bergerak tepat mengikuti pengucapan.
7. Sound design dan mixing: pasang SFX tepat di frame benturan stempel, perpindahan kamera, dan kemunculan radar, lalu sejajarkan volume VO di atas BGM sebelum render final 9:16.

Format ini sangat cocok dijadikan template berbasis data (*data-driven*). Hampir seluruh segmen memakai alur identik: zoom ke poster baru, muncul 2 sampai 4 polaroid dengan sticky note atau stempel, lalu kamera bergeser mengikuti benang merah ke berkas berikutnya. Begitu sistem papan dan komponennya jadi, pembuatan Part 2 (Berkas `11/19` sampai `19/19`) atau topik serial lain tinggal mengganti daftar teks, aset gambar, dan audio VO.

## 5. Peta tools yang digunakan dan opsi replikasi

### Perkiraan stack pembuat asli

Karena metadata berkas MP4 tidak mencatat software sumber, berikut perkiraan paling masuk akal berdasarkan ciri visual dan gerak animasinya:

- Animasi 2.5D dan komposisi: kemungkinan besar dibuat di Adobe After Effects menggunakan kamera 3D, kontrol *null object* untuk pan cepat mengikuti jalur benang (*Trim Paths* atau *Beam*), serta *motion blur* aktif. Alternatif lain dengan hasil serupa adalah DaVinci Resolve Fusion atau engine kode seperti Remotion.
- Voice over: direkam oleh talent manusia di studio rumahan memakai mikrofon kondensor, atau disintesis memakai layanan TTS modern dengan pengaturan ekspresi tinggi seperti ElevenLabs.
- Caption dinamis per kata: dihasilkan lewat transkripsi Whisper lalu dianimasikan di After Effects, plugin seperti Submagic, atau komponen caption kustom.
- Musik dan efek suara: diambil dari pustaka audio berlisensi seperti Epidemic Sound, Artlist, Envato Elements, atau Freesound.

### Stack replikasi di `explainer-engine`

Seluruh arsitektur visual video ini bisa dibangun ulang secara otomatis di workspace ini menggunakan `explainer-engine` (Remotion 4, React, TypeScript) tanpa perlu menggeser layer secara manual di editor video tradisional:

| Komponen atau tahap | Implementasi di `explainer-engine` |
| :--- | :--- |
| Kanvas papan dan kamera | Komponen `CorkboardCamera` berbasis koordinat `[x, y, zoom]` dengan interpolasi kurva eksponensial/kubik dan lapisan tekstur gabus berulang. |
| Benang merah penghubung | Komponen SVG `RedStringConnector` memakai `strokeDashoffset` untuk animasi tarikan benang dari pin A ke pin B. |
| Elemen stasioneri | Komponen reusable `PolaroidCard`, `StickyNote`, `IndexCard`, dan `GrungeStamp` yang menerima teks, rotasi miring acak terkontrol, serta tipe stempel dari `episode.json`. |
| HUD atas dan overlay | `TopTrackerHUD` (menghitung otomatis nomor berkas, total skor Doom, dan nomor fase), `RadarAlertOverlay`, serta `RecBunkerOverlay`. |
| Audio dan normalisasi | Pipeline lokal `npm run ep:vo` untuk merapikan dan menormalkan trek VO ke `-14 LUFS` melalui `ffmpeg`. |
| Caption sorot merah | Pipeline `npm run ep:captions` dengan `whisper.cpp` dan DP alignment untuk menghasilkan timestamp per kata, lalu dirender oleh komponen caption kotak merah/kuning di `z-index` atas. |
| Render final | `npm run ep:render` untuk menghasilkan video `1080 x 1920` (atau profil platform spesifik sesuai `layoutProfile`). |
