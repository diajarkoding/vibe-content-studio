# Modul 5 · Observasi dan di balik layar (perilaku pengguna dan vibe coding)

Santai, jujur, cepat, "wkwk, ini aku banget". Modul paling personal: bagian perilaku memotret kebiasaan pengguna HP, bagian vibe coding memperlihatkan pengalamanmu sendiri sebagai developer. Token inti ada di [inti-brand](inti-brand.md).

**Konten yang masuk**

- [Bank ide](../research/idea-bank.md): ide yang berangkat dari kebiasaan dan kekesalan sehari-hari: #30 Aplikasi penguras baterai, #31 HP makin lambat, #92 Kenapa orang berhenti buka notifikasi, #96 Mute tanpa ketinggalan info.
- [Bank HP](../research/hp-gadget/README.md): Perilaku pengguna, Vibe coding; serial 5 Psikologi & Kebiasaan HP, serial 6 Tantangan Vibe Coding, serial 7 Rahasia Dapur Developer. Fitur AI yang "dipromosikan tapi jarang dipakai" (HP-094) juga cocok di sini.

**Referensi untuk dipelajari:** Fireship (tempo cepat, humor sarkastis, meme, kode di layar; ada template Remotion bergaya Fireship), format "POV" dan "tipe-tipe orang" di TikTok, devlog dengan screen recording.

## Token

| Aspek | Nilai |
| --- | --- |
| Latar | Gelap ala editor kode `#0D1117`, atau UI HP buatan ulang untuk bagian perilaku |
| Aksen | Lime `#A3E635` (kursor, highlight kode, 12,6:1) + ungu `#A78BFA` (komentar, label, 7,0:1). Hindari hijau khas Android agar tidak terasa seperti brand Google. |
| Teks | `#E6EDF3` di latar gelap (16,0:1) |
| Font tambahan | JetBrains Mono menjadi font kedua utama (kode, terminal, prompt AI). Hook tetap Plus Jakarta Sans. |
| Bentuk | Jendela aplikasi dengan title bar, gelembung chat, kartu notifikasi, radius 12-16 px |
| Elemen khas | Kursor berkedip, efek mengetik, gelembung prompt AI vs jawaban AI, angka "waktu terbuang" |

## Layout

- **Jendela editor/terminal:** kode atau prompt mengetik sendiri, baris penting di-highlight lime.
- **Chat dengan AI:** gelembung prompt kamu vs balasan AI, untuk menceritakan proses vibe coding.
- **Screen recording dalam bingkai HP:** rekaman layar di dalam `<PhoneMockup>`, dengan lingkaran sentuhan.
- **POV / tipe-tipe orang:** layar HP buatan ulang (notifikasi menumpuk, 47 tab terbuka) dengan label kebiasaan.
- **Sebelum vs sesudah:** hasil aplikasi atau fitur, dengan statistik waktu.

## Motion dan kamera

- Paling cepat di antara semua modul: elemen masuk `t.s`, hard cut lebih sering daripada transisi.
- Efek mengetik ± 20-30 karakter/detik, dipercepat untuk kode panjang. Teks yang harus dibaca tetap berhenti ≥ 1,5 detik.
- Kamera: punch-in ke baris kode atau wajah reaksi, speed ramp di screen recording (bagian membosankan dipercepat), shake saat error muncul.
- Tempo: 1-2 detik per visual. Cutaway meme 0,5-1,5 detik.

## Suara

- Musik: lo-fi beat atau synthwave, 85-100 BPM untuk observasi, sedikit lebih cepat untuk vibe coding.
- SFX inti: ketikan keyboard, error (gaya Windows/macOS tapi buatan sendiri atau berlisensi), notifikasi bertubi-tubi, record scratch saat kenyataan tidak sesuai harapan, success chime saat build berhasil.
- SFX meme paling banyak di modul ini, maksimal 4-5 per video, tetap di bawah volume narator.

## Humor

Paling bebas: relatable dan self-deprecating ("AI-nya bilang 'sudah saya perbaiki'. Sudah saya perbaiki apanya?"). Menertawakan diri sendiri atau kebiasaan umum boleh; menertawakan kelompok atau orang tertentu tidak. Baris siap pakai: kategori Perilaku dan Vibe coding di bank humor, jenis Self-deprecating dan Relatable.

## Struktur ± 45 detik

**Observasi perilaku**

| Waktu | Bagian |
| --- | --- |
| 0-3 dtk | **Hook POV:** "POV: baterai 5% tapi kamu masih …" |
| 3-20 dtk | 2-3 kebiasaan dengan reaksi |
| 20-38 dtk | **Penjelasan teknis singkat** kenapa itu terjadi atau apa dampaknya |
| 38-45 dtk | **Tips + outro** |

**Vibe coding / di balik layar**

| Waktu | Bagian |
| --- | --- |
| 0-3 dtk | **Hook** hasil akhir atau kegagalan lucu |
| 3-25 dtk | **Prosesnya:** prompt, error, perbaikan |
| 25-38 dtk | **Pelajaran** yang bisa dipakai penonton |
| 38-45 dtk | **Outro** |

## Jangan

- Menampilkan API key, token, email, atau data pribadi di screen recording. Blur sebelum render.
- Kode terlalu kecil untuk dibaca di HP (di bawah 40 px). Potong dan perbesar bagian penting saja.
- Meme dengan karakter film/TV atau potongan acara berhak cipta. Pakai reaction buatan sendiri atau maskot channel.
