# Aksen Sunda Priangan untuk voice over (Bandung dan Tasikmalaya)

Riset cara membuat VO bahasa Indonesia yang berayun hangat khas Priangan tanpa jadi karikatur, dan tetap dipahami 100% oleh audiens nasional. Berlaku untuk kanal berbahasa Indonesia; VO bahasa Inggris (pasar global) memakai suara Inggris tanpa aksen ini.

**Label bukti** (sama dengan blueprint): `[VERIFIED]` ada sumber, `[COMMUNITY]` praktik komunitas, `[ESTIMASI]` perkiraan, `[CEK]` klaim yang perlu dikonfirmasi sebelum dipakai. Bagian ciri aksen (§2) dan efek teknik TTS (§5) belum bersumber linguistik atau uji dengar: perlakukan sebagai hipotesis sampai lolos [uji sebelum dipakai](#8-uji-sebelum-dipakai).

## 1. Prinsip

- Aksen terletak pada **melodi kalimat (prosodi)**, **penekanan vokal**, dan **partikel penegas**, bukan pada mengubah F/V menjadi P.
- Target: **hangat dan berayun, bukan komedi**. Kalau terdengar seperti parodi, kurangi.
- Pesan inti (angka, istilah, langkah) harus tetap tajam; aksen hanya membungkusnya.
- Tes "telinga non-Sunda": hapus semua partikel Sunda secara mental. Kalau kalimat tetap utuh, naskah aman untuk audiens nasional.

## 2. Ciri aksen: Bandung vs Tasikmalaya `[ESTIMASI]`

Keduanya rumpun Priangan (Bandung = Priangan Tengah, Tasikmalaya = Priangan Timur) dengan nuansa berbeda saat berbahasa Indonesia. Perbedaan di bawah adalah generalisasi, bukan hasil studi; minta penutur asli memvalidasi sebelum dijadikan arahan tetap.

| Aspek | Bandung (urban, modern) | Tasikmalaya (Priangan Timur) | Penerapan untuk VO nasional |
| --- | --- | --- | --- |
| Intonasi | Berayun naik-turun, nada akhir cenderung sedikit naik (*lilt*), santai, ekspresif | Lebih teratur dan lembut, penekanan suku kata lebih bulat dan jelas | Keluwesan Bandung untuk hook; kejernihan Tasikmalaya saat menjelaskan inti |
| Tempo | Sedang ke cepat, ritmis, seperti obrolan tongkrongan | Sedang ke lambat, tenang, ramah dan sopan | Sedang-tenang agar informasi teknis tetap mudah dicerna |
| Konsonan | "h" tipis di akhir kata bervokal (*iya* → *iyah*, *aja* → *ajah*, *gitu* → *gituh*) | Artikulasi tegas tapi halus, jarang menelan suku kata | "h" tipis hanya di kata santai; jangan mengubah F/V menjadi P |
| Vokal | Vokal **e** terbuka dan jelas; kadang tarikan panjang di suku kata terakhir sebelum koma | Penekanan stabil dan hangat, jeda mikro rapi antar frasa | Tarikan vokal ringan di kata kunci untuk efek "mendongeng" |

## 3. Partikel "Sunda-friendly"

Batasi kosakata Sunda pada partikel penegas yang maknanya terbaca dari konteks.

| Partikel | Fungsi | Contoh | Batas per 60 detik |
| --- | --- | --- | --- |
| mah | Penegas topik atau pembanding ("kalau ini sih") | "Kalau fitur yang ini **mah**, jelas beda." | 2-3 |
| atuh | Penekanan lembut atau ajakan ("dong") | "Jangan langsung percaya **atuh**, cek dulu." | 1-2 |
| pisan | Penguat makna ("banget") | "Cara kerjanya gampang **pisan**." | 1-2 |
| teh | Penunjuk subjek ("itu", "tuh") | "Nah, sistem ini **teh** kerjanya di belakang layar." | 1-2 |
| sok | Ajakan ramah ("coba", "silakan") | "**Sok**, coba bayangin kalau datanya bocor." | 1 |
| rada | Kadar ("agak") | "Awalnya **rada** ribet, tapi aman." | 1 |
| euy | Kagum atau akrab ("lho", "bro") | "Ternyata secepat itu **euy** prosesnya." | 1, opsional, di akhir |

**Batas total: 4-6 partikel per ± 150 kata (± 60 detik).** Angka per partikel di atas adalah batas masing-masing, bukan target; menjumlahkan semuanya (9-13) melampaui batas total dan membuat naskah terdengar berat.

Hindari "naha", "kunaon", "da", "kumaha" kecuali langsung diterjemahkan; kata-kata itu memutus fokus audiens non-Sunda.

## 4. Aturan naskah di pipeline ini

Hasil membaca `explainer-engine` dan blueprint naskah; ini yang mengubah cara aksen dipasang.

| Hal | Fakta di repo | Konsekuensi |
| --- | --- | --- |
| Caption berasal dari `vo` | `ep-captions.ts` hanya memakai whisper untuk timestamp; **teks subtitle diganti kata dari `scenes[].vo`** | Ejaan fonetik ("iyah", "gituh", "ajah") dan tanda "..." di `vo` akan tampil di subtitle dan mengacaukan penyelarasan jumlah kata. Jaga `vo` tetap ejaan baku. |
| TTS hanya menerima teks | `ep-vo.ts` membaca `ttsText ?? vo`; untuk caption tetap memakai `vo` bersih | Pisahkan jeda/aksen/tag TTS di `ttsText` (atau `tts-pack.md`). |
| Kalimat ≤ 12 kata, sapaan "kamu" | Aturan hook dan naskah blueprint | Contoh riset awal ("Pernah nggak sih, kamu ngerasa baterai hape tuh... cepet banget habisnya, padahal jarang dipakai?") 14 kata dan memakai "hape"; ditulis ulang di §6. |
| Istilah "HP" | Dipakai di seluruh bank ide | Tulis "HP", bukan "hape", kecuali di bagian santai yang disengaja. |
| Satu suara tetap | [brand kit](../brand/inti-brand.md#audio): satu suara Indonesia di semua modul | Persona di §6 dipilih sekali (pria atau wanita) dan tidak diganti antar episode. |

## 5. Teknik replikasi pada TTS

AI TTS umumnya tidak punya preset "aksen Bandung" atau "Tasikmalaya". Kombinasikan **rekayasa teks** (bekerja di semua engine) dan **arahan gaya** (hanya di engine yang mendukungnya).

### 5.1 Rekayasa teks

1. **Tanda baca untuk "ayunan".** Pakai koma lebih sering dari EYD standar untuk jeda mikro dan intonasi naik di tengah kalimat. Pakai elipsis (...) sebelum kata kunci atau partikel agar vokal sebelumnya sedikit memanjang.
2. **Ejaan fonetik halus.** *iyah*, *gituh*, *ajah* hanya di transisi santai. Kata serapan Inggris dan teknis tetap berejaan baku.
3. **Ritme kalimat.** Pecah kalimat panjang menjadi pola **[pernyataan singkat] + [partikel] + [penjelasan]**, yang secara alami memicu intonasi mendayu.

Karena caption diambil dari `vo` (§4), langkah 1 dan 2 hanya boleh diterapkan pada teks yang dikirim ke TTS, bukan pada `vo` itu sendiri.

### 5.2 Dukungan arahan gaya per engine `[CEK]`

| Engine | Di pipeline | Arahan gaya bebas | Yang bisa dipakai |
| --- | --- | --- | --- |
| `say -v Damayanti` | Aktif (sementara) | Tidak | Hanya teks; sekadar cek timing. Aksen tidak bisa dibentuk. |
| Chirp 3: HD | Stub | Setahu saya tidak (gaya lewat pilihan suara, kecepatan, jeda, pengucapan kustom) `[CEK dokumen Google]` | Rekayasa teks, penanda jeda, pengucapan kustom |
| Engine lain (Gemini TTS, ElevenLabs, VoxCPM2) | Belum ada | Beberapa mendukung instruksi bahasa alami `[CEK per engine]` | Template §6A bila didukung |

Kesimpulannya: **template style direction (§6A) belum bisa dipakai** dengan engine yang sudah terhubung. Rekayasa teks tetap berguna, tetapi efeknya pada engine mana pun perlu didengar dulu.

## 6. Template siap pakai

### A. Style direction (untuk engine yang menerima instruksi bebas)

```text
Role & Persona:
Kamu adalah narator [pria/wanita] Indonesia berusia 25-30 tahun asal Priangan (perpaduan Bandung dan Tasikmalaya). Gaya bicaramu cerdas, ramah, hangat, dan santai seperti teman yang sedang menjelaskan sesuatu di kedai kopi.

Vocal & Accent Characteristics:
- Gunakan bahasa Indonesia yang jelas dan mudah dipahami secara nasional, namun pertahankan melodi dan intonasi khas Sunda Priangan (berayun lembut, sedikit naik di akhir frasa sebelum koma, dan hangat).
- Artikulasi bersih dan tidak terburu-buru (pace: medium-relaxed).
- Berikan penekanan yang lembut dan natural pada partikel seperti "mah", "teh", "atuh", atau "pisan" tanpa terdengar berlebihan atau seperti komedi/parodi.
- Jangan mengubah huruf F atau V menjadi P. Pertahankan pengucapan yang modern dan berwibawa namun tetap membumi (humble).

Pacing & Delivery:
- Ikuti tanda koma (,) sebagai jeda napas pendek dengan intonasi sedikit menggantung.
- Ikuti tanda elipsis (...) sebagai tarikan vokal halus sebelum masuk ke poin penting.
```

Isi `[pria/wanita]` sekali dan kunci untuk semua episode.

### B. Transformasi naskah

Contoh ditulis ulang agar patuh aturan repo: kalimat ≤ 12 kata, "kamu", "HP", ejaan baku di `vo`. Satu contoh pendek memuat 2 partikel, kepadatan sengaja di atas rata-rata untuk ilustrasi; naskah 135 kata cukup 4-6.

| # | Naskah standar | `vo` beraksen (ejaan baku, masuk caption) | Teks ke TTS (opsional, tidak masuk caption) |
| --- | --- | --- | --- |
| 1 | Pernah merasa baterai HP cepat habis padahal jarang dipakai? | Pernah nggak sih, baterai HP kamu cepat habis, padahal jarang dipakai? | sama |
| 2 | Masalahnya bukan di baterai. | Sebenarnya mah, masalahnya bukan di baterai. | Sebenarnya mah... masalahnya bukan di baterai. |
| 3 | Banyak aplikasi tetap berjalan di latar belakang. | Banyak aplikasi diam-diam tetap jalan di belakang layar. | Banyak aplikasi, diam-diam... tetap jalan di belakang layar. |
| 4 | Coba cek pengaturan HP kamu sekarang. | Coba cek pengaturan HP kamu sekarang. | sama |
| 5 | Mengeceknya mudah. | Ngeceknya gampang pisan. | Ngeceknya gampang... pisan. |

Versi riset awal (kata "hape", "gituh", "ajah", lima partikel dalam enam kalimat) terlalu padat untuk standar 4-6 partikel per 150 kata dan tidak dipakai.

### C. Checklist sebelum generate audio

- [ ] Total partikel ≤ 4-6 per ± 150 kata; tiap partikel dalam batasnya (§3).
- [ ] Istilah inti, angka, dan nama fitur **tidak diapit langsung** oleh partikel daerah.
- [ ] Lolos tes "telinga non-Sunda".
- [ ] `vo` berejaan baku, tanpa "..." dan tanpa ejaan fonetik (caption tetap bersih).
- [ ] Setiap kalimat ≤ 12 kata, sapaan "kamu".
- [ ] Gender dan suara sama dengan episode sebelumnya.

## 7. Dosis aksen per modul brand

Mengikuti [modul brand](../brand/README.md#ringkasan-5-modul).

| Modul | Dosis | Partikel per 60 dtk | Catatan |
| --- | --- | --- | --- |
| 1 Edukasi | Penuh | 4-6 | Wajah utama channel |
| 2 Dokumenter mini | Ringan | ≤ 2 | Nada hangat-arsip; tanpa "euy" dan "atuh" |
| 3 Informatif-protektif | Ringan | ≤ 2 | Tenang dan tegas; **tidak ada partikel di langkah instruksi dan nomor darurat**; tanpa "euy" |
| 4 Pemandu keputusan | Penuh | 4-6 | "euy" boleh untuk verdict |
| 5 Observasi & BTS | Penuh | 4-6 | Paling santai; "euy" boleh |

## 8. Uji sebelum dipakai

Sebelum aksen jadi aturan tetap:

1. Ambil satu scene (mis. scene 5 di §6B) dan buat tiga versi: baku, hanya partikel, partikel + rekayasa teks.
2. Dengarkan tanpa melihat teks; catat versi yang terdengar hangat dan versi yang terdengar parodi.
3. Minta satu penutup Sunda (Bandung atau Tasikmalaya) dan satu non-Sunda menilai: "natural, terlalu berlebihan, atau tidak terasa?"
4. Setelah 10-15 video tayang, bandingkan retensi detik ke-3 dan completion antara episode beraksen dan baku, sama seperti dasar peringkat di [idea-bank](idea-bank.md#dasar-peringkat).

## 9. Keputusan terbuka

1. **Jalur teks khusus TTS.** Agar `vo` tetap bersih untuk caption, perlu salah satu: (a) field opsional `ttsText` di schema scene yang dipakai `ep-vo.ts` bila ada; (b) transformasi aksen otomatis di `ep-vo.ts`. Saya belum mengubah kode engine.
2. **Engine.** Arahan gaya (§6A) hanya berguna bila engine akhir mendukungnya; pilihan engine final masih terbuka (blueprint merekomendasikan suara sendiri atau Chirp 3: HD). Bila memakai suara sendiri, bagian ini berubah menjadi panduan cara bicara, bukan prompt.
3. **Persona.** Gender narator dan apakah aksen jadi bagian identitas channel atau hanya untuk serial tertentu.

## 10. Catatan perapian

- Dokumen satu halaman dijadikan sepuluh bagian bernomor dan diberi label bukti; ciri Bandung vs Tasikmalaya dilabeli `[ESTIMASI]` karena tidak ada sumber.
- Batas partikel diselaraskan: tabel per partikel (total 9-13) bertentangan dengan checklist (4-6); yang berlaku total 4-6.
- Contoh before-after ditulis ulang (≤ 12 kata, "kamu", "HP", tidak terlalu padat) dan dipisah menjadi kolom `vo` dan teks TTS karena caption memakai `vo`.
- Ditambahkan §4 (aturan pipeline), §5.2 (dukungan engine), §7 (dosis per modul), §8 (uji), dan §9 (keputusan terbuka). Pertanyaan penutup dokumen asal ("ingin mencoba mengadaptasi satu naskah?") dihapus karena bukan isi riset.
