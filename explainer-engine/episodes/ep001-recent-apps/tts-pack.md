# TTS Pack · ep001-recent-apps · Hapus recent apps bikin boros (Sunda Priangan)

- **Modul Brand:** 1 (Edukasi) · **Accent Preset:** `sunda-priangan` (dosis penuh: 6 partikel / 149 kata; melodi Priangan hangat tanpa parodi F/V → P)
- **Catatan Pipeline:** `HP` diubah jadi `hape` di kedua transkrip TTS; untuk ElevenLabs, `baterai` ditulis `batre` dan `CPU` ditulis `si-pi-yu`. Subtitle `captions.json` tetap memakai naskah `vo` bersih dari `naskah.md`.

---

## Google AI Studio (Gemini TTS)
**Language Code:** `id-ID`

**Style Instructions / Director's Notes (English):**
```text
Audio Profile & Director's Notes:
You are a 25-30 year old Indonesian tech explainer narrator from West Java.
Tone: Bright, warm, curious, and friendly—like chatting with a close friend over coffee in Bandung.
Pace: Relaxed conversational speed (around 150-160 WPM) with natural breath pauses. Never rush, never sound like a news anchor or TV ad.
Accent: Subtle West Java Priangan (Bandung-Tasikmalaya) melody—gentle musical swing, soft rising pitch before commas, warm rounded vowels, and natural emphasis on particles like "teh", "sok", "mah", "pisan", and "atuh". Never turn F or V into P, and never sound like a comedy parody; 100% intelligible nationwide.
Delivery Rules:
- Keep English tech terms (recent apps, swipe, Android, iPhone, RAM, CPU, error) natural and relaxed, not over-enunciated.
- Treat commas (,) as short breath pauses with a slight upward Priangan lilt.
- Treat ellipses (...) as a gentle vowel elongation right before a key reveal or particle ("lega... pisan", "tahan dulu... atuh ya").
- Give a playful chuckle right before "Eh, baru dua menit".
```

**Transcript (`ttsText`):**
```text
[Scene 01]
Hobi bersih-bersih recent apps? <short pause> Baterai hape kamu teh, malah makin boros.

[Scene 02]
Habis pakai hape, jempol sok gerak sendiri, buang semua kartu sampai kosong. <short pause> Rasanya mah lega... pisan, kayak hape jadi enteng.

[Scene 03]
Padahal, aplikasi di situ lagi dibekukan sama sistem. Di Android atau iPhone, semuanya langsung tidur begitu kamu keluar.

[Scene 04]
Bayangin karyawan kantor yang taruh berkas penting di meja. Tiap kamu swipe, kamu suruh dia simpan semuanya balik ke gudang. <short pause> [chuckle] Eh, baru dua menit, kamu sudah teriak minta berkas itu lagi.

[Scene 05]
Nah, meja itu ibarat RAM, tempat aplikasi siap dibuka kapan saja. Kalau kamu tutup paksa, <short pause> CPU harus bongkar ulang semuanya dari nol. Kerja ekstra ini mah... bikin baterai cepat habis.

[Scene 06]
Jadi, biar sistem hape saja yang atur memori otomatis. Kamu cukup swipe kalau aplikasinya lagi macet atau error.

[Scene 07]
Lain kali jempol kamu gatal mau bersih-bersih, tahan dulu... atuh ya. <short pause> Kamu tim swipe sampai bersih, atau tim biarin numpuk?
```

---

## ElevenLabs (v3)
**Voice Settings & Delivery Brief (English):**
```text
Model: Eleven v3 (or Multilingual v2 for flat stability fallback)
Voice Settings (Eleven v3):
- Stability: 40%
- Similarity Boost: 75%
- Style Exaggeration: 12%
- Speed: 1.00

Voice Persona & Accent Direction (for Voice Design / Selection):
Warm 25-30yo Indonesian narrator. Clear national pronunciation with subtle Priangan Sunda musical lilt (Bandung warmth, gentle rising intonation before commas, natural emphasis on "teh", "mah", "pisan", "atuh"). Friendly, grounded, coffee-table explanation style—never salesy, never comedy parody.
```

**Script (`ttsText`):**
```text
[Scene 01]
[curious] Hobi bersih-bersih recent apps? [pause] Batre hape kamu teh, malah makin boros.

[Scene 02]
Habis pakai hape, jempol sok gerak sendiri, buang semua kartu sampai kosong. Rasanya mah lega... pisan, kayak hape jadi enteng.

[Scene 03]
[warmly] Padahal, aplikasi di situ lagi dibekukan sama sistem. Di Android atau iPhone, semuanya langsung tidur begitu kamu keluar.

[Scene 04]
Bayangin karyawan kantor yang taruh berkas penting di meja. Tiap kamu swipe, kamu suruh dia simpan semuanya balik ke gudang. [chuckles] Eh, baru dua menit, kamu sudah teriak minta berkas itu lagi.

[Scene 05]
Nah, meja itu ibarat RAM, tempat aplikasi siap dibuka kapan saja. Kalau kamu tutup paksa, si-pi-yu harus bongkar ulang semuanya dari nol. Kerja ekstra ini mah... bikin batre cepat habis.

[Scene 06]
[warmly] Jadi, biar sistem hape saja yang atur memori otomatis. Kamu cukup swipe kalau aplikasinya lagi macet atau error.

[Scene 07]
Lain kali jempol kamu gatal mau bersih-bersih, tahan dulu... atuh ya. [curious] Kamu tim swipe sampai bersih, atau tim biarin numpuk?
```
