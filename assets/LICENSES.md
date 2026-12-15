# Lisensi aset

Catat tiap aset (Visual, BGM, SFX-Foley, Lottie, Hero, VO): sumber, URL, lisensi, dan bukti boleh untuk komersial.
Manifest aktif yang dibaca skill dan `explainer-engine/` ada di [catalog.json](catalog.json).

| Kategori | File | Sumber | Lisensi | Komersial? | Catatan |
| --- | --- | --- | --- | --- | --- |
| SFX-Foley | `assets/sfx/*.wav` (ping, tick, thud, whoosh) | Dibuat sendiri, disintesis dengan ffmpeg (`aevalsrc`/`anoisesrc`) | Milik sendiri | Ya | Placeholder sintetis; ganti/layer dengan Foley organik via `/audio-curation-anti-ai` |
| Visual | Ikon (`lucide-react`) | https://lucide.dev | ISC | Ya | Satu pustaka ikon untuk seluruh `primitives/registry.tsx` |
| Hero | `assets/hero/talking-head-sunda/` (`sunda-*.png` + `parts/*.png`) | Dipecah & diekstrak transparan dari `assets/talking-head-sunda.jpeg` milik kreator | Milik sendiri | Ya | 3 preset penuh + 9 part modular 512×512 RGBA (`head-base`, 3 `iket-*`, 3 `mouth-*`, 2 `eyes-*`) + `meta.json` untuk `<TalkingHead />` |
| Background | `assets/backgrounds/sunda-tech/bg-01..05-*.png` | Dipecah 5 panel 9:16 (`1080×1920`) dari `assets/background-sunda-tech.jpeg` milik kreator (plus `bg-05` revisi RGBA transparan) | Milik sendiri | Ya | 5 latar Sunda-Tech reusable (`batik-circuit`, `wayang-cyber`, `pegunungan-signal`, `kujang-bambu`, `ornamen-wireframe` overlay RGBA bebas garis kotak di depan dot-grid) + `meta.json` untuk `<SundaBackdrop />` |
| BGM | `assets/music/edukasi-lofi-kalimba-98bpm.wav` | Komposisi sendiri (Node PCM + FFmpeg EQ vocal-carve 2.2 kHz) | Milik sendiri | Ya | 98 BPM Cmaj9–Am9–Fmaj7–G6 warm lo-fi kalimba/electric piano untuk Modul 1 Edukasi |
| BGM | `assets/music/keputusan-percussive-groove-118bpm.wav` | Komposisi sendiri (Node PCM + FFmpeg EQ vocal-carve 2.2 kHz) | Milik sendiri | Ya | 118 BPM Dm9–G13–Bbmaj7–A7sus4 tight percussive dry-funk groove untuk Modul 4 Keputusan |
| SFX-Foley | `assets/sfx/splash.wav`, `power-fail.wav`, `stamp.wav` | Desain berlapis sendiri (Node PCM multi-band + FFmpeg loudnorm) | Milik sendiri | Ya | Foley taktil untuk air jatuh (`splash`), klik mati total (`power-fail`), dan cap stempel (`stamp`) |
| Hero | `assets/hero/hero-phone-rice-bowl.jpg`, `hero-usbc-rice-paste.jpg`, `hero-pcb-corrosion.jpg` | Di-generate untuk proyek kanal via `image-generator` (2026-12-15, cel-shaded flat-2D outline `#14171F` latar `#FAF8F2`) | Milik sendiri | Ya | 3 ilustrasi objek editorial reusable untuk edukasi/mitos gadget basah (tanpa teks & bebas watermark) |
