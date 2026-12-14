# TTS Pack · hp-064-mitos-beras · Mitos HP kena air masuk beras (Sunda Priangan)

- **Modul Brand:** 4 (Pemandu Keputusan: Mitos vs Fakta) · **Accent Preset:** `sunda-priangan` (6 partikel / 155 kata; 0 partikel pada instruksi keselamatan Scene 06)
- **Catatan Pipeline:** `HP` diubah jadi `hape` di kedua transkrip TTS; untuk ElevenLabs, angka ditulis dengan huruf agar pelafalan stabil. Subtitle `captions.json` tetap memakai naskah `vo` bersih dari `naskah.md`.

---

## Google AI Studio (Gemini TTS)
**Language Code:** `id-ID`

**Style Instructions / Director's Notes (English):**
```text
Audio Profile & Director's Notes:
You are a 25-30 year old Indonesian tech explainer narrator from West Java.
Tone: Lively, candid, playfully skeptical on myths, crisp on verdicts. Sounds like a smart friend busting a household myth over coffee.
Pace: Conversational (around 150 WPM) with crisp pauses before verdicts, and a slightly slower, calm, clear pace on Scene 06 safety instructions (zero playful exaggeration there).
Accent: Subtle West Java Priangan (Bandung-Tasikmalaya) melody with gentle musical swing, soft rising pitch before commas, warm rounded vowels, and natural emphasis on particles like "teh", "sok", "mah", "pisan", and "atuh". Never turn F or V into P, and never sound like a comedy parody; 100% intelligible nationwide.
Delivery Rules:
- Keep technical terms, brand names, and numbers crisp and clearly articulated (Gazelle, Apple, charger, korosi, 24 jam, 7,6 mililiter, 4 mililiter, 30 menit).
- Treat commas (,) as short breath pauses with a slight upward Priangan lilt.
- Treat ellipses (...) as a gentle vowel elongation right before a reveal ("lambat... pisan", "tahan dulu... atuh").
- Give a light, natural chuckle on the "adonan nasi uduk" line in Scene 04, then return to a firm, informative tone for Apple's warning.
```

**Transcript (`ttsText`):**
```text
[Scene 01]
Hape nyemplung air langsung masukin beras? <short pause> Mesinnya teh, malah makin rusak.

[Scene 02]
Begitu hape jatuh ke air, refleks kita sok langsung buka tempat beras. Banyak orang percaya, beras mah ampuh tarik air dari dalam mesin.

[Scene 03]
Padahal, uji Gazelle selama 24 jam kasih bukti jelas. <short pause> Udara terbuka menguapkan 7,6 mililiter air. Beras mentah cuma 4 mililiter, lambat... pisan.

[Scene 04]
Parahnya lagi, debu pati beras gampang nyangkut di lubang charger. Kena sisa air, [chuckle] jadinya lengket kayak adonan nasi uduk. <short pause> Apple sendiri sampai melarang keras cara ini.

[Scene 05]
Bayangin handuk basah yang kamu tutup rapat di toples. Airnya terjebak di dalam. Di mesin hape, sisa air ini mah cepat bikin korosi.

[Scene 06]
Jadi kalau hape kena air, <short pause> langsung matikan dulu. Tepuk pelan dengan lubang charger menghadap bawah. Taruh di tempat kering berangin, tunggu 30 menit sampai 24 jam.

[Scene 07]
Jangan pakai pengering rambut, panasnya bisa merusak segel dalam. Tahan dulu... atuh, niat buka tempat beras. <short pause> Kamu dulu pernah ikut kubur hape di beras?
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
Warm 25-30yo Indonesian narrator. Clear national pronunciation with subtle Priangan Sunda musical lilt (Bandung warmth, gentle rising intonation before commas, natural emphasis on "teh", "sok", "mah", "pisan", "atuh"). Lively and candid on myth-busting, calm and steady on safety instructions, never comedy parody.
```

**Script (`ttsText`):**
```text
[Scene 01]
[curious] Hape nyemplung air langsung masukin beras? [pause] Mesinnya teh, malah makin rusak.

[Scene 02]
Begitu hape jatuh ke air, refleks kita sok langsung buka tempat beras. Banyak orang percaya, beras mah ampuh tarik air dari dalam mesin.

[Scene 03]
Padahal, uji Gazelle selama dua puluh empat jam kasih bukti jelas. [pause] Udara terbuka menguapkan tujuh koma enam mililiter air. Beras mentah cuma empat mililiter, lambat... pisan.

[Scene 04]
Parahnya lagi, debu pati beras gampang nyangkut di lubang charger. Kena sisa air, [chuckles] jadinya lengket kayak adonan nasi uduk. Apple sendiri sampai melarang keras cara ini.

[Scene 05]
Bayangin handuk basah yang kamu tutup rapat di toples. Airnya terjebak di dalam. Di mesin hape, sisa air ini mah cepat bikin korosi.

[Scene 06]
[serious] Jadi kalau hape kena air, langsung matikan dulu. Tepuk pelan dengan lubang charger menghadap bawah. Taruh di tempat kering berangin, tunggu tiga puluh menit sampai dua puluh empat jam.

[Scene 07]
Jangan pakai pengering rambut, panasnya bisa merusak segel dalam. Tahan dulu... atuh, niat buka tempat beras. [curious] Kamu dulu pernah ikut kubur hape di beras?
```
