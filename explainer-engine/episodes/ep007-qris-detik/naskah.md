# Ep 007 · QRIS sampai dalam hitungan detik

**Ide #:** 7 (Belanja & uang) · **Analogi utama:** kantor pos pusat · **Durasi target:** 50–65 dtk (± 135 kata)
**Segmen:** S2 (pekerja, keluarga, pedagang) + S1 · **Platform utama:** TikTok, Reels, Shorts

## Diagnosis copy (skill copywriting)
Situasi A (brief satu baris + hook dari user). Hook dipakai persis dari user. Fakta tidak ditambah di luar sumber di bawah.

## Hook (≤ 12 kata) — pilih 1 dari 3
1. **Scan QRIS, abang tahu crispy langsung dapat notifikasi. Uangnya lewat mana?** ← dipakai (10 kata, pertanyaan + objek akrab)
2. Kamu scan QRIS, notifikasi abang tahu crispy langsung bunyi. Uangnya sudah sampai?
3. Notifikasi QRIS abang tahu crispy bunyi duluan. Terus uangnya kapan masuk?

## Struktur
Hook paradoks → jangkar (beda aplikasi) → solusi naif gagal (sambung satu-satu) → analogi (kantor pos pusat) → reveal 1 (surat lewat switching, saldo terpotong) → reveal 2 (balasan, HP abang berbunyi) → angka skala → reveal 3 (uang belum pindah) → payoff → loop

## Naskah (1 baris = 1 scene = 1 file VO)
1. Scan QRIS, abang tahu crispy langsung dapat notifikasi. Uangnya lewat mana?
2. Kamu bayar pakai satu aplikasi. Abang menerima lewat aplikasi lain, milik perusahaan lain.
3. Kalau semua aplikasi harus tersambung satu sama lain, jaringannya kusut.
4. Makanya ada satu kantor pos pusat. Semua surat pembayaran mampir ke sana dulu.
5. Aplikasimu menulis surat berisi nominal. Kantor pos pusat, atau switching, meneruskannya ke penyedia abang. Saldomu langsung terpotong.
6. Penyedia abang membalas, surat diterima. Saat itu juga HP abang berbunyi.
7. Lebih dari 70 juta orang memakai jalur ini.
8. Notifikasi itu baru kabar. Uangnya sendiri belum pindah. Penyedia mencatat dulu, lalu membereskannya belakangan. Biasanya baru masuk rekening abang besok.
9. Jadi notifikasinya datang duluan. Uangnya benar-benar pindah belakangan.
10. Lain kali HP abang tahu crispy berbunyi, itu surat balasan. Uangnya masih di jalan.

## Uji aturan
- Kalimat ≤ 12 kata, "kamu", 1 analogi (kantor pos pusat). Istilah IT ("switching") muncul setelah analogi.
- Tanpa kata terlarang, tanpa "bukan X tapi Y", tanpa daftar negasi, tanpa tanda pisah panjang.
- Loop: kalimat 10 menyambung ke kalimat 1 (notifikasi abang tahu crispy).

## Sumber angka & klaim
- **71,91 juta pengguna QRIS, 51,31 juta merchant per Oktober 2026** (BI, paparan RDG 18 Nov 2026) → naskah memakai "lebih dari 70 juta": https://www.cnbcindonesia.com/market/20261118145328-17-786336/bi-transaksi-qris-melonjak-70-pengguna-tembus-719-juta
- **Saldo pembeli langsung terpotong; merchant dapat notifikasi lebih dulu; dana belum langsung masuk rekening; pencairan bervariasi H+1 s.d. H+3 hari kerja** (kata "biasanya besok" = H+1): https://an-nur.ac.id/blog/alur-uang-di-qris-ke-mana-dana-dari-transaksi-qris-masuk.html
- **Instruksi lewat switching (Lembaga Switching Nasional) menghubungkan PJP issuer dan acquirer; settlement T+1 tergantung penyedia (contoh BRI: cut-off 23.30, settlement H+1 06.30–10.00 WIB)**: https://developers.bri.co.id/en/product/qris · https://socs.binus.ac.id/2025/09/23/29921/
- Catatan kehati-hatian: waktu pencairan berbeda per penyedia; naskah memakai kata "biasanya". Tidak menyebut BI-FAST atau mekanisme kliring rinci karena belum ada sumber resmi BI.

## Untuk profesional IT (caption/komentar tersemat)
- "Kantor pos pusat" = switching QRIS (Lembaga Switching Nasional) yang menghubungkan PJP issuer (aplikasi pembeli) dan PJP acquirer (penyedia merchant).
- "Notifikasi" = status otorisasi (webhook/push) ke merchant; "uang pindah" = clearing & settlement, umumnya H+1 tergantung PJP.
- "Surat balasan" = response otorisasi dari acquirer.
