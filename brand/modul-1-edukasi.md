# Modul 1 · Edukasi (cara kerja)

Terang, jernih, ramah, "oh, ternyata begitu". Wajah utama channel. Gaya flat illustration informatif ala Kurzgesagt: bidang warna tegas, bentuk sederhana, satu karakter atau objek yang dipersonifikasi. Token inti ada di [inti-brand](inti-brand.md).

**Konten yang masuk**

- [Bank ide](../research/idea-bank.md): tema cara kerja (Aplikasi ↔ server, Chat & notifikasi, Internet & infrastruktur, Error & crash, Lokasi & sensor, AI & rekomendasi, Belanja & uang, Maps, GPS, Cuaca, Tiket, Belanja, Tracking, Notifikasi banjir, Aplikasi sehari-hari, Android, iPhone, iOS, Sejarah seluler bagian teknis). Ini mayoritas bank.
- [Bank HP](../research/hp-gadget/README.md): Hardware, Software & OS, AI di HP (cara kerja), serial 2 Bedah Isi HP dan serial 3 Di Balik Layar OS.

**Referensi untuk dipelajari:** Kurzgesagt (bahasa bentuk, warna, infinite zoom), video "cara kerja" Apple (objek tunggal, ruang kosong), Duolingo (bentuk minimalis yang tetap playful dan cepat diproduksi).

## Token

| Aspek | Nilai |
| --- | --- |
| Latar | paper editorial hangat `#F6F4EF` + dot-grid `#E6E2D8` + backdrop default `<SundaBackdrop variant="ornamen-wireframe" />` (overlay RGBA ornamen di depan dot-grid) |
| Aksen | brand `#3D7BFF` + accent `#FFC531` untuk kata kunci |
| Warna komponen HP | Palet tetap per komponen agar konsisten antar video: chip ungu `#7C5CFF`, baterai hijau `#22A06B`, sinyal biru muda `#4CC3FF`, memori oranye `#FF8A3D` |
| Font tambahan | Tidak ada, pakai inti saja |
| Bentuk | Gaya clean editorial neo-brutalism: sudut membulat radius 24-32 px, garis luar tegas `#14171F` (4-6 px) untuk kartu/pil agar kontras tinggi di layar HP |
| Kedalaman | Bayangan keras editorial (`5px 5px 0 #14171F`) untuk kartu/pil; bayangan oval lantai lembut khusus `<TalkingHead />` |
| BGM default | `assets/music/edukasi-lofi-kalimba-98bpm.wav` (`98 BPM`, vocal-carve `-4 dB @ 2,2 kHz`, `musicVolume: 0.085` + ducking otomatis) |
| Narator default | `<TalkingHead />` Sunda (`iket: "simpul"`, `y = 1350`, `size = 164`, lip-sync RMS nyata + gerak kontekstual `left/center/right` halus) |

## Layout

- **Objek di tengah + label:** komponen HP besar di tengah, 2-3 label dengan garis penunjuk.
- **Zoom-in bertingkat:** HP → papan sirkuit → chip → transistor (infinite zoom).
- **Alur proses:** 3-4 langkah dari atas ke bawah dengan panah, satu langkah menyala pada satu waktu.
- **Analogi berdampingan:** separuh atas benda nyata (misalnya keran air), separuh bawah versi teknologinya.

## Motion dan kamera

- Elemen masuk dengan `spring.pop` yang dilunakkan (damping 12-15) agar ada pantulan kecil yang ramah.
- Squash and stretch dan anticipation (prinsip Disney) untuk objek yang dipersonifikasi, misalnya baterai yang "lelah" melorot sebelum jatuh.
- Kamera: drift pelan di tiap scene, zoom-in bertingkat sebagai gerakan andalan, punch-in hanya untuk punchline.
- Tempo: ganti visual setiap 2-3 detik.

## Suara

- Musik: lo-fi atau elektronik ringan yang cerah, 90-110 BPM, tanpa vokal.
- SFX inti: pop (elemen muncul), whoosh lembut (transisi), ding (fakta kunci), click (label menempel).
- SFX humor: maksimal 2 per video, di momen personifikasi.

## Humor

Analogi dan personifikasi: komponen diberi wajah dan sifat (prosesor yang sok sibuk, RAM yang pelupa). Lelucon harus memperjelas cara kerja, bukan selingan. Baris siap pakai: jenis Analogi dan Personifikasi di [humor-indonesia](../research/hp-gadget/humor-indonesia.md) dan [humor-global](../research/hp-gadget/humor-global.md).

## Struktur ± 45 detik

| Waktu | Bagian |
| --- | --- |
| 0-3 dtk | **Hook:** pertanyaan atau fakta mengejutkan, objeknya langsung di layar |
| 3-10 dtk | **Masalah:** kenapa ini penting untuk penonton sehari-hari |
| 10-35 dtk | **Cara kerja:** 3 langkah, satu analogi atau joke di tengah |
| 35-42 dtk | **Payoff:** "jadi, lain kali kamu …" |
| 42-45 dtk | **Outro:** sonic logo + ajakan ringan |

Episode yang lebih panjang (target 50-65 dtk) menggeser proporsi fase di atas, bukan menambah fase.

## Jangan

- Lebih dari 3 label sekaligus di satu frame.
- Diagram teknis asli (skema pabrikan) tanpa disederhanakan.
- Istilah teknis tanpa terjemahan bahasa sehari-hari di caption.
