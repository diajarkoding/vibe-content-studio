# Blueprint Konten Animasi Teknologi — Strategi & Workflow Produksi Solo (M2)

Nov 22, 2026 · @Iskan

Label bukti: `[VERIFIED]` dokumentasi resmi · `[COMMUNITY]` pengalaman kreator · `[ESTIMASI]` analisis penyusun.

## Executive Summary

Bangun kanal "cara kerja teknologi di sekitarmu" berbasis animasi kode: engine Remotion dibangun sekali, lalu tiap episode cukup satu `episode.json` yang dibuat lewat model gratis di OpenCode. Biaya tetap bisa **Rp0/bulan**, dan uang pertama paling realistis datang dari **jasa explainer dan leads karier**, bukan bagi hasil platform.

| Aspek | Keputusan |
| --- | --- |
| Formula konten | Celah rasa ingin tahu ("kok bisa?") → kendala → solusi naif gagal → sistem terungkap bertahap → payoff yang mengubah cara pandang (Bagian A) |
| Niche | 36 ide di 9 kategori: aplikasi ↔ server, belanja, chat, privasi, crash, internet, HP, lokasi, AI (Bagian B) |
| Audiens | Awam (pelajar, pekerja, keluarga) untuk jangkauan; profesional IT untuk otoritas dan leads (Bagian C) |
| Hemat token | Zod schema + timing dari durasi audio + model gratis OpenCode = video ke-2 dst tanpa token berbayar; agent berbayar hanya untuk komponen baru (aturan "3 episode") |
| Stack gratis inti | Remotion (Free License ≤ 3 orang) · OpenCode (model gratis bawaan) / Antigravity Individual · suara sendiri atau Google Chirp 3: HD (1 juta karakter gratis/bulan, mendukung id-ID) · whisper.cpp · penjadwal bawaan platform |
| Catatan LLM | Ollama **tidak dipasang** secara default. Langkah naskah → `episode.json` memakai adapter LLM fleksibel (`LLM_PROVIDER`: OpenCode default, Claude Code, Codex, perintah custom, atau handoff ke Antigravity; bisa berantai sebagai fallback). Model lokal hanya opsional atas instruksi |
| Render di M2 | 1080×1920, 30 fps, H.264 via VideoToolbox (`--hardware-acceleration if-possible`, Remotion ≥ v4.0.236), concurrency hasil benchmark |
| Biaya | Gratis Rp0 · hemat ± Rp365.000 · upgrade ± Rp555.000–574.000 per bulan |
| Target 90 hari | Engine jadi minggu ke-2 · ± 40 video pendek + 3 kompilasi panjang · 3–4 video/minggu · kontrak jasa pertama |

**Risiko yang harus diketahui sejak awal** `[VERIFIED]`:

- **ElevenLabs Free tidak boleh untuk konten komersial** dan wajib atribusi. Fish Audio S2 juga butuh lisensi komersial terpisah.
- **TikTok Creator Rewards Program belum tersedia di Indonesia** menurut daftar negara yang beredar (cek di TikTok Studio).
- **YouTube menaikkan ambang YPP mulai 1 Februari 2027** (8.000 jam atau 20 juta view Shorts untuk pendaftar baru), maka kompilasi video panjang 16:9 masuk roadmap sejak Januari.
- **Facebook Content Monetization berbasis undangan**, meski Indonesia dan bahasa Indonesia didukung.

## A. Bedah Psikologi Konten "Cara Kerja Benda di Sekitar Kita"

Konten "cara kerja" menahan penonton karena membuka celah pengetahuan di detik pertama, lalu menutupnya sedikit demi sedikit dengan bukti visual yang tidak bisa direkam kamera biasa.

### A1. Pemicu rasa ingin tahu (information gap)

- **Teori celah informasi** `[VERIFIED]` ([Loewenstein, 1994](https://doi.org/10.1037/0033-2909.116.1.75)): rasa ingin tahu muncul saat orang sadar ada selisih antara yang ia tahu dan yang ingin ia tahu. Celah harus *kecil dan terasa bisa ditutup* — terlalu asing = cuek, terlalu jelas = bosan.
- **Kenapa "kok bisa?" mengalahkan pernyataan faktual** `[ESTIMASI]`:
  - Pernyataan ("Rel dibuat dari baja") *menutup* celah. Pertanyaan ("Kok rel nggak melengkung waktu panas?") *membukanya*.
  - Pertanyaan memanggil pengalaman penonton (pernah lihat rel), jadi celahnya terasa personal.
  - Kata "kok" menyiratkan paradoks: ada yang tidak masuk akal, dan otak ingin merapikannya.
- **Efek Zeigarnik** `[VERIFIED, dengan catatan]`: hal yang belum selesai terasa "mengganjal". Catatan jujur: replikasi efek *ingatan* Zeigarnik hasilnya bercampur; yang lebih konsisten adalah dorongan untuk menuntaskan tugas yang terputus (efek Ovsiankina). Implikasi praktisnya sama: buka loop, tunda penutupannya.
- **4 jenis celah yang paling sering dipakai** `[ESTIMASI]`:

| Jenis celah | Pola kalimat | Contoh |
| --- | --- | --- |
| Paradoks | "Kok X bisa Y padahal Z?" | Kok kabel SUTET nggak dibungkus, padahal listriknya mematikan? |
| Skala | "Ada \[angka besar\] yang terjadi tiap kali kamu..." | Tiap kamu buka aplikasi, puluhan komputer di beberapa negara ikut bekerja |
| Tersembunyi | "Di balik X ada Y yang tidak pernah kamu lihat" | Di bawah laut ada kabel yang membawa hampir seluruh internetmu |
| Ternyata | "Selama ini kamu kira X, ternyata Y" | Kamu kira pesanmu langsung terkirim ke temanmu. Ternyata mampir dulu |

### A2. Struktur narasi yang berulang

Pola dominannya adalah **"from problem to system"**: mulai dari kendala nyata → solusi naif yang gagal → sistem yang sebenarnya → dampaknya yang bisa kamu lihat sehari-hari. Penonton merasa ikut "mendesain" solusinya, sehingga puas saat sistemnya terungkap.

| # | Fase | Detik (video 60 dtk) `[ESTIMASI]` | Fungsi | Contoh: "Cara kerja SUTET" |
| --- | --- | --- | --- | --- |
| 1 | Hook paradoks | 0–3 | Membuka celah | "Kabel ini membawa 500.000 volt, tapi tidak dibungkus apa pun." |
| 2 | Jangkar keseharian | 3–8 | "Kamu pernah lihat ini" | Menara besi di pinggir tol |
| 3 | Kendala inti | 8–15 | Masalah yang harus dipecahkan | Listrik harus jalan ratusan km tanpa banyak hilang |
| 4 | Solusi naif gagal | 15–22 | Membangun ketegangan | "Kalau voltase kecil, listriknya habis di jalan jadi panas" |
| 5 | Sistem terungkap bertahap | 22–45 | Mini-reveal tiap 6–8 detik | Trafo menaikkan voltase → udara jadi isolator → isolator piring menjaga jarak |
| 6 | Angka skala | 45–52 | Rasa kagum | Jarak aman, berat kabel, panjang jaringan |
| 7 | Payoff + reframe | 52–58 | Menutup loop pertama | "Dengungan yang kamu dengar itu suara udara di sekitar kabel." |
| 8 | Loop/CTA | 58–60 | Rewatch atau follow | Kalimat akhir menyambung ke kalimat pembuka |

Pola sekunder: **skala bertingkat** (zoom out dari benda → kota → negara → dunia) dan **perjalanan satu objek** (ikuti satu paket data / satu ton baja dari awal sampai akhir).

### A3. Kenapa animasi mengalahkan live action untuk topik teknis

| Kemampuan | Kenapa hanya mudah di animasi | Contoh di niche software |
| --- | --- | --- |
| Kontrol skala | Zoom mulus dari peta dunia ke satu chip tanpa potong | Dari HP → menara BTS → kabel laut → server |
| Cutaway / x-ray | Membelah benda yang tidak boleh dibongkar | "Membelah" aplikasi jadi lapisan tampilan, logika, data |
| Penyederhanaan | Hapus semua detail yang tidak menjawab pertanyaan | Server digambar sebagai satu lemari, bukan rak 42U |
| Kontrol waktu | 0,2 detik bisa dipanjangkan jadi 20 detik | Perjalanan pesan WhatsApp diperlambat |
| Hal tak kasat mata | Data, sinyal, antrean jadi benda yang bisa dilihat | Paket data jadi amplop, antrean jadi barisan orang |
| Akses | Tidak perlu izin masuk data center atau pabrik | Ruang server Google, kabel bawah laut |
| Konsistensi | Warna = makna, dipakai ulang tiap episode | Biru = data, oranye = pengguna, merah = error |

Ritme: perubahan visual (cut, zoom, label baru) kira-kira tiap 1,5–3 detik menjaga mata tetap sibuk `[ESTIMASI]`. Tiap perubahan harus *menjelaskan*, bukan dekorasi.

### A4. Retensi & loop per fase

| Fase | Tujuan | Teknik |
| --- | --- | --- |
| 0–3 detik | Hentikan jempol | Frame pertama sudah bergerak · teks hook di layar (banyak yang nonton tanpa suara) · tanpa logo/intro · pertanyaan ≤ 12 kata · objek akrab di tengah layar |
| 3–15 detik | Buktikan janji | Tunjukkan sekilas hasil akhir ("di akhir kamu akan lihat...") · jangkar keseharian · satu angka mengejutkan |
| 15–30 detik | Lewati "lembah" | Buka loop kedua ("tapi ada masalah lebih besar") · ganti skala visual · pattern interrupt (suara efek, perubahan warna) |
| 30 detik – akhir | Tuntaskan | Mini-reveal berurutan · payoff yang mengubah cara pandang |
| Rewatch | Putar ulang | Kalimat terakhir menyambung ke kalimat pertama · detail visual padat yang tidak tertangkap sekali tonton |
| Share | Dibagikan | *Social currency*: fakta yang membuat pembagi terlihat pintar · konten yang membangkitkan kagum lebih sering dibagikan ([Berger & Milkman, 2012](https://doi.org/10.1509/jmr.10.0353)) `[VERIFIED]` |
| Save | Disimpan | Ada sesuatu yang bisa dipakai lagi: cara cek, tips privasi, checklist |
| Comment | Dikomentari | Tutup dengan pertanyaan pengalaman ("Aplikasi apa yang paling sering crash di HP-mu?") |

### A5. Checklist 10 elemen wajib "tidak bisa di-scroll lewat"

- [ ] 1\. Hook berupa pertanyaan/paradoks, bukan pernyataan, di 3 detik pertama
- [ ] 2\. Objek yang dikenal penonton muncul di frame pertama
- [ ] 3\. Teks hook terbaca tanpa suara
- [ ] 4\. Satu kendala jelas yang harus dipecahkan ("masalahnya...")
- [ ] 5\. Minimal satu solusi naif yang gagal sebelum solusi asli
- [ ] 6\. Mini-reveal setiap 6–8 detik
- [ ] 7\. Minimal satu angka skala yang bisa diverifikasi (dengan sumber di caption)
- [ ] 8\. Setiap istilah teknis diganti analogi benda sehari-hari
- [ ] 9\. Payoff yang mengubah cara pandang terhadap benda yang sama
- [ ] 10\. Akhir yang menyambung ke awal (loop) atau pertanyaan komentar

## B. Adaptasi Formula ke Niche Software & Mobile Development

Formula Bagian A dipakai utuh: tiap ide dimulai dari benda/aplikasi yang dipegang penonton tiap hari, lalu "membelah" lapisan software di baliknya. Ada 36 ide di 9 kategori. Semua angka di hook sengaja dibuat umum; angka spesifik wajib dicek ke sumber sebelum produksi.

### B1. Bank ide (36 ide, 9 kategori)

**1. Aplikasi ↔ server**

| # | Ide | Hook 3 detik | Analogi | Kompleksitas yang disembunyikan | Punchline |
| --- | --- | --- | --- | --- | --- |
| 1 | Cara aplikasi "ngobrol" ke server | "Tiap kamu tarik layar buat refresh, HP-mu sebenarnya sedang menulis surat." | Pelayan restoran mengantar pesanan dari meja ke dapur | HTTP request/response, endpoint, JSON, token autentikasi | "Aplikasi di HP-mu cuma etalase. Dapurnya di tempat lain." |
| 2 | Kenapa aplikasi masih tampil saat offline | "Sinyal hilang, kok foto di feed masih ada?" | Isi kulkas di rumah vs belanja ke pasar | Cache lokal, offline-first, sinkronisasi | "Yang kamu lihat itu kenangan, bukan kabar terbaru." |
| 3 | Kenapa aplikasi minta update terus | "Kenapa aplikasi bank minta update hampir tiap minggu?" | Renovasi rumah sambil tetap ditinggali | Siklus rilis, review app store, feature flag, forced update | "Sebagian fitur baru sudah ada di HP-mu, cuma belum dinyalakan." |
| 4 | Jutaan orang buka aplikasi bersamaan | "Semua orang pesan ojol jam 5 sore. Kok servernya nggak meledak?" | Gardu tol yang membuka loket tambahan saat macet | Load balancer, autoscaling | "Servernya bertambah sendiri waktu kamu pulang kerja." |
| 5 | Login pakai akun Google | "Kamu masuk aplikasi baru tanpa bikin password. Kok bisa?" | Tamu hotel menunjukkan kartu dari resepsionis, bukan menyerahkan kunci rumah | OAuth, token akses, izin (scope) | "Aplikasi itu tidak pernah tahu passwordmu." |

**2. Belanja & uang**

| # | Ide | Hook 3 detik | Analogi | Kompleksitas yang disembunyikan | Punchline |
| --- | --- | --- | --- | --- | --- |
| 6 | Tombol "beli" saat flash sale | "Jam 12.00 tepat, semua orang pencet tombol yang sama. Kok stoknya nggak minus?" | Nomor antrean bank + satu petugas pemegang buku stok | Queue, transaksi database, locking | "Kalah flash sale bukan soal jempol lambat, tapi soal urutan antrean." |
| 7 | QRIS sampai dalam hitungan detik | "Scan QRIS, pedagang langsung dapat notifikasi. Uangnya lewat mana?" | Surat lewat kantor pos pusat | Payment gateway, switching, settlement terpisah dari notifikasi | "Notifikasinya datang duluan. Uangnya benar-benar pindah bisa belakangan." |
| 8 | Harga ojol berubah-ubah | "Rute sama, kok harganya beda?" | Harga cabai di pasar saat panen vs gagal panen | Dynamic pricing, data permintaan-penawaran real time | "Hujan bikin mahal bukan karena jalan licin, tapi karena semua orang buka aplikasi." |
| 9 | Keranjang belanja pindah perangkat | "Masukin barang di HP, buka laptop, kok sudah ada?" | Daftar belanja ditulis di papan tulis rumah, bukan di saku | State di server, sinkronisasi akun | "Keranjangmu tidak pernah tinggal di HP." |
| 10 | Kode authenticator | "Aplikasi authenticator dan server tidak pernah ngobrol, tapi angkanya selalu sama." | Dua jam tangan yang disetel bersamaan + rumus rahasia | TOTP: kunci rahasia bersama + waktu | "Rahasianya bukan sinyal, tapi jam yang sama." |

**3. Chat & notifikasi**

| # | Ide | Hook 3 detik | Analogi | Kompleksitas yang disembunyikan | Punchline |
| --- | --- | --- | --- | --- | --- |
| 11 | Notifikasi chat sampai cepat | "HP temanmu lagi tidur, tapi pesanmu sampai kurang dari sedetik." | Satpam kompleks menerima paket lalu mengetuk pintu | Push service (APNs/FCM), koneksi persisten | "HP-mu tidak terus bertanya 'ada pesan?'. Ada satpam yang mengetuk." |
| 12 | Arti centang satu, dua, biru | "Centang dua abu-abu sebenarnya artinya apa?" | Tanda terima kurir | Delivery receipt, acknowledgment | "Centang dua artinya HP-nya menerima, bukan orangnya membaca." |
| 13 | Enkripsi end-to-end | "Bahkan perusahaan aplikasinya tidak bisa membaca chatmu. Kok bisa?" | Kotak bergembok yang kuncinya hanya dipegang penerima | Kriptografi kunci publik | "Kurirnya membawa kotak yang ia sendiri tidak bisa buka." |
| 14 | Video call patah-patah tapi suara jalan | "Gambar beku, suara tetap jalan. Ini disengaja." | Saat jalan macet, ambulans didahulukan | UDP, adaptive bitrate, prioritas audio | "Aplikasi mengorbankan wajahmu supaya suaramu sampai." |
| 15 | Indikator "sedang mengetik" | "Kok temanmu tahu kamu sedang mengetik?" | Lampu "sedang dipakai" di pintu toilet | Presence event lewat koneksi yang selalu terbuka | "Baru mulai mengetik saja sudah mengirim sinyal." |

**4. Privasi & data**

| # | Ide | Hook 3 detik | Analogi | Kompleksitas yang disembunyikan | Punchline |
| --- | --- | --- | --- | --- | --- |
| 16 | Data dirimu disimpan di mana | "Namamu di aplikasi belanja disimpan di 'awan'. Awannya di mana?" | Lemari arsip raksasa dengan laci berlabel | Database, tabel, data center | "'Awan' itu gudang komputer yang sangat nyata." |
| 17 | Iklan "tahu" isi obrolanmu | "Baru ngomongin sepatu, iklan sepatu muncul. Mereka menguping?" | Penjaga toko yang mengingat semua rak yang kamu lihat | Tracking, ID iklan, pixel, audiens serupa | "Mereka tidak perlu menguping. Jejak klikmu sudah cukup." |
| 18 | Lelang iklan dalam sekejap | "Tiap halaman berita terbuka, ada lelang kilat untuk perhatianmu." | Pelelangan ikan yang selesai dalam sekejap | Real-time bidding, ad exchange | "Yang dilelang adalah kesempatan tampil di depanmu, dan datamu jadi keterangan barangnya." |
| 19 | Bagaimana data bocor | "Datamu bocor padahal kamu tidak pernah klik link aneh." | Kunci gudang ditinggal di bawah keset | Salah konfigurasi penyimpanan, kredensial bocor | "Banyak kebocoran bukan karena peretas jenius, tapi pintu yang lupa dikunci." |
| 20 | Cara password disimpan | "Admin aplikasi pun seharusnya tidak bisa melihat passwordmu." | Blender: buah jadi jus, jus tidak bisa jadi buah lagi | Hashing + salt | "Server tidak menyimpan passwordmu, ia menyimpan jusnya." |

**5. Error & crash**

| # | Ide | Hook 3 detik | Analogi | Kompleksitas yang disembunyikan | Punchline |
| --- | --- | --- | --- | --- | --- |
| 21 | Kenapa aplikasi crash | "Aplikasi keluar sendiri. Siapa yang salah?" | Koki menerima pesanan yang tidak ada di resep, lalu berhenti masak | Unhandled exception, memori habis | "Crash itu cara aplikasi berhenti sebelum melakukan hal yang lebih kacau." |
| 22 | Beberapa aplikasi mati bersamaan | "Kenapa WhatsApp, Instagram, dan Facebook bisa mati di saat yang sama?" | Tiga toko dalam satu gedung dengan satu pintu utama | Infrastruktur bersama, konfigurasi jaringan (kasus Meta, Oktober 2021) | "Tiga aplikasi, satu rumah." |
| 23 | Kenapa bug bisa lolos | "Perusahaan sebesar itu kok bisa ada bug?" | Mencoba semua kombinasi gembok angka | Ribuan model HP, versi OS, kondisi jaringan | "Kamu adalah penguji terakhir." |
| 24 | Developer tahu crash tanpa kamu lapor | "Sebelum kamu sempat kesal, laporannya sudah sampai." | Kotak hitam pesawat | Crash reporting, stack trace | "Setiap crash meninggalkan surat wasiat." |

**6. Internet & infrastruktur**

| # | Ide | Hook 3 detik | Analogi | Kompleksitas yang disembunyikan | Punchline |
| --- | --- | --- | --- | --- | --- |
| 25 | Kabel bawah laut putus | "Internet dunia lewat kabel di dasar laut. Kalau putus, kok kamu tetap bisa scroll?" | Jaringan jalan tol dengan jalur alternatif | Routing, redundansi jalur | "Internet dirancang untuk mencari jalan memutar." |
| 26 | Video luar negeri langsung main | "Videonya dari Amerika, kok langsung main di Bekasi?" | Minimarket di tiap kompleks vs gudang pusat | CDN, edge server | "Videonya sudah dititip dekat rumahmu sebelum kamu tekan play." |
| 27 | Nama website jadi alamat | "Kamu mengetik nama, tapi komputer cuma mengerti angka." | Daftar kontak di HP | DNS | "Internet punya buku telepon raksasa." |
| 28 | Sinyal penuh tapi lemot | "Bar sinyal penuh, video tetap muter-muter." | Jalan lebar tapi macet | Bandwidth vs latency vs kepadatan | "Bar sinyal itu lebar jalan, bukan kelancaran lalu lintas." |

**7. HP & performa**

| # | Ide | Hook 3 detik | Analogi | Kompleksitas yang disembunyikan | Punchline |
| --- | --- | --- | --- | --- | --- |
| 29 | HP murah menjalankan game berat | "HP harga terjangkau bisa main game yang grafisnya mirip konsol. Triknya?" | Panggung teater: hanya sisi yang dilihat penonton yang dibangun | Culling, level of detail, resolution scaling | "Game tidak menggambar dunia, ia menggambar apa yang kamu lihat." |
| 30 | Aplikasi penguras baterai | "Aplikasi ditutup, baterai tetap turun." | Keran yang menetes saat rumah kosong | Proses latar belakang, wake lock, sinkronisasi | "Menutup aplikasi tidak selalu mematikannya." |
| 31 | HP makin lambat | "HP-mu tidak berubah, kenapa makin lambat?" | Lemari sama, isinya makin banyak dan barangnya makin besar | Penyimpanan penuh, aplikasi makin berat tiap update | "HP-mu tidak menua, aplikasinya yang makin gemuk." |

**8. Lokasi & sensor**

| # | Ide | Hook 3 detik | Analogi | Kompleksitas yang disembunyikan | Punchline |
| --- | --- | --- | --- | --- | --- |
| 32 | Lokasi tanpa GPS | "GPS dimatikan, peta tetap tahu kamu di mana." | Menebak posisi dari suara-suara yang terdengar di sekitar | Posisi dari WiFi dan menara seluler | "Router WiFi tetanggamu ikut jadi patok lokasi." |
| 33 | Ojol menghitung rute | "Dari jutaan kemungkinan jalan, aplikasi memilih satu dalam sekejap." | Peta kota sebagai jaring benang dengan simpul | Graf, algoritma jalur terpendek, data lalu lintas | "Peta di aplikasi bukan gambar, tapi soal matematika." |
| 34 | HP menghitung langkah | "HP di saku tahu kamu jalan kaki, bukan naik motor." | Air dalam gelas yang bergoyang dengan pola tertentu | Akselerometer, pengenalan pola | "Setiap gerakanmu punya tanda tangan." |

**9. AI & rekomendasi**

| # | Ide | Hook 3 detik | Analogi | Kompleksitas yang disembunyikan | Punchline |
| --- | --- | --- | --- | --- | --- |
| 35 | Kenapa FYP "kenal" kamu | "Kamu tidak pernah bilang suka kucing, tapi FYP penuh kucing." | Penjual warung yang hafal pesananmu dari kebiasaan | Sinyal waktu tonton, sistem rekomendasi | "Yang kamu katakan ke algoritma adalah berapa lama kamu berhenti scroll." |
| 36 | Cara AI chatbot menjawab | "AI tidak 'tahu' jawabannya. Ia menebak kata berikutnya." | Permainan melanjutkan kalimat | Model bahasa, probabilitas token | "Jawaban yang terdengar pintar adalah tebakan yang sangat terlatih." |

Urutan produksi yang disarankan `[ESTIMASI]`: mulai dari ide yang objeknya paling sering disentuh (11, 12, 6, 32, 35, 26), karena jangkar kesehariannya paling kuat.

### B2. Aturan konversi jargon

1. Ganti istilah dengan **fungsinya** ("tempat menyimpan sementara"), bukan definisinya.
2. Satu video = satu analogi utama, dipakai konsisten dari awal sampai akhir.
3. Istilah asli boleh muncul **setelah** analogi dipahami: "...inilah yang orang IT sebut *cache*."
4. Analogi harus benda yang dipegang atau dilihat orang Indonesia tiap hari (warung, ojol, kurir, satpam kompleks, tol).
5. Uji akhir: naskah dibacakan ke orang non-IT. Satu kata yang membuatnya bertanya = revisi.

| Istilah | Bahasa awam | Analogi sehari-hari | Kalimat siap pakai |
| --- | --- | --- | --- |
| API | Pintu resmi untuk minta data | Pelayan restoran | "Aplikasi tidak masuk dapur sendiri. Ia titip pesanan ke pelayan." |
| Server | Komputer yang melayani banyak orang | Dapur restoran | "Dapurnya bukan di HP-mu." |
| Database | Tempat data disimpan rapi | Lemari arsip berlaci | "Namamu ada di satu laci, riwayat belanjamu di laci lain." |
| Cache | Simpanan sementara supaya cepat | Kulkas di rumah | "Daripada ke pasar tiap kali lapar, ambil dulu dari kulkas." |
| Latency | Waktu tunggu bolak-balik | Jeda saat ngobrol telepon jarak jauh | "Suaramu butuh waktu untuk sampai dan kembali." |
| Bandwidth | Seberapa banyak yang bisa dikirim sekaligus | Lebar jalan | "Jalannya lebar, tapi belum tentu lancar." |
| Deploy | Menerbitkan versi baru ke pengguna | Ganti menu restoran saat masih buka | "Menu baru dipasang tanpa menutup restoran." |
| Frontend | Bagian yang kamu lihat dan sentuh | Etalase toko | "Yang kamu pegang hanya etalasenya." |
| Backend | Bagian yang bekerja di belakang layar | Gudang dan dapur | "Kesibukan sebenarnya ada di belakang." |
| State management | Cara aplikasi mengingat kondisi saat ini | Papan skor pertandingan | "Setiap angka di layar harus sama dengan papan skor." |
| CDN | Salinan konten di dekat penonton | Minimarket di tiap kompleks | "Barangnya sudah dititip dekat rumahmu." |
| Queue | Antrean tugas | Nomor antrean di bank | "Semua dilayani, satu per satu, sesuai nomor." |
| Load balancer | Pembagi beban ke banyak server | Petugas yang mengarahkan mobil ke gardu tol kosong | "Tidak ada satu loket pun yang kewalahan." |
| Cloud | Komputer orang lain yang kamu sewa | Gudang sewaan | "Awan itu gedung, bukan langit." |
| Enkripsi | Mengacak isi supaya hanya penerima bisa baca | Kotak bergembok | "Kurir bawa kotaknya, tapi tidak punya kuncinya." |
| Hashing | Mengubah data jadi sidik jari yang tidak bisa dibalik | Blender buah | "Jus tidak bisa jadi buah lagi." |
| Token | Tiket izin sementara | Gelang tiket konser | "Tunjukkan gelang, tidak perlu KTP lagi." |
| DNS | Penerjemah nama ke alamat | Daftar kontak HP | "Kamu ingat nama, HP yang ingat nomornya." |
| Algoritma | Urutan langkah untuk menyelesaikan masalah | Resep masakan | "Bahan sama, urutan beda, hasilnya beda." |
| Bug | Kesalahan dalam instruksi | Salah tulis di resep | "Koki mengikuti resep, resepnya yang keliru." |
| Crash | Aplikasi berhenti paksa | Koki berhenti masak karena pesanan aneh | "Lebih baik berhenti daripada menyajikan yang salah." |
| Open source | Kode yang boleh dilihat dan dipakai semua orang | Resep yang ditempel di dinding warung | "Siapa pun boleh masak dengan resep ini." |

## C. Pemetaan Target Audience

Kanal ini melayani dua tujuan berbeda: penonton awam membawa **jangkauan**, profesional IT membawa **otoritas dan leads**. Satu video yang sama bisa melayani keduanya jika lapisan pertamanya untuk awam dan lapisan keduanya (caption, komentar tersemat, versi panjang) untuk profesional.

### C1. Ukuran panggung di Indonesia `[VERIFIED]`

Jangkauan iklan per platform di Indonesia menurut laporan Digital 2026 (We Are Social/Meltwater, data akhir 2025): TikTok sekitar 180 juta, YouTube 151 juta, Facebook 121 juta, Instagram 108 juta, LinkedIn 37 juta ([detikInet](https://inet.detik.com/cyberlife/d-8284797/orang-indonesia-doyan-main-medsos-tiktok-jadi-pengguna-paling-banyak), [DataReportal](https://datareportal.com/reports/digital-2026-indonesia)). Catatan: "jangkauan iklan" bukan jumlah orang unik; bisa ada akun ganda.

### C2. Tiga segmen utama `[ESTIMASI]`

| Segmen | Usia | Pekerjaan | Motivasi menonton | Platform dominan |
| --- | --- | --- | --- | --- |
| **S1. Pelajar & mahasiswa penasaran** | 16–24 | Pelajar SMA, mahasiswa non-IT dan IT tingkat awal | Rasa ingin tahu, bahan obrolan, "terlihat pintar", referensi tugas | TikTok, YouTube Shorts, Instagram Reels |
| **S2. Pekerja & keluarga pengguna aplikasi** | 25–45 | Karyawan, pedagang online, ibu rumah tangga, pengemudi ojol | Memahami aplikasi yang dipakai tiap hari (bank, ojol, belanja), rasa aman soal penipuan dan privasi | Facebook Reels, Instagram Reels, YouTube Shorts |
| **S3. Profesional IT & calon developer** | 20–35 | Developer, mahasiswa IT, peserta bootcamp, PM, desainer UI, founder | Cara menjelaskan teknologi ke klien/atasan, materi belajar, jejaring karier | LinkedIn, YouTube (video panjang), Instagram, Threads/X |

Subsegmen bernilai tinggi di dalam S2 dan S3: **pengambil keputusan** (pemilik UMKM, manajer, tim marketing edtech). Jumlahnya kecil, tapi merekalah pembeli jasa di Bagian D.

### C3. Awam vs profesional IT

| Dimensi | Penonton awam (S1 + S2) | Profesional IT (S3) |
| --- | --- | --- |
| Fungsi bagi kanal | Jangkauan, pertumbuhan follower, monetisasi platform | Otoritas, kepercayaan, leads jasa dan kolaborasi |
| Yang mereka cari | "Oh, ternyata begitu!" | "Analoginya bagus, bisa kupakai" |
| Metrik utama | Viewed vs swiped, completion rate, share | Save, kunjungan profil, klik link, DM |
| Gaya bahasa | Nol jargon, analogi penuh | Analogi + istilah asli di akhir atau di caption |
| Platform utama | TikTok, Reels (FB/IG), Shorts | LinkedIn, YouTube panjang, newsletter |
| CTA yang cocok | Follow untuk seri berikutnya, komentar pengalaman | Simpan, bagikan ke tim, link ke materi lengkap |
| Risiko | Penyederhanaan dianggap "kurang akurat" oleh profesional | Konten terlalu teknis membuat awam scroll |

Aturan praktis: **naskah utama untuk awam, caption + komentar tersemat untuk profesional** ("Untuk teman-teman developer: yang saya sebut 'satpam kompleks' itu APNs/FCM"). Ini memancing komentar dari S3 tanpa mengusir S1/S2.

### C4. Perilaku tiap segmen terhadap konten "cara kerja teknologi" `[ESTIMASI]`

| Segmen | Pemicu follow | Pemicu share | Pemicu komentar |
| --- | --- | --- | --- |
| S1 | Seri berjudul konsisten ("Kok Bisa? #12"), janji episode berikutnya | Fakta yang bisa dipakai untuk "pamer" ke teman; tag teman di komentar | Pertanyaan lanjutan, request topik, bercanda |
| S2 | Konten yang melindungi (penipuan, privasi, keamanan akun) | Dibagikan ke grup WhatsApp keluarga karena terasa berguna | Pengalaman pribadi ("Aku pernah kena..."), pertanyaan praktis |
| S3 | Kualitas analogi dan visual yang konsisten; tampak "orang dalam" | Dibagikan ke rekan kerja, klien, atau junior sebagai bahan penjelasan | Koreksi teknis dan tambahan detail — ini engagement, sambut dengan ramah |

**Cara memvalidasi asumsi segmen** (tanpa mengarang angka):

1. Cek demografi usia/gender di YouTube Studio, TikTok Studio, dan Meta Professional Dashboard setelah 10–15 video.
2. Beri label manual 100 komentar pertama: S1 / S2 / S3. Proporsinya adalah proksi komposisi audiens.
3. Pasang satu pertanyaan polling di story/komunitas: "Kamu kerja di bidang IT?" (ya/tidak).

## D. Nilai Turunan & Tangga Monetisasi

Dalam 90 hari pertama, uang paling cepat datang dari **jasa produksi explainer** dan **leads karier**, bukan dari bagi hasil platform. Ambang monetisasi platform tinggi, dan YouTube menaikkannya mulai 1 Februari 2027 — tepat di akhir roadmap ini.

### D1. Pemasaran diri: posisi "penerjemah teknologi"

| Aset dari konten | Dikonversi menjadi | Mekanisme |
| --- | --- | --- |
| Video sebagai portofolio hidup | Proyek freelance Flutter/JS | Link profil → halaman portofolio: "Saya membangun aplikasi seperti yang saya jelaskan" |
| Kemampuan menjelaskan ke non-IT | Konsultasi untuk founder/UMKM non-teknis | Paket "1 jam bedah ide aplikasi" |
| Konsistensi publik | Kontrak remote | Cross-post ke LinkedIn dengan teks versi profesional; rekruter melihat komunikasi, bukan hanya kode |
| Jaringan komentar S3 | Undangan kolaborasi, pembicara, juri | Balas komentar teknis dengan serius; ajak kolaborasi episode |

### D2. Produk digital yang realistis `[ESTIMASI]`

| Produk | Pembeli | Kenapa cocok | Usaha buat | Catatan |
| --- | --- | --- | --- | --- |
| **Template engine explainer (Remotion)** | Developer, kreator teknis | Engine-mu dibangun di Bagian E — menjualnya hampir tanpa kerja tambahan | Rendah | Pembeli tetap tunduk lisensi Remotion (gratis untuk individu/tim ≤ 3 orang; perusahaan lebih besar butuh Company License) |
| Paket aset SVG/Lottie bergaya konsisten | Kreator, desainer, guru | Aset visual sudah ada per episode | Rendah | Pastikan semua aset buatan sendiri atau berlisensi komersial |
| E-book / kartu "36 analogi teknologi" | Guru, PM, sales B2B, developer junior | Langsung dari Bagian B | Sedang | Format PDF + versi slide |
| Kelas kohort "Bikin video explainer dengan kode" | Developer (S3) | Nilai tertinggi; kamu adalah buktinya | Tinggi | Jalankan setelah ≥ 30 video dan ada daftar tunggu |
| Mini kursus "Cara kerja internet untuk non-IT" | S2, HRD/L&D perusahaan | Bisa dijual B2B sebagai materi pelatihan | Sedang | Penonton awam cenderung kurang mau membayar; B2B lebih menjanjikan |

**Tempat jualan:** Lynk.id (paket Basic tanpa langganan: biaya transaksi 5% + penarikan Rp5.000; Pro Rp99.000/bulan: 3%) `[COMMUNITY]` ([ringkasan harga](https://quasa.io/id/media/lynkid-atau-sid-shop-biaya-mana-yang-paling-terasa-saat-jualan)); Mayar (ada paket gratis; biaya kanal pembayaran + biaya admin per transaksi) `[VERIFIED]` ([docs.mayar.id/mor/fees](https://docs.mayar.id/mor/fees)). Cek ulang tarif di halaman resmi sebelum memasang harga.

### D3. Jasa & layanan

| Jasa | Klien | Bentuk paket | Kenapa kamu unggul |
| --- | --- | --- | --- |
| Motion explainer produk (30–90 detik) | Startup, fintech, SaaS lokal | Naskah + VO + animasi, 2 kali revisi | Paham produknya secara teknis, bukan hanya animator |
| Seri video edukasi pengguna | Bank digital, e-commerce, aplikasi pemerintah daerah | 5–10 video onboarding/keamanan | Engine membuat video ke-2 dst murah diproduksi |
| Konten edukasi untuk edtech | Platform kursus, bootcamp | Lisensi video per modul | Bank ide B1 langsung bisa dipakai |
| Video internal (L&D) | Perusahaan non-IT | "Teknologi untuk karyawan": keamanan akun, phishing | Bahasa awam adalah spesialisasimu |

Penentuan harga: hitung `jam kerja × tarif per jam + biaya tool berbayar + margin`, lalu bandingkan dengan 5 listing pembanding di marketplace freelance lokal sebelum menawarkan `[ESTIMASI]`. Jual **paket seri**, bukan video tunggal — di situlah engine-mu memberi margin.

### D4. Monetisasi platform: ambang dan realitanya

| Platform | Program | Syarat saat ini | Status untuk Indonesia | Label |
| --- | --- | --- | --- | --- |
| YouTube | YPP tahap awal (fan funding: Super Thanks, membership, Shopping) | 500 subscriber + 3 upload publik dalam 90 hari + (3.000 jam tonton/12 bulan **atau** 3 juta view Shorts/90 hari) | Tersedia | `[VERIFIED]` [YouTube Help](https://support.google.com/youtube/answer/13429240) |
| YouTube | YPP bagi hasil iklan | 1.000 subscriber + (4.000 jam tonton/12 bulan **atau** 10 juta view Shorts/90 hari) | Tersedia | `[VERIFIED]` [YouTube Help](https://support.google.com/youtube/answer/72851) |
| YouTube | Perubahan mulai 1 Feb 2027 | Pendaftar baru: 1.000 subscriber + (8.000 jam **atau** 20 juta view Shorts/90 hari). Bagi hasil Shorts butuh 10 juta view Shorts/90 hari, termasuk anggota lama | Berlaku global | `[VERIFIED]` dilaporkan media dari halaman bantuan YouTube ([SEJ](https://www.searchenginejournal.com/youtube-updates-partner-program-terms-shorts-payout-rules/585331/), [NewscastStudio](https://www.newscaststudio.com/2026/08/10/youtube-partner-program-monetization-changes-2027/)) |
| YouTube | Shopping Affiliate (Shopee) | Harus anggota YPP; syarat subscriber berbeda antar versi halaman bantuan (ambang YPP vs > 10.000) | Indonesia termasuk | `[VERIFIED]` [YouTube Help](https://support.google.com/youtube/answer/13376398) |
| TikTok | Creator Rewards Program | 18+, 10.000 follower, 100.000 view/30 hari, video > 1 menit | **Belum tersedia di Indonesia** menurut daftar negara yang beredar; cek menu Monetization di TikTok Studio | `[COMMUNITY]` [ringkasan](https://quasa.io/media/tiktok-creator-rewards-program-eligible-countries-in-2026) |
| Facebook | Content Monetization (Reels, foto, teks) | Undangan; isi formulir minat di Professional Dashboard → Monetization | Indonesia dan bahasa Indonesia termasuk; program lama (Performance Bonus, In-stream) berakhir 31 Agustus 2025 | `[VERIFIED]` [Meta](https://creators.facebook.com/tools/facebook-content-monetization) · `[COMMUNITY]` [ringkasan](https://www.lilachbullock.com/facebook-pay-per-1000-views-indonesia/) |
| Instagram | Gifts di Reels, Subscriptions | Gifts: akun profesional, 18+; ambang follower berbeda antar sumber (500 vs 5.000). Subscriptions: 10.000 follower | Indonesia termasuk untuk Gifts | `[VERIFIED]` [Meta](https://creators.facebook.com/giving-more-creators-around-the-world-ways-to-earn-money) · `[COMMUNITY]` |

**Realita angka:** tidak ada data RPM publik yang presisi untuk konten berbahasa Indonesia. Jangan masukkan pendapatan platform ke rencana 90 hari. Proksi yang bisa dicek: setelah masuk program, hitung RPM-mu sendiri dari dasbor (pendapatan ÷ view × 1.000) dan bandingkan antar format. Satu sinyal positif `[VERIFIED]`: akun berbahasa Indonesia mencakup hampir 15% akun termonetisasi di Facebook pada Januari 2026 ([Rest of World via Briefly](https://briefly-prod.herokuapp.com/anchor/Social_media_marketing/story/creators-are-cashing-in-on-a-facebook-renaissance)).

**Implikasi strategis YouTube:** jalur Shorts ke bagi hasil iklan akan sangat berat setelah Februari 2027. Kemas ulang tiap 6–8 episode menjadi **video panjang horizontal 8–12 menit** ("Cara kerja aplikasi chat, dari A sampai Z") untuk mengumpulkan jam tonton — view Shorts tidak dihitung ke jam tonton. Engine yang sama bisa merender versi 16:9.

### D5. Sponsorship & affiliate

| Kategori brand | Kenapa cocok | Cara packaging |
| --- | --- | --- |
| Bootcamp & edtech coding | Audiens S1/S3 ingin belajar | "Episode bersama": topik dipilih dari kurikulum mereka, CTA ke kelas |
| Hosting, cloud, domain | Episode tentang server, DNS, CDN | Produk sponsor menjadi "benda" yang dijelaskan |
| Bank digital & fintech | Episode QRIS, OTP, keamanan akun | Seri edukasi anti-penipuan (tetap netral, tanpa klaim berlebihan) |
| Password manager, keamanan digital | Episode privasi & kebocoran data | Demo singkat di akhir, setelah edukasi tuntas |
| Brand HP & gadget | Episode performa HP, baterai, game | "Kok HP ini bisa..." dengan data uji yang bisa diverifikasi |
| Affiliate e-commerce | Gadget dan aksesori yang disebut di video | YouTube Shopping (Shopee) setelah YPP; tag produk hanya yang relevan |

Isi media kit minimal: demografi dari dasbor, rata-rata view 10 video terakhir, completion rate, rasio share/save, 3 contoh video terbaik. Selalu tandai konten berbayar dengan fitur label kemitraan bawaan platform.

### D6. Urutan prioritas 90 hari pertama

| Urutan | Jalur | Mulai | Kenapa urutannya begitu |
| --- | --- | --- | --- |
| 1 | Jasa produksi explainer (paket seri) | Minggu 3–4, setelah 6 video jadi portofolio | Satu kontrak bisa melampaui berbulan-bulan bagi hasil platform; engine membuat margin tinggi |
| 2 | Leads karier (freelance/remote) | Sejak video pertama, lewat LinkedIn | Tanpa ambang; kamu sudah punya keahlian yang dijual |
| 3 | Produk digital kecil (template engine, kartu analogi) | Hari 60–90 | Butuh audiens yang sudah bertanya "pakai tool apa?" |
| 4 | Sponsorship & affiliate | Setelah view stabil dan media kit siap | Brand butuh angka yang konsisten |
| 5 | Bagi hasil platform | Jangka panjang | Ambang tinggi; TikTok CRP belum tersedia di Indonesia; Facebook berbasis undangan |

## E. Workflow Produksi Paling Hemat Token & Optimal di M2

Biaya token turun drastis setelah video pertama karena AI berhenti menulis kode: engine Remotion dibangun **sekali**, lalu tiap episode hanya butuh naskah + satu file `episode.json` yang bisa dibuat model gratis lewat OpenCode (tanpa Ollama). Timing tidak ditulis AI — dihitung otomatis dari durasi audio.

### E1. Arsitektur "Konten sebagai Kode"

**Struktur repo**

```
explainer-engine/
  src/
    Root.tsx                 # mendaftarkan 1 Composition per episode.json
    schema/episode.ts        # Zod schema = kontrak antara AI dan engine
    scenes/                  # komponen scene reusable (dibangun sekali)
      HookTitle.tsx  FlowDiagram.tsx  Cutaway.tsx  NumberCounter.tsx
      CalloutLabel.tsx  ZoomScale.tsx  Analogy.tsx  Timeline.tsx  OutroLoop.tsx
    primitives/              # Phone, Server, Packet, Arrow, Box, Icon, Caption
    theme/tokens.ts          # warna = makna, font, durasi transisi, safe zone
  episodes/
    ep011-notifikasi-chat/
      naskah.md   episode.json   vo/scene-01.wav ...   captions.json
  scripts/
    ep-json.ts      # naskah.md → episode.json (LLM via OpenCode + validasi Zod + retry)
    ep-vo.ts        # TTS per scene → vo/*.wav
    ep-captions.ts  # whisper.cpp → captions.json
    ep-render.ts    # render 9:16 (+ 16:9 untuk kompilasi YouTube)
  remotion.config.ts
```

**Contoh `episode.json`** (inilah satu-satunya yang dihasilkan AI per episode):

```json
{
  "id": "ep011",
  "title": "Kok pesanmu sampai saat HP temanmu tidur?",
  "voice": { "engine": "chirp3-hd", "lang": "id-ID" },
  "scenes": [
    { "type": "HookTitle",
      "vo": "HP temanmu lagi tidur. Tapi pesanmu sampai kurang dari sedetik. Kok bisa?",
      "onScreen": "Kok pesanmu tetap sampai?",
      "visual": { "object": "phone", "state": "sleep" } },
    { "type": "FlowDiagram",
      "vo": "Pesanmu tidak langsung ke HP temanmu. Ia mampir dulu ke server.",
      "nodes": ["phone-a", "server", "phone-b"],
      "edges": [["phone-a", "server"], ["server", "phone-b"]],
      "highlight": "server" },
    { "type": "Analogy",
      "vo": "Bayangkan satpam kompleks yang menerima paket, lalu mengetuk pintu.",
      "left": { "object": "server", "label": "Server" },
      "right": { "object": "guard", "label": "Satpam" } },
    { "type": "OutroLoop",
      "vo": "Jadi lain kali HP-mu bergetar, itu satpam yang mengetuk.",
      "cta": "Berikutnya: arti centang biru" }
  ]
}
```

**Kontrak Zod** (ringkas):

```ts
const Scene = z.discriminatedUnion("type", [
  z.object({ type: z.literal("HookTitle"), vo: z.string(), onScreen: z.string().max(40), visual: VisualRef }),
  z.object({ type: z.literal("FlowDiagram"), vo: z.string(), nodes: z.array(z.string()),
             edges: z.array(z.tuple([z.string(), z.string()])), highlight: z.string().optional() }),
  // ...Analogy, Cutaway, NumberCounter, CalloutLabel, ZoomScale, Timeline, OutroLoop
]);
export const Episode = z.object({ id: z.string(), title: z.string(), scenes: z.array(Scene).min(4).max(14) });
```

**Kenapa video ke-2 dst hampir tanpa token generatif berbayar:**

1. **Schema sebagai pagar.** Zod yang sama dipakai tiga kali: diubah jadi JSON Schema untuk prompt, untuk validasi output AI (gagal → retry otomatis dengan pesan error), dan untuk props Remotion. AI tidak bisa "mengarang" scene yang tidak ada.
2. **Timing otomatis.** Skrip TTS menghasilkan satu WAV per scene; `calculateMetadata` di Remotion membaca durasi audio dan menghitung `durationInFrames`. AI tidak pernah menghitung detik.
3. **Output kecil.** `episode.json` hanya beberapa kilobyte. Model gratis bawaan OpenCode (atau agent yang sudah dilanggan) cukup untuk pekerjaan ini: JSON Schema masuk ke prompt, hasil divalidasi Zod dan di-retry otomatis. Biaya token berbayar = 0 selama masih dalam kuota gratis `[ESTIMASI]`.
4. **Aturan "3 episode".** Komponen baru hanya dibuat jika 3 episode membutuhkannya. Sebelum itu, susun dari scene yang ada. Inilah satu-satunya saat agent berbayar dipanggil lagi.

| Pekerjaan | Video #1 | Video #2 dst |
| --- | --- | --- |
| Engine, schema, 8–10 scene | Berat: agent berbayar (Claude Code/Codex), beberapa sesi | 0 |
| Naskah | Agent/chat | 1 prompt di OpenCode (model gratis), atau 1 prompt di chat berbayar |
| `episode.json` | — | OpenCode (model gratis): 0 token berbayar selama dalam kuota gratis |
| Debug render | Sering | Jarang (hanya jika ada komponen baru) |
| Caption per platform | Manual | Di-generate dari field `title` + `scenes[].vo` oleh model gratis di OpenCode |

Setup sekali: pasang skill resmi Remotion untuk agent — `npx skills add https://github.com/remotion-dev/skills --skill remotion-best-practices` — bisa dipakai Claude Code, Codex, OpenCode, Antigravity `[COMMUNITY]` ([direktori skill](https://mcpservers.org/claude-skills/remotion/remotion-best-practices)). Ini mengurangi trial-error (dan token) saat membangun engine.

### E2. Pembagian peran antar AI tool

Prinsip: **agent mahal untuk arsitektur, model gratis untuk repetisi.**

| Tool | Paling efisien untuk | Tugas di pipeline | Biaya |
| --- | --- | --- | --- |
| Claude Code | Perubahan multi-file yang butuh konsistensi arsitektur | Desain engine, Zod schema, scene components, refactor besar | Termasuk Claude Pro US$20/bulan (US$17 jika tahunan); Claude Free tidak termasuk Claude Code `[COMMUNITY]` ([ringkasan](https://wotai.co/blog/claude-code-vs-codex-pricing)) |
| Codex | Tugas paralel/terisolasi, review | Varian komponen, unit test schema, investigasi error render, code review | Termasuk ChatGPT Plus US$20/bulan; Free/Go punya akses terbatas `[COMMUNITY]` ([ringkasan](https://myclaw.ai/blog/codex-pricing-vs-claude-code)) |
| Antigravity | Iterasi visual dengan agent browser | Cek tampilan scene di Remotion Studio, prototipe animasi cepat | Individual US$0 dengan batas mingguan; Google AI Pro US$20 `[VERIFIED]` ([docs plans](https://antigravity.google/docs/plans)) |
| OpenCode | Agent terminal yang bisa pakai model apa pun | Menjalankan `ep-json`, revisi naskah, caption — dengan model gratis bawaan (provider bisa diganti: `LLM_PROVIDER`) | Gratis, open source (MIT), ada model gratis bawaan `[VERIFIED]` ([opencode.ai](https://opencode.ai)) |
| Model lokal (opsional) | Pekerjaan berulang berbasis schema | Naskah → JSON, variasi hook, caption | **Tidak dipasang secara default.** Mis. Ollama, hanya dipasang bila diminta. Jika dipakai: RAM 16 GB → kelas 7–14B kuantisasi 4-bit `[COMMUNITY]` |

Aturan pakai di M2:

- Jika kelak memasang model lokal (mis. Ollama, opsional dan hanya atas instruksi), jangan jalankan bersamaan dengan render Remotion di Mac 8–16 GB; keduanya berebut unified memory.
- Pakai agent berbayar dalam **sesi terfokus** ("bangun scene FlowDiagram sesuai spec ini"), bukan obrolan terbuka.
- Simpan `CLAUDE.md`/`AGENTS.md` di repo berisi aturan engine, supaya tiap sesi tidak mengulang konteks.

### E3. Pipeline end-to-end

```mermaid
flowchart TD
  A["1. Ide Konten (/content-ideation) → brief.md + Modul 1-5"] --> B["2. Naskah, Hooks & TTS Pack (/script-tts-id) → naskah.md + tts-pack.md"]
  B --> D{"Gate 1: Lolos uji baca & cek sumber?"}
  D -- tidak --> B
  D -- ya --> F["2b. VO Final (AI Studio / ElevenLabs / Mic) → ep:vo --import (-14 LUFS)"]
  D -- paralel --> S["3. Storyboard (/motion-storyboard) → storyboard.md + Safe Zone + Gap Check"]
  S --> I{"Butuh visual baru & ≥ 3 episode?"}
  I -- ya --> J["4. Reusable Assets (/reusable-assets) → catalog.json + LICENSES.md"]
  I -- tidak --> AU["5. Audio Anti-AI (/audio-curation-anti-ai) → BGM & Foley per Modul"]
  J --> AU
  F --> E["6a. ep-json (validasi Zod) + calculateMetadata"]
  AU --> E
  E --> K["6b. ep-captions: whisper.cpp + vo baku → captions.json"]
  K --> H["6c. Still QC & Preview Studio (safe zone + caption + audio)"]
  H --> L["6d. Render 9:16 H.264 VideoToolbox (+ 16:9 kompilasi)"]
  L --> M["6e. Caption per platform (publishing/captions/)"]
  M --> N["7. Jadwalkan: YouTube Studio, TikTok Studio, Meta Business Suite"]
  N --> O["8. Catat metrik 48 jam & 7 hari (publishing/metrics.csv)"]
  O --> A
```

**1–2. Riset ide & validasi angle**

- Sumber: bank ide B1, autocomplete pencarian YouTube/TikTok, pertanyaan di komentar video sejenis, Google Trends.
- Validasi proksi `[ESTIMASI]`: cari 5 video dengan topik sama. Jika ada yang view-nya jauh di atas jumlah follower kanalnya, topiknya punya permintaan di luar basis follower. Catat metodenya di spreadsheet, bukan perasaan.

**3. Naskah storytelling yang tidak "bau AI"**

- Struktur: Hook (≤ 12 kata) → jangkar keseharian → kendala → solusi naif gagal → 2–3 mini-reveal → payoff → loop/CTA. Panjang 120–180 kata untuk 50–75 detik `[ESTIMASI]`.
- Teknik prompt:
  1. Beri **3 naskah terbaikmu sendiri** sebagai contoh gaya (few-shot), bukan deskripsi gaya.
  2. Daftar kata terlarang: "di era digital", "mari kita", "tentunya", "sangat penting", "dunia teknologi", "tak hanya itu", "menariknya".
  3. Aturan lisan: kalimat ≤ 12 kata, pakai "kamu", boleh "nggak"/"kok", satu analogi saja.
  4. Minta AI menulis **3 hook berbeda**, kamu yang memilih.
  5. Bacakan keras-keras; ubah kalimat yang membuatmu tersandung.
- Fakta: tiap angka di naskah wajib punya sumber di `naskah.md`; tampilkan sumbernya di caption.

**5. Voice over**

| Opsi | Bahasa Indonesia | Kualitas | Lisensi komersial | Cara jalan di M2 | Label |
| --- | --- | --- | --- | --- | --- |
| Rekam suara sendiri | Ya | Paling autentik; suara jadi identitas kanal | Milikmu | Mic eksternal + Audacity/ffmpeg | `[ESTIMASI]` |
| Google Cloud TTS **Chirp 3: HD** | Ya (id-ID) | Tinggi | Ya | API cloud; gratis 1 juta karakter/bulan, lalu US$30 per 1 juta karakter; wajib aktifkan billing | `[VERIFIED]` ([harga](https://cloud.google.com/text-to-speech/pricing), [bahasa](https://docs.cloud.google.com/text-to-speech/docs/chirp3-hd)) |
| Azure Speech Neural (F0) | Ya | Menengah-tinggi | Ya | API cloud; gratis 0,5 juta karakter/bulan | `[VERIFIED]` ([harga](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/speech-services/)) |
| **VoxCPM2** (open source, lokal) | Ya (30 bahasa) | Bervariasi per bahasa; bisa kloning suaramu sendiri | Apache-2.0 | PyTorch + MPS (bisa jatuh ke CPU, lambat) atau port MLX komunitas (int8 ± 3 GB) | `[VERIFIED]` ([model card](https://huggingface.co/openbmb/VoxCPM2), [FAQ Mac](https://voxcpm.readthedocs.io/en/latest/faq.html)) · `[COMMUNITY]` port MLX |
| `say -v Damayanti` (bawaan macOS) | Ya | Rendah | — | Bawaan | Pakai hanya sebagai VO sementara untuk mengecek timing `[COMMUNITY]` |
| ElevenLabs Free | Ya | Tinggi | **Tidak** — non-komersial + wajib atribusi | Web/API | `[VERIFIED]` ([billing docs](https://elevenlabs.io/docs/overview/administration/billing)) |
| ElevenLabs Starter | Ya | Tinggi, ekspresif | Ya | Web/API; 30.000 kredit (± 30 menit) dengan harga US$5–6/bulan tergantung sumber | `[COMMUNITY]` ([ringkasan](https://dupple.com/learn/is-elevenlabs-free)) |
| Fish Audio S2 (open weights) | Ya (80+ bahasa) | Tinggi | **Tidak** tanpa lisensi terpisah (research license) | Lokal berat | `[VERIFIED]` ([Vercel model page](https://vercel.com/ai-gateway/models/s2-pro)) |

Rekomendasi: fase awal pakai **suara sendiri** atau **Chirp 3: HD** (naskah 60 detik ± 1.000 karakter, jadi kuota gratis jauh melebihi kebutuhan `[ESTIMASI]`). ElevenLabs Starter hanya jika uji A/B 5 vs 5 video menunjukkan kenaikan completion rate yang konsisten — itulah ROI-nya. Jangan pakai ElevenLabs Free atau Fish S2 untuk kanal yang akan dimonetisasi.

**6. Aset visual**

| Kebutuhan | Solusi | Kenapa |
| --- | --- | --- |
| 80% visual (diagram, panah, paket data, layar HP) | Bentuk geometris di React/SVG dalam `primitives/` | Bisa dianimasikan per properti, konsisten, ukuran file kecil |
| Ikon | Pustaka ikon open source (mis. Lucide, Phosphor, Tabler) | Lisensi permisif; satu pustaka saja supaya garisnya seragam |
| Animasi kecil | Lottie lewat `@remotion/lottie` | Cek lisensi tiap file sebelum dipakai |
| Objek nyata yang sulit digambar (menara, kabel laut) | AI image generation, lokal (mis. aplikasi Draw Things di Mac) atau layanan berbayar | Hanya untuk "hero shot"; simpan prompt + seed + style di `theme/` `[COMMUNITY]` |

Konsistensi gaya antar episode: satu palet di `tokens.ts` (biru = data, oranye = pengguna, merah = error), satu ketebalan garis, satu font, dan **pustaka "karakter benda"** (HP, server, satpam, paket) yang dipakai ulang tiap episode.

**9. Motion & render di M2**

```ts
// remotion.config.ts
import { Config } from "@remotion/cli/config";
Config.setVideoImageFormat("jpeg");           // default, paling cepat
Config.setCodec("h264");                       // default
Config.setConcurrency("50%");                  // titik awal, lalu tuning
Config.setHardwareAcceleration("if-possible"); // VideoToolbox
```

```bash
npx remotion render Ep011 out/ep011-9x16.mp4 --codec h264 --hardware-acceleration if-possible
```

- Komposisi 1080 × 1920, 30 fps.
- Hardware encoding di macOS lewat VideoToolbox; H.264 dan H.265 didukung sejak Remotion v4.0.236 `[VERIFIED]` ([docs](https://remotion.dev/docs/hardware-acceleration)).
- Default Remotion: codec H.264, CRF 18, preset x264 `medium`, frame JPEG `[VERIFIED]` ([config docs](https://www.remotion.dev/docs/config)). Jika hasil VideoToolbox terlihat kotak-kotak, kembali ke encoder software dengan CRF 18.
- Concurrency: maksimum = jumlah thread CPU. Uji beberapa nilai dengan opsi benchmark Remotion (`setBenchmarkConcurrencies`, mis. `"2,4,6,8"`) dan pilih yang tercepat `[VERIFIED]`.
- Sejak v4.0.534, Remotion memakai shared-memory capture yang melewati kompresi JPEG per frame; Intel Mac dan Windows tidak memakainya `[VERIFIED]` ([docs](https://www.remotion.dev/docs/shared-memory-capture)).
- Target waktu render: tetapkan sendiri setelah benchmark pertama. Ukur `waktu render ÷ durasi video`; jika naik dari episode ke episode, cari efek mahal (blur, shadow besar, banyak layer transparan) `[ESTIMASI]`.
- Lisensi: Remotion gratis untuk individu dan organisasi ≤ 3 orang, termasuk komersial `[VERIFIED]` ([license FAQ](https://www.remotion.dev/docs/license/faq)).

**8 & 9b. Audio mixing, subtitle, mastering**

- Subtitle **burned-in** (banyak yang nonton tanpa suara). Transkripsi lokal dengan `@remotion/install-whisper-cpp` (whisper.cpp memakai Metal/Core ML di Apple Silicon), lalu `createTikTokStyleCaptions()` dari `@remotion/captions` untuk caption per kata `[VERIFIED]` ([docs](https://www.remotion.dev/docs/captions/transcribing)).
- Karena naskah sudah ada, pakai whisper hanya untuk **timestamp**, lalu ganti teksnya dengan kata dari naskah — nol typo.
- Unggah juga file SRT ke YouTube untuk aksesibilitas dan pencarian.
- Loudness: normalisasi VO dengan filter `loudnorm` ffmpeg ke sekitar −14 LUFS; musik latar 18–25 dB di bawah suara `[COMMUNITY]`. Musik dari pustaka bebas royalti resmi (mis. YouTube Audio Library); di TikTok/Reels pakai pustaka musik komersial bawaan platform.

**11. Publikasi & penjadwalan**

- YouTube Studio: jadwal bawaan, gratis.
- TikTok Studio (web/aplikasi Studio): akun Creator/Business, 15 menit sampai 10 hari ke depan `[VERIFIED]` ([TikTok](https://ads.tiktok.com/business/en-US/blog/introducing-video-scheduler-now-you-can-plan-tiktoks-in-advance)).
- Meta Business Suite: jadwalkan Reels Facebook + Instagram sekaligus, gratis.
- Caption tiap platform dibuat model gratis (OpenCode) dari `episode.json`, dengan panjang sesuai tabel E4.

### E4. Spesifikasi deliverable per platform

Semua platform: **9:16, 1080 × 1920, H.264 + AAC, 30 fps.** Taruh semua teks penting di area tengah ± 900 × 1400 px; subtitle di sekitar y = 1.050–1.200 supaya tidak tertutup UI Reels `[COMMUNITY]` ([panduan safe zone](https://adaptlypost.com/blog/social-media-safe-zones-2026-complete-guide)).

| Platform | Durasi maks | Durasi target `[ESTIMASI]` | Area aman (dari tepi 1080×1920) | Hook yang bekerja | Caption `[ESTIMASI]` | Perilaku audiens |
| --- | --- | --- | --- | --- | --- | --- |
| TikTok | 10 menit rekam di aplikasi, 60 menit upload `[COMMUNITY]` ([Buffer](https://buffer.com/library/instagram-reels-length)) | 45–75 dtk | Atas 108, bawah 320, kiri 60, kanan 120 px `[COMMUNITY]` ([Ignite](https://www.ignitesocialmedia.com/content-creation/what-are-the-safe-zones-for-tiktoks-and-instagram-reels/)) | Pertanyaan + gerakan di frame pertama; nada santai | 1–2 kalimat + 3–5 hashtag; kata kunci di kalimat pertama (TikTok dipakai sebagai mesin pencari) | S1 dominan; komentar dan stitch tinggi; toleran gaya kasual |
| Instagram Reels | Upload bisa sampai 20 menit, tapi hanya ≤ 3 menit direkomendasikan ke non-follower `[COMMUNITY]` ([Buffer](https://buffer.com/resources/instagram-reels-length)) | 45–90 dtk | Atas ± 270, bawah ± 670, sisi ± 65 px `[COMMUNITY]` ([turunan Meta Ads Guide](https://www.lilachbullock.com/instagram-reels-safe-zone/)) | Visual rapi dan estetis; teks hook besar | 2–4 baris; ajakan "simpan" dan "kirim ke teman" | Share lewat DM dan save; menghargai desain |
| Facebook Reels | Ikuti Reels Meta | 60–90 dtk | Sama dengan Instagram Reels | Langsung ke manfaat praktis dan rasa aman | 1–2 kalimat, tanpa banyak hashtag | S2 dominan; share ke grup dan keluarga; komentar pengalaman |
| YouTube Shorts | 3 menit `[VERIFIED]` ([YouTube Help](https://support.google.com/youtube/answer/15424877)) | 45–60 dtk | Pakai area tengah universal ± 900 × 1400 `[COMMUNITY]` | Janji jawaban jelas; judul berbasis pertanyaan yang dicari | Judul ≤ 60 karakter berisi kata kunci + deskripsi pendek dengan sumber | Datang dari feed dan pencarian; bisa diarahkan ke video panjang |

### E5. Tabel stack tool

Kurs acuan: US$1 ≈ Rp18.250 (kurs tengah BI, 17 November 2026) `[VERIFIED]` ([JournalArta](https://journalarta.com/news/2026/11/17/kurs-dollar-ke-rupiah-hari-ini-17-11-2026/)).

| Tahap | Opsi gratis / lokal | Opsi berbayar | Harga & batas | Catatan Apple Silicon |
| --- | --- | --- | --- | --- |
| Riset ide | Autocomplete YouTube/TikTok, Google Trends, komentar kompetitor | Tool analitik kanal pihak ketiga | Cek harga di situs resmi | Web |
| Naskah | OpenCode (model gratis bawaan) | Claude Pro / ChatGPT Plus | US$20/bulan masing-masing; kuota gratis bisa berubah `[ESTIMASI]` | Native macOS |
| Coding agent | OpenCode (model gratis); Antigravity Individual | Claude Code (Pro), Codex (Plus), Google AI Pro | US$20/bulan; Antigravity gratis dengan kuota mingguan | Semua native di macOS |
| Voice over | Suara sendiri; VoxCPM2 lokal; Chirp 3: HD (1 juta karakter gratis/bulan); Azure F0 (0,5 juta) | ElevenLabs Starter | ± US$5–6/bulan, 30.000 kredit, lisensi komersial | VoxCPM2: MPS/MLX, ± 3–5 GB memori |
| Visual | SVG/React, ikon open source, Lottie, Draw Things | Layanan AI image generation | Cek harga di situs resmi | Draw Things native Apple Silicon `[COMMUNITY]` |
| Motion & render | Remotion (Free License) | Remotion Company License (hanya jika tim > 3 orang) | Remotion for Creators US$25/seat/bulan `[VERIFIED]` ([terms](https://www.remotion.dev/docs/terms)) | VideoToolbox H.264 sejak v4.0.236 |
| Subtitle | whisper.cpp via `@remotion/install-whisper-cpp` | ElevenLabs STT / OpenAI Whisper API via paket Remotion | Cek harga di situs resmi | Metal/Core ML |
| Audio | ffmpeg, Audacity | — | — | Native |
| Penjadwalan | YouTube Studio, TikTok Studio, Meta Business Suite | Buffer, Metricool, dll. | Cek harga di situs resmi | Web |

## F. Roadmap Eksekusi & Metrik

Target 90 hari (23 November 2026 – 20 Februari 2027): engine jadi di minggu ke-2, sekitar 40 video pendek + 3 video kompilasi panjang, dan kontrak jasa pertama sebelum hari ke-90. Output 3–4 video/minggu realistis untuk satu orang setelah engine jadi `[ESTIMASI]`.

### F1. Rencana 30-60-90

| Fase | Tanggal | Fokus | Output | Syarat lanjut ke fase berikutnya |
| --- | --- | --- | --- | --- |
| 0. Setup engine | 23 Nov – 6 Des (minggu 1–2) | Repo, Zod schema, 6–8 scene, skrip TTS/caption/render, akun Creator di 4 platform | 1 video pilot (tidak harus dipublikasi) | Satu `episode.json` baru menjadi video **tanpa mengubah kode** |
| 1. Batch pertama | 7 Des – 3 Jan (minggu 3–6) | Produksi rutin, unggah ke 4 platform + teks versi LinkedIn | 3 video/minggu = 12 video | 12 video tayang, baseline metrik tercatat per platform |
| 2. Optimasi retensi | 4 – 31 Jan (minggu 7–10) | Uji hook (1 variabel per minggu), perbaiki titik drop di grafik retensi; mulai tawarkan jasa | 4 video/minggu = 16 video + 2 kompilasi 16:9 | Dua format terbaik teridentifikasi; portofolio ≥ 20 video |
| 3. Monetisasi awal | 1 – 20 Feb (minggu 11–13) | Media kit, tawaran paket jasa ke 10 calon klien, pre-order produk digital kecil, formulir minat Facebook Content Monetization | 4 video/minggu = 12 video + 1 kompilasi | Kontrak/pesanan pertama; daftar tunggu produk |

Catatan: aturan baru YPP berlaku 1 Februari 2027, di tengah fase 3. Itulah alasan kompilasi 16:9 dimulai di fase 2.

Anggaran waktu per video setelah engine jadi `[ESTIMASI]`:

| Langkah | Waktu |
| --- | --- |
| Ide + validasi angle | 30 menit |
| Naskah + uji baca | 60 menit |
| `episode.json` + VO | 20 menit |
| Preview + perbaikan visual | 60 menit |
| Render + caption + subtitle | 20 menit |
| Caption platform + jadwal | 30 menit |
| **Total** | **± 3,5 jam** |

### F2. Metrik evaluasi per video

Tidak ada platform yang menerbitkan ambang "sehat" resmi untuk metrik ini, dan angka komunitas sangat bervariasi: satu panduan menyarankan target 75–80% "viewed" untuk Shorts ([Subscribr](https://subscribr.ai/p/youtube-shorts-analytics-metrics-viral)), sementara contoh kanal nyata yang dibahas Social Media Examiner hanya 26,6% ([SME](https://www.socialmediaexaminer.com/how-to-analyze-your-youtube-shorts/)) `[COMMUNITY]`. Karena itu, ambang di bawah adalah **titik awal** `[ESTIMASI]`, dan keputusan diambil dari **perbandingan dengan median 10 video terakhirmu sendiri**.

| Metrik | Cara hitung / tempat melihat | Ambang awal `[ESTIMASI]` | Yang diukur |
| --- | --- | --- | --- |
| Retensi 3 detik / viewed vs swiped | YouTube: "Viewed (vs. swiped away)" `[VERIFIED]` ([YouTube Help](https://support.google.com/youtube/answer/12220281)); TikTok/Reels/FB: grafik retensi di dasbor masing-masing | Di atas median kanalmu | Kekuatan hook |
| Average view duration (AVD) | Dasbor tiap platform | ≥ 50% durasi video | Tempo dan isi |
| Completion rate | % penonton sampai akhir (TikTok menampilkan langsung; lainnya dari grafik retensi) | ≥ 30% untuk video 45–60 detik | Payoff dan panjang video |
| Share rate | Share ÷ view × 100 | ≥ 0,5% | Social currency |
| Save rate | Save ÷ view × 100 | ≥ 0,5% | Nilai referensi |
| Follower growth | Follow baru per 1.000 view | ≥ 2 | Janji seri dan identitas kanal |

Sistem lampu (dipakai per video, per platform):

- **Hijau:** metrik ≥ 1,3 × median 10 video terakhir.
- **Kuning:** 0,7–1,3 × median.
- **Merah:** ≤ 0,7 × median.

Catat metrik di **48 jam** dan **7 hari** setelah tayang; distribusi short-form sering berlanjut setelah hari pertama.

### F3. Aturan iterasi

**Definisi format:** kombinasi jenis hook + struktur visual + panjang video. Ubah **satu variabel** per pengujian.

| Gejala | Diagnosis | Tindakan |
| --- | --- | --- |
| Retensi 3 detik merah, completion penonton yang bertahan bagus | Hook lemah | Ganti jenis celah (paradoks → skala → tersembunyi); frame pertama harus bergerak |
| Hook hijau, grafik turun tajam di detik 15–30 | "Lembah tengah" | Pindahkan solusi naif lebih awal, tambahkan loop kedua, potong konteks |
| Retensi bagus, share/save merah | Payoff kurang kuat atau kurang berguna | Perkuat reframe di akhir, tambahkan "cara cek sendiri" |
| Semua bagus di satu platform, merah di lainnya | Ketidakcocokan platform | Sesuaikan durasi dan caption per tabel E4, jangan ubah engine |

Kapan **mengulang** format: minimal 2 dari 6 metrik hijau di 3 dari 5 video terakhir.

Kapan **mengganti** format: setelah **minimal 10 video dalam ≥ 3 minggu** di platform yang sama, semua metrik inti kuning/merah dan tidak ada tren naik `[ESTIMASI]`. Alasannya: performa satu video sangat dipengaruhi variasi distribusi algoritma; satu atau dua video tidak cukup untuk menyimpulkan.

Kapan **menggandakan**: video hijau di ≥ 3 metrik → buat 2 episode lanjutan dengan topik bersebelahan dan masukkan ke kompilasi panjang.

### F4. Estimasi biaya bulanan

Kurs US$1 ≈ Rp18.250. Harga belum termasuk pajak layanan digital yang berlaku.

| Komponen | Versi gratis | Versi hemat | Versi upgrade |
| --- | --- | --- | --- |
| Coding agent | Antigravity Individual + OpenCode (model gratis): Rp0 | Claude Pro **atau** ChatGPT Plus (US$20): ± Rp365.000 | Sama: ± Rp365.000 |
| Voice over | Suara sendiri / Chirp 3: HD dalam kuota gratis: Rp0 | Rp0 | ElevenLabs Starter (US$5–6): ± Rp91.000–110.000 |
| Remotion | Rp0 (Free License) | Rp0 | Rp0 selama tim ≤ 3 orang |
| Toko produk digital | Lynk Basic: Rp0 tetap (5% per transaksi) | Rp0 tetap | Lynk Pro: Rp99.000 (3% per transaksi) |
| Penjadwalan & analitik | Tool bawaan platform: Rp0 | Rp0 | Opsional; cek harga |
| **Total biaya tetap** | **Rp0** | **± Rp365.000** | **± Rp555.000–574.000** |

Kapan upgrade layak (ROI):

- **Agent berbayar:** saat membangun engine (fase 0) dan saat aturan "3 episode" memicu komponen baru. Bisa berlangganan per bulan hanya di bulan yang butuh.
- **ElevenLabs Starter:** hanya jika uji A/B menunjukkan kenaikan completion rate yang konsisten dibanding suara sendiri/Chirp 3: HD.
- **Lynk Pro:** saat omzet produk digital di atas ± Rp5 juta/bulan, karena selisih 2% mulai menutup Rp99.000 `[ESTIMASI]` (titik impas: Rp99.000 ÷ 2% = Rp4,95 juta).

## Daftar Sumber

Diakses 22 November 2026.

**Psikologi konten**

- [Loewenstein (1994), The Psychology of Curiosity](https://doi.org/10.1037/0033-2909.116.1.75)
- [Berger & Milkman (2012), What Makes Online Content Viral?](https://doi.org/10.1509/jmr.10.0353)

**Remotion**

- [License & pricing](https://www.remotion.dev/docs/license/pricing) · [License FAQ](https://www.remotion.dev/docs/license/faq) · [Terms](https://www.remotion.dev/docs/terms)
- [Hardware acceleration](https://remotion.dev/docs/hardware-acceleration) · [Config](https://www.remotion.dev/docs/config) · [Shared-memory capture](https://www.remotion.dev/docs/shared-memory-capture)
- [Transcribing audio](https://www.remotion.dev/docs/captions/transcribing) · [install-whisper-cpp](https://remotion.dev/docs/install-whisper-cpp)
- [Skill remotion-best-practices](https://mcpservers.org/claude-skills/remotion/remotion-best-practices)

**Voice over**

- [ElevenLabs billing docs](https://elevenlabs.io/docs/overview/administration/billing) · [ElevenLabs pricing](https://elevenlabs.io/pricing) · [Ringkasan free plan (Dupple)](https://dupple.com/learn/is-elevenlabs-free)
- [Google Cloud TTS pricing](https://cloud.google.com/text-to-speech/pricing) · [Chirp 3: HD bahasa](https://docs.cloud.google.com/text-to-speech/docs/chirp3-hd)
- [Azure Speech pricing](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/speech-services/)
- [VoxCPM2 model card](https://huggingface.co/openbmb/VoxCPM2) · [VoxCPM FAQ (Mac/MPS)](https://voxcpm.readthedocs.io/en/latest/faq.html) · [VoxCPM2 MLX int8](https://huggingface.co/aufklarer/voxcpm2-mlx-int8)
- [Fish Audio S2 Pro (lisensi)](https://vercel.com/ai-gateway/models/s2-pro)

**AI coding tools**

- [Antigravity plans](https://antigravity.google/docs/plans) · [OpenCode](https://opencode.ai)
- [Claude Code vs Codex pricing (WotAI)](https://wotai.co/blog/claude-code-vs-codex-pricing) · [MyClaw](https://myclaw.ai/blog/codex-pricing-vs-claude-code)

**Platform & monetisasi**

- [YouTube expanded YPP](https://support.google.com/youtube/answer/13429240) · [YPP eligibility](https://support.google.com/youtube/answer/72851) · [Shopping affiliate](https://support.google.com/youtube/answer/13376398) · [Shorts 3 menit](https://support.google.com/youtube/answer/15424877) · [Analitik Shorts](https://support.google.com/youtube/answer/12220281)
- [Perubahan YPP 2027 (Search Engine Journal)](https://www.searchenginejournal.com/youtube-updates-partner-program-terms-shorts-payout-rules/585331/) · [NewscastStudio](https://www.newscaststudio.com/2026/08/10/youtube-partner-program-monetization-changes-2027/)
- [TikTok Creator Rewards: negara (Quasa)](https://quasa.io/media/tiktok-creator-rewards-program-eligible-countries-in-2026) · [TikTok Video Scheduler](https://ads.tiktok.com/business/en-US/blog/introducing-video-scheduler-now-you-can-plan-tiktoks-in-advance)
- [Facebook Content Monetization](https://creators.facebook.com/tools/facebook-content-monetization) · [Facebook di Indonesia (ringkasan)](https://www.lilachbullock.com/facebook-pay-per-1000-views-indonesia/) · [Rest of World via Briefly](https://briefly-prod.herokuapp.com/anchor/Social_media_marketing/story/creators-are-cashing-in-on-a-facebook-renaissance)
- [Meta: Gifts & Subscriptions](https://creators.facebook.com/giving-more-creators-around-the-world-ways-to-earn-money)
- [Safe zone TikTok & Reels (Ignite)](https://www.ignitesocialmedia.com/content-creation/what-are-the-safe-zones-for-tiktoks-and-instagram-reels/) · [Reels safe zone](https://www.lilachbullock.com/instagram-reels-safe-zone/) · [Safe zone universal (AdaptlyPost)](https://adaptlypost.com/blog/social-media-safe-zones-2026-complete-guide) · [Durasi Reels (Buffer)](https://buffer.com/resources/instagram-reels-length)

**Audiens, produk digital, kurs**

- [DataReportal Digital 2026 Indonesia](https://datareportal.com/reports/digital-2026-indonesia) · [detikInet](https://inet.detik.com/cyberlife/d-8284797/orang-indonesia-doyan-main-medsos-tiktok-jadi-pengguna-paling-banyak)
- [Mayar fees](https://docs.mayar.id/mor/fees) · [Biaya Lynk.id (Quasa)](https://quasa.io/id/media/lynkid-atau-sid-shop-biaya-mana-yang-paling-terasa-saat-jualan)
- [Kurs BI 17 November 2026 (JournalArta)](https://journalarta.com/news/2026/11/17/kurs-dollar-ke-rupiah-hari-ini-17-11-2026/)
- [Benchmark Shorts (Subscribr)](https://subscribr.ai/p/youtube-shorts-analytics-metrics-viral) · [Social Media Examiner](https://www.socialmediaexaminer.com/how-to-analyze-your-youtube-shorts/)
