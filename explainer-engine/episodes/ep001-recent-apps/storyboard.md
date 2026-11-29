# Storyboard · ep001-recent-apps · Modul 1 (Edukasi)

- **Ide #:** HP-019 · **Modul:** 1 Edukasi (`edukasi`) · **Safe Zone:** `x 65–940`, `y 270–1250` (visual `y 430–1120` pusat `y 790`; caption 1 baris maks 3 kata di `y 1130–1245`; `y > 1250` hanya latar + gradien)
- **Durasi Aktual (VO dipangkas jeda sunyi + limiter `-1 dBTP`):** ~52,9 dtk VO + padding = **~55,7 dtk** (< 60 dtk Shorts).
- **Aturan 3 Episode:** Semua 7 scene dipetakan ke 4 scene schema yang sudah ada (`HookTitle`, `FlowDiagram`, `Analogy`, `OutroLoop`) + varian `mockup-motion`.

| # | Scene Type | onScreen (≤ 40) | Visual / Nodes / Analogy (from catalog) | Camera & Beat | Audio Cue Slot | Safe Zone |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | `HookTitle` | `Hapus recent apps bikin boros?` | `phone-swipe-hook`: mockup swipe up + baterai `BOROS!` | Frame 1 active, spring snappy + bubble pop | `ping` @ 0.45 | OK (y 430–1120) |
| 02 | `FlowDiagram` | `Swipe semua sampai kosong?` | `phone-cards`: `Chat`, `Sosmed`, `Catatan` terbang keluar → `0 RECENT APPS` | Sequential card fly + sparkles | `whoosh` @ 0.12, `thud` @ 0.66 | OK (y 430–1120) |
| 03 | `FlowDiagram` | `Sistem otomatis membekukan` | `phone-freeze`: `Chat`, `Sosmed`, `Catatan` beku (`FROZEN · 0% CPU` + `Zzz`) | Freeze spring + floating Zzz (tanpa aplikasi GPS/Peta) | `tick` @ 0.35, `ping` @ 0.72 | OK (y 430–1120) |
| 04 | `Analogy` | *(side-by-side)* | `office-runner`: `MEJA KERJA` ↔ `GUDANG ARSIP` (tanpa label RAM prematur) | Karyawan bolak-balik + `2 MENIT` + `AMBIL LAGI!` | `whoosh` @ 0.10, `tick` @ 0.48, `thud` @ 0.78 (humor 1/2) | OK (y 430–1120) |
| 05 | `FlowDiagram` | `Bongkar ulang dari nol = boros` | `system-pipe` (2 baris tinggi): `RAM Kosong` → `✕` → `CPU 95%` (`MUAT DARI NOL`) → `Baterai Drop` | 2-row tall hardware pipe | `tick` @ 0.35, `thud` @ 0.80 | OK (y 430–1120) |
| 06 | `Analogy` | *(side-by-side)* | `auto-vs-error`: `Biarkan otomatis` (`ATURAN UTAMA`, dominan) vs `Baru di-swipe` (`PENGECUALIAN`) | Clear primary/secondary hierarchy | `ping` @ 0.18, `tick` @ 0.55 | OK (y 430–1120) |
| 07 | `OutroLoop` | *(title loop + CTA)* | `phone-poll`: `TIM SWIPE BERSIH` / `TIM BIARIN NUMPUK` + `TAHAN!` | Hold hero title + poll pulse | `ping` @ 0.78 | OK (y 430–1120) |

## Asset & Audio Plan (Stage 4 & 5)
- **Visual gaps:** None (semua object ID tersedia di `assets/catalog.json` & `registry.tsx`; label spesifik episode menggunakan `nodeLabels`).
- **SFX:** Menggunakan 4 aset `_shared/sfx/` (`ping`, `tick`, `whoosh`, `thud`) dengan batas SFX humor **1/2** (memenuhi batas Modul 1 `≤ 2`). Catatan upgrade anti-AI: ganti placeholder sintetis di `assets/sfx/` dengan rekaman/CC0 Foley organik (glass chime, wood click, paper brush, desk thud) sebelum batch rilis berikutnya.
- **BGM Brief (Modul 1 Edukasi):** Warm minimal electronic / subtle lo-fi plucks atau marimba-synth, **90–110 BPM**, tanpa vokal, bebas corporate ukulele/AI-slop. Level target **-18 s.d. -24 dB** di bawah VO (`musicVolume: 0.10`). Saat ini `assets/catalog.json` belum memiliki track `music[]`, jadi `episode.json` dibiarkan tanpa BGM drone sementara hingga track CC0/YouTube Audio Library berlisensi masuk ke `assets/music/`.
