# Naskah · ep001-recent-apps · Hapus recent apps bikin boros

- **Ide #:** HP-019 (Serial 3: Di Balik Layar OS)
- **Modul Brand:** 1 (Edukasi) · **Accent Preset:** `sunda-priangan` (dosis penuh: **6 partikel** / 149 kata — `teh` 1×, `sok` 1×, `mah` 2×, `pisan` 1×, `atuh` 1×; lolos tes telinga non-Sunda, tanpa mengapit istilah teknis)
- **Target Durasi:** 45–55 detik · **Total Kata `vo`:** 149 kata

## 3 Opsi Hook (≤ 12 kata · Tanpa Jargon)

1. **[Direkomendasikan · Paradoks]** `Hobi bersih-bersih recent apps? Baterai HP kamu teh malah makin boros.` (11 kata)
2. **[Ternyata]** `Menu recent apps itu mah bukan daftar aplikasi yang lagi jalan.` (11 kata)
3. **[Tersembunyi]** `Tiap kamu swipe aplikasi ke atas, HP kamu malah kerja makin berat.` (12 kata)

## Struktur Ringkas (Modul 1 · Edukasi)

| Scene | Fase | Fokus Visual (`mockup-motion` + `<TalkingHead />`) |
| --- | --- | --- |
| 01 | Hook | Mockup layar HP swipe up + baterai `BOROS!` + narator Sunda |
| 02 | Masalah | 3 kartu (`Chat`, `Sosmed`, `Catatan`) terbang keluar → `0 RECENT APPS` + `Rasa lega semu` |
| 03 | Fakta OS | 3 kartu membeku (`FROZEN · 0% CPU` + `Zzz`) di Android & iPhone |
| 04 | Analogi + Humor | `MEJA KERJA` ↔ `GUDANG ARSIP`, karyawan bolak-balik + `2 MENIT` + `AMBIL LAGI!` |
| 05 | Cara Kerja (RAM/CPU) | Layout 2 baris: `RAM Kosong` → `✕` → `CPU 95%` (`MUAT DARI NOL`) → `Baterai Drop` |
| 06 | Solusi & Pengecualian | `Biarkan otomatis` (`ATURAN UTAMA`) vs `Baru di-swipe` (`PENGECUALIAN`) |
| 07 | Payoff & Outro | Mockup polling `TIM SWIPE BERSIH` / `TIM BIARIN NUMPUK` + `TAHAN!` + CTA |

## Naskah `vo` (1 Baris = 1 Scene = 1 File VO · Lisan Sunda-Priangan Natural & Bersih untuk `captions.json`)

1. `Hobi bersih-bersih recent apps? Baterai HP kamu teh malah makin boros.`
2. `Habis pakai HP, jempol sok gerak sendiri, buang semua kartu sampai kosong. Rasanya mah lega pisan, kayak HP jadi enteng.`
3. `Padahal, aplikasi di situ lagi dibekukan sama sistem. Di Android atau iPhone, semuanya langsung tidur begitu kamu keluar.`
4. `Bayangin karyawan kantor yang taruh berkas penting di meja. Tiap kamu swipe, kamu suruh dia simpan semuanya balik ke gudang. Eh, baru dua menit, kamu sudah teriak minta berkas itu lagi.`
5. `Nah, meja itu ibarat RAM, tempat aplikasi siap dibuka kapan saja. Kalau kamu tutup paksa, CPU harus bongkar ulang semuanya dari nol. Kerja ekstra ini mah bikin baterai cepat habis.`
6. `Jadi, biar sistem HP saja yang atur memori otomatis. Kamu cukup swipe kalau aplikasinya lagi macet atau error.`
7. `Lain kali jempol kamu gatal mau bersih-bersih, tahan dulu atuh ya. Kamu tim swipe sampai bersih, atau tim biarin numpuk?`

## Sumber Fakta (Terverifikasi)

- **Apple Support** — *Close an app on your iPhone or iPod touch* (tutup paksa hanya bila aplikasi tidak merespons): `https://support.apple.com/en-us/109359`
- **Android Developers** — *Overview of memory management* (manajemen RAM & proses *cached*): `https://developer.android.com/topic/performance/memory-overview`
- **Android Open Source Project (AOSP)** — *Cached Apps Freezer* (Android 11+ membekukan proses *cached* ke *frozen cgroup*): `https://source.android.com/docs/core/perf/cached-apps-freezer`
- **Konfirmasi Pimpinan OS** — Craig Federighi (Apple) & Hiroshi Lockheimer (Google) sama-sama menegaskan rutin menutup paksa *recent apps* tidak menghemat baterai dan justru memicu *cold start* yang lebih boros.

## Catatan Layer S3 (untuk Caption / Pinned Comment)

- Di Android modern (Android 11+), **Cached Apps Freezer** memindahkan proses *cached* ke *frozen cgroup* ~10 detik setelah keluar layar (siklus CPU nol), sementara **Low Memory Killer (LMK)** otomatis membersihkan aplikasi paling lama tidak dipakai (*LRU cache*).
- Di iOS, aplikasi yang ditinggalkan masuk status **Suspended** di RAM; membukanya kembali jauh lebih hemat energi dibanding **cold start** dari *storage*.
- Pengecualian nyata: aplikasi yang *freeze/ANR*, mengalami *memory leak*, atau menahan *wakelock*/GPS aktif di latar belakang.
