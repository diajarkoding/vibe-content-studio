# Product Marketing Context

**Document version:** v1
**Last updated:** 2026-12-14

## Product Overview
**One-liner:** Studio animasi explainer teknologi faceless berbahasa Indonesia yang memproduksi video pendek 9:16 dan jasa seri explainer dengan pipeline "Konten sebagai Kode" (Remotion).
**What it does:** Mengubah topik teknis dan gadget sehari-hari menjadi video motion graphic 45–75 detik dengan analogi keseharian Indonesia, visual Clean Editorial Tech, subtitle presisi, dan audio ternormalisasi `-14 LUFS`. Dari jalur media edukasi ini, studio menawarkan jasa pembuatan seri video explainer, produk digital, dan kerja sama sponsor.
**Product category:** Konten edukasi teknologi pendek (TikTok, IG Reels, FB Reels, YT Shorts) & jasa produksi video explainer teknis (B2B/SaaS/brand gadget).
**Product type:** Media channel + studio jasa produksi explainer + produk digital.
**Business model:** Urutan prioritas 90 hari (`business/README.md`): jasa seri explainer (`business/paket-jasa.md`: jam × tarif + tool + margin) → leads karier → produk digital → sponsor (`business/media-kit.md`) → monetisasi platform.

## Target Audience
**Target companies:** Brand gadget/aksesori, startup teknologi, SaaS, dan perusahaan IT di Indonesia yang perlu menjelaskan produk teknis secara sederhana ke pengguna umum maupun pengambil keputusan.
**Decision-makers:** Founder, product marketer, brand manager, dan engineering/developer relations lead.
**Primary use case:** Menjelaskan konsep teknologi atau fitur produk yang rumit dalam waktu di bawah 75 detik tanpa membuat penonton awam bingung atau mematikan suara.
**Jobs to be done:**
- Untuk penonton awam (`S1`/`S2`): paham cara kerja HP/teknologi dan langkah aman sehari-hari lewat satu analogi akrab.
- Untuk praktisi IT (`S3`): mendapat penjelasan arsitektur dan rujukan teknis yang akurat di caption/pinned comment dan LinkedIn.
- Untuk klien jasa & sponsor: mendapat aset video explainer yang konsisten, bersih dari visual AI murahan, dan siap tayang lintas platform.
**Use cases:**
- Seri video edukasi cara kerja sistem (`Modul 1 Edukasi`, mis. *"Hapus recent apps bikin boros?"*).
- Video dokumenter mini bisnis/sejarah teknologi (`Modul 2 Dokumenter`) dan panduan keamanan anti-penipuan (`Modul 3 Protektif`).
- Produksi konten seri explainer untuk produk klien dengan `Layout Profile` (`multi`, `full`, atau per platform).

## Personas
| Persona | Cares about | Challenge | Value we promise |
|---|---|---|---|
| Penonton Awam (`S1`/`S2`) | Manfaat praktis harian di HP/gadget, cepat paham | Penjelasan teknis penuh istilah asing dan terasa menggurui | Satu ide per frame dengan analogi harian Indonesia dan visual jelas saat ditonton tanpa suara |
| Praktisi IT (`S3`) | Akurasi teknis, sumber jelas, tidak menyesatkan | Banyak konten pendek menyederhanakan konsep sampai jadi salah | Analogi aman dari kritik ahli, ditambah catatan sistem dan URL sumber di caption/LinkedIn |
| Klien Jasa & Sponsor | Video rapi, konsisten dengan brand, biaya produksi masuk akal | Agensi video tradisional lambat revisi; video AI generik menurunkan kepercayaan | Produksi berbasis kode (Remotion) yang mudah direvisi cepat, tipografi tajam, dan patuh safe zone platform |

## Problems & Pain Points
**Core problem:** Kebanyakan video edukasi teknologi jatuh ke dua ekstrem: terlalu teknis sampai ditinggal penonton awam, atau terlalu dangkal dengan visual template dan suara robot.
**Why alternatives fall short:**
- Template video AI generik memakai stok rekaman acak, musik pasaran, dan kalimat kaku sehingga cepat di-skip.
- Produksi video manual dari nol memakan waktu lama setiap kali ada revisi naskah, ukuran layar, atau penyesuaian platform.
**What it costs them:** Retensi 3 detik pertama anjlok, pesan produk tidak sampai, dan biaya revisi per video membengkak.
**Emotional tension:** Penonton merasa gaptek atau tertinggal; klien khawatir konten promosi justru terlihat murahan dan menurunkan kredibilitas brand.

## Competitive Landscape
**Direct:** Kreator/studio video explainer teknologi lokal dan agensi motion graphic — sering kalah konsisten di ritme mingguan atau lambat saat harus membuat versi berbeda untuk TikTok, Reels, dan Shorts.
**Secondary:** Generator video AI otomatis serba instan — sering menghasilkan visual halusinasi, subtitle meleset, dan tulisan kaku berpola AI.
**Indirect:** Artikel blog atau thread teks panjang — informasi lengkap, tetapi kalah jangkauan dan retensi di feed video pendek.

## Differentiation
**Key differentiators:**
- Sistem **5 Modul Brand** (`Edukasi`, `Dokumenter`, `Protektif`, `Keputusan`, `Observasi`) dengan Design System konsisten (`#F6F4EF`, `#3D7BFF`, `#FFC531`, `Plus Jakarta Sans` + `JetBrains Mono`).
- Mesin **Konten sebagai Kode** (`explainer-engine`) yang mendukung 6 `layoutProfile` (`multi`, `full`, `ig-reels`, `fb-reels`, `tiktok`, `yt-shorts`) dari satu sumber `episode.json`.
- Kualitas bahasa dan audio terjaga: wajib lolos `/humanizer`, lip-sync RMS nyata, caption 1 baris maks 3 kata/20 karakter dengan DP alignment, serta mastering `-14 LUFS`.
**How we do it differently:** Memisahkan teks subtitle (`vo`) dari teks pengarah suara (`ttsText`), membatasi 1 ide per frame, dan menunda istilah teknis sampai analogi dipahami.
**Why that's better:** Penonton bertahan lebih lama melewati 3 detik pertama, teks tetap terbaca di semua UI platform, dan klien bisa meminta versi multi-platform tanpa produksi ulang.
**Why customers choose us:** Penjelasan terasa seperti diceritakan teman yang paham teknis, bukan dibacakan brosur atau robot.

## Objections
| Objection | Response |
|---|---|
| "Kenapa harus pakai video animasi kode, bukan rekaman kamera biasa?" | Revisi angka, label, dan penyesuaian layout tiap platform bisa dilakukan langsung di data episode tanpa syuting ulang. |
| "Apakah analogi sederhana tidak merusak akurasi teknis?" | Setiap klaim dan angka wajib punya URL sumber, contoh lolos uji ahli, dan lapisan teknis lengkap ditulis di caption/LinkedIn. |
| "Apakah kontennya terasa seperti buatan AI?" | Setiap naskah, dialog, dan caption melewati `/humanizer`, memakai bahasa lisan santai, serta Foley dan BGM non-generik. |

**Anti-persona:** Pihak yang mencari spam video instan puluhan klip per hari tanpa riset fakta, atau klien yang memaksakan logo/intro tampil di 3 detik pertama.

## Switching Dynamics
**Push:** Bosan dengan video AI berwajah generik, teks tertutup tombol UI sosmed, dan agensi yang lambat merespons revisi kecil.
**Pull:** Tampilan editorial bersih yang mudah dibaca tanpa suara, narasi akrab dengan sentuhan aksen lokal terukur, dan pengiriman aset multi-rasio cepat.
**Habit:** Terbiasa memakai editor timeline manual (Premiere/CapCut) atau template stok generik.
**Anxiety:** Khawatir hasil animasi kode terasa kaku — terjawab oleh fisika gerak terukur (`spring`, `TalkingHead` dengan napas/kedip, dan preview QC still-frame sebelum render).

## Customer Language
**How they describe the problem:**
- "Penjelasannya kepanjangan dan kebanyakan istilah, bingung mulai dari mana."
- "Teksnya ketutup tombol like dan deskripsi pas di-upload ke Reels."
- "Ketahuan banget buatan AI, kalimatnya kaku."
**How they describe us:**
- `[TBD — kumpulkan dari komentar penonton & feedback klien pertama]`
**Words to use:** bahasa lisan santai (`bayangin`, `ibarat`, `bikin`, `biarin`, `kayak`), analogi benda sehari-hari (meja kerja, gudang, satpam, kurir, warung).
**Words to avoid:** klise AI (*"di era digital"*, *"mari kita"*, *"bukan X tapi Y"*, *"tak hanya itu"*), bahasa buku kaku dengan imbuhan bertumpuk (`me-kan-nya`), dan jargon di 3 detik pertama.
**Glossary:**
| Term | Meaning |
|---|---|
| `Layout Profile` | Mode batas layar (`multi`, `full`, `ig-reels`, `fb-reels`, `tiktok`, `yt-shorts`) agar teks dan visual bebas dari UI aplikasi. |
| `Modul Brand` | 5 gaya penyajian konten (`Edukasi`, `Dokumenter`, `Protektif`, `Keputusan`, `Observasi`). |
| `vo` vs `ttsText` | Pemisahan ejaan baku bersih untuk subtitle (`vo`) dan teks berjeda/fonetik untuk pengisi suara (`ttsText`). |

## Brand Voice
| Attribute | Means | Doesn't mean | Example line |
|---|---|---|---|
| Jelas & Membumi | Mulai dari benda akrab sebelum masuk istilah teknis | Menggurui atau meremehkan penonton | "Hobi bersih-bersih recent apps, baterai HP kamu malah makin boros." |
| Santai Tapi Akurat | Bahasa lisan yang enak diucapkan, tetap berpegang pada fakta | Asal lucu atau melanggar akurasi teknis | "Bayangin meja kerja yang tiap menit disuruh beresin barangnya." |
| Anti-Robot | Kalimat langsung tanpa pola pembuka atau penutup dramatis ala chatbot | Kaku, penuh triad, atau menyembunyikan informasi | "Simpan aplikasi yang sering dipakai di latar belakang." |

**Tone by context:**
- Support: Langsung ke solusi, sabar, tanpa basa-basi pembuka panjang.
- Launch: Tunjukkan masalah nyata dan contoh konkret video/aset yang sudah jadi.
- Errors: Akui batas teknis secara terbuka dan jelaskan langkah perbaikan.
- Sales: Fokus ke hasil bisnis klien (kejelasan produk, retensi penonton, kemudahan revisi) dengan rumus harga transparan.
- Social: Hangat, memancing diskusi teknis sehat di komentar, dan membedakan sudut pandang awam (video) vs pro (caption/LinkedIn).
**Terms we own:** Konten sebagai Kode, Clean Editorial Tech, 5 Modul Brand.
**Never use (and why):** *"solusi revolusioner"*, *"di era serba cepat"*, *"bukan sekadar X melainkan Y"* — terdengar seperti teks promosi AI generik.

## Proof Points
**Metrics:** `[TBD — isi dari publishing/metrics.csv dan business/media-kit.md setelah 10 video pertama tayang]`
**Customers:** `[TBD — isi setelah klien jasa pertama selesai]`
**Testimonials:**
> "[TBD — kutipan feedback klien/penonton]" — [Nama / Peran]
**Value themes:**
| Theme | Proof |
|---|---|
| Siap Lintas Platform | `layoutProfiles.ts` memisahkan safe zone `multi`, `full`, dan per platform (`ig-reels`, `fb-reels`, `tiktok`, `yt-shorts`). |
| Anti-Slop Bahasa & Audio | Wajib lolos `/humanizer`, normalisasi `-14 LUFS`, DP alignment subtitle, dan pelacakan lisensi di `assets/LICENSES.md`. |

## Goals
**Business goal:** Membangun fondasi pendapatan bertahap dalam 90 hari: jasa seri explainer → leads karier → produk digital → sponsor → monetisasi platform.
**Conversion action:** Calon klien/sponsor menghubungi untuk memesan paket seri explainer (`business/paket-jasa.md`) atau kerja sama konten (`business/media-kit.md`); penonton menyimpan, membagikan, dan berdiskusi di kolom komentar.
**Current metrics:** `[TBD — lacak di publishing/metrics.csv (48 jam & 7 hari)]`

## Learnings
*Decisions and tested lessons. Newest first. Keep it to about 20 active entries.*
| Date | Learning | Evidence | Applies to | Status |
|---|---|---|---|---|
| 2026-12-14 | Konteks awal diturunkan dari design system dan aturan pipeline studio sebelum peluncuran publik. | `brand/inti-brand.md`, `business/README.md`, `AGENTS.md` | All | Active |
