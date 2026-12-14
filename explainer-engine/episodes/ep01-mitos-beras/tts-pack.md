# TTS Pack · ep01-mitos-beras · Episode 1 — Mitos HP kena air masuk beras (Sunda Priangan)

- **Episode:** Episode 1 (`ep01-mitos-beras`) · **Ide #:** HP-064
- **Modul Brand:** 4 (Pemandu Keputusan: Mitos vs Fakta) · **Accent Preset:** `sunda-priangan` (7 partikel / 208 kata: `teh` 4x, `atuh` 2x, `pisan` 1x; 0 partikel pada instruksi keselamatan Scene 07)
- **Catatan Pipeline:** `HP` diubah jadi `hape` di kedua transkrip TTS; untuk ElevenLabs, angka ditulis dengan huruf agar pelafalan stabil. Subtitle `captions.json` tetap memakai naskah `vo` bersih dari `naskah.md`.

---

## Google AI Studio (Gemini TTS)
**Language Code:** `id-ID`

**Style Instructions / Director's Notes (English):**
```text
Audio Profile & Director's Notes:
You are a 25-30 year old Indonesian tech explainer narrator from West Java.
Tone: Lively, candid, playfully skeptical on myths, crisp on verdicts. Sounds like a smart friend telling a quick relatable story and busting a household myth over coffee.
Pace:
- Scene 01-02 (Micro-Narration Story): Brisk, expressive storytelling pace (~155-160 WPM) with crisp short pauses so animation sound effects (water splash, time-lapse farm/night/morning, dead power click) have room to land.
- Scene 03-06 (Myth-Busting & Everyday Analogy): Conversational (~155 WPM) with crisp pauses before verdicts and natural everyday warmth.
- Scene 07 (Safety Instructions): Slightly slower, calm, steady, and clear with zero playful exaggeration.
- Scene 08 (CTV & Teaser): Warm, friendly, lightly amused close.
Accent: Subtle West Java Priangan (Bandung-Tasikmalaya) melody with gentle musical swing, soft rising pitch before commas, warm rounded vowels, and natural emphasis on particles like "teh", "atuh", and "pisan". Never turn F or V into P, and never sound like a comedy parody; 100% intelligible nationwide.
Delivery Rules:
- Keep brand names, everyday terms, and numbers crisp and clearly articulated (Apple, charger, 24 jam, 30 menit).
- Treat commas (,) as short breath pauses with a slight upward Priangan lilt.
- Treat ellipses (...) as a gentle vowel elongation right before a reveal ("la...ma pisan", "Tahan du...lu atuh").
- Give a light, natural chuckle on the "adonan gorengan" line in Scene 05 (before shifting smoothly to the playful Apple warning) and on "nggak ikut rebutan beras" in Scene 08.
```

**Transcript (`ttsText`):**
```text
[Scene 01]
[excited] Hape Mang Asep jatuh ke bak mandi. <short pause> Mang Asep panik, langsung kubur hape-nya di karung beras.

[Scene 02]
Dia tunggu seharian. Bajak sawah, naik kerbau, nongkrong pos ronda, lalu tidur. <short pause> Pas bangun, [surprised] hape-nya dinyalain, layar kedip sekali, lalu mati total.

[Scene 03]
[surprised] Tahan dulu, Mang! Hape nyemplung ke air malah dikubur di beras? <short pause> Hape-nya teh, atuh makin rusak.

[Scene 04]
[curious] Coba cek hasil tes 24 jam ini, buktina teh jelas. <short pause> Diangin-anginin biasa hampir dua kali lebih cepat kering. Daripada dikubur di beras, keringnya la...ma pisan.

[Scene 05]
Parahnya lagi, debu pati beras teh gampang nyangkut di lubang charger. Kena sisa air, [chuckle] jadinya lengket kayak adonan gorengan. <short pause> [amused] Sampai Apple melarang keras, takut hape-nya malah jadi gorengan beneran.

[Scene 06]
[warmly] Bayangin cucian basah yang kamu tutup rapat di toples. Airnya nggak ke mana-mana, terjebak di dalam. <short pause> Nah gitu, di mesin hape juga sama. Sisa air ini teh, malah bikin mesin hape karatan.

[Scene 07]
[calm] Kalau hape kena air, <short pause> langsung matikan dulu. Tepuk pelan dengan lubang charger menghadap bawah biar airnya keluar. Taruh di tempat kering berangin, tunggu 30 menit sampai 24 jam. Jangan juga pakai pengering rambut, panasnya bisa merusak segel hape.

[Scene 08]
[warmly] Tahan du...lu atuh Mang, niat kubur hape di karung berasnya. <short pause> Simpan video ini, biar pas hape kecebur, [chuckle] nggak ikut rebutan beras. Nantikan bongkar mitos hape jadul lainnya di episode berikutnya.
```

---

## ElevenLabs (v3)
**Voice Settings & Delivery Brief (English):**
```text
Model: Eleven v3 (or Multilingual v2 for flat stability fallback)
Voice Settings (Eleven v3):
- Stability: 42%
- Similarity Boost: 75%
- Style Exaggeration: 10%
- Speed: 1.00 - 1.04

Voice Persona & Accent Direction (for Voice Design / Selection):
Warm 25-30yo Indonesian narrator. Clear national pronunciation with subtle Priangan Sunda musical lilt (Bandung warmth, gentle rising intonation before commas, natural emphasis on "teh", "atuh", and "pisan"). Brisk and engaging on the opening story, lively and candid on myth-busting, calm and steady on safety instructions, warm and lightly amused on the closing CTV, never comedy parody.
```

**Script (`ttsText`):**
```text
[Scene 01]
[excited] Hape Mang Asep jatuh ke bak mandi. [pause] Mang Asep panik, langsung kubur hape-nya di karung beras.

[Scene 02]
Dia tunggu seharian. Bajak sawah, naik kerbau, nongkrong pos ronda, lalu tidur. [pause] Pas bangun, [surprised] hape-nya dinyalain, layar kedip sekali, lalu mati total.

[Scene 03]
[surprised] Tahan dulu, Mang! Hape nyemplung ke air malah dikubur di beras? [pause] Hape-nya teh, atuh makin rusak.

[Scene 04]
[curious] Coba cek hasil tes dua puluh empat jam ini, buktina teh jelas. [pause] Diangin-anginin biasa hampir dua kali lebih cepat kering. Daripada dikubur di beras, keringnya la...ma pisan.

[Scene 05]
Parahnya lagi, debu pati beras teh gampang nyangkut di lubang charger. Kena sisa air, [chuckles] jadinya lengket kayak adonan gorengan. [amused] Sampai Apple melarang keras, takut hape-nya malah jadi gorengan beneran.

[Scene 06]
[warmly] Bayangin cucian basah yang kamu tutup rapat di toples. Airnya nggak ke mana-mana, terjebak di dalam. [pause] Nah gitu, di mesin hape juga sama. Sisa air ini teh, malah bikin mesin hape karatan.

[Scene 07]
[serious] Kalau hape kena air, langsung matikan dulu. Tepuk pelan dengan lubang charger menghadap bawah biar airnya keluar. Taruh di tempat kering berangin, tunggu tiga puluh menit sampai dua puluh empat jam. Jangan juga pakai pengering rambut, panasnya bisa merusak segel hape.

[Scene 08]
[warmly] Tahan du...lu atuh Mang, niat kubur hape di karung berasnya. Simpan video ini, biar pas hape kecebur, [chuckles] nggak ikut rebutan beras. Nantikan bongkar mitos hape jadul lainnya di episode berikutnya.
```
