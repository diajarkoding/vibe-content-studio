# Google AI Studio (Gemini TTS) Format Guide

Use this exact structure in the `## Google AI Studio (Gemini TTS)` section of `tts-pack.md`.

## Rules for Gemini TTS (`gemini-*-tts`)
1. **Separate Style Instructions (English)** from **Transcript (`id-ID`)**: Keep Director's Notes concise and consistent across episodes to prevent voice drift.
2. **Inline Vocal Tags (Always English)**:
   - Pauses: `<short pause>`, `<long pause>`
   - Reactions/Delivery: `[chuckle]`, `[sigh]`, `[whispers]`, `[excited]`
   - Multi-speaker overlap (if 2 speakers): `|reaction|`
3. **Punctuation**: Use extra commas to trigger micro-breath phrasing and rising mid-clause intonation (critical for Sunda Priangan lilt). Avoid overloading tags (max 1-2 per scene).
4. **Locale & Pronunciation Normalization**:
   - Set `language_code` to `id-ID` (or `en-US` for `en-global`).
   - Write `HP` as `hape` in `ttsText` so Gemini TTS pronounces it consistently and naturally (keep `HP` clean in `vo`).
   - Keep English tech terms (`recent apps`, `swipe`, `Android`, `iPhone`, `RAM`, `CPU`, `error`) relaxed and natural—never over-enunciated.

## English Style Prompt Templates by Module & Accent

### Base Template (Fill `[GENDER]`, `[MODULE_TONE]`, `[ACCENT_BLOCK]`)
```text
Audio Profile & Director's Notes:
You are a [25-30 year old Indonesian male/female] tech explainer narrator.
[MODULE_TONE]
[ACCENT_BLOCK]
Delivery Rules:
- Keep technical terms, brand names, and numbers crisp and clearly articulated.
- Treat commas (,) as short breath pauses with a slight upward lilt.
- Treat ellipses (...) as a gentle vowel elongation right before a key reveal.
- Sound like a smart, humble friend explaining something interesting over coffee—never like a TV commercial or robotic announcer.
```

### `[MODULE_TONE]` Snippets
- **Modul 1 (Edukasi)**: `Tone: Bright, curious, warm, and encouraging. Pace: medium-conversational (around 150 WPM) with subtle curiosity lift on questions.`
- **Modul 2 (Dokumenter)**: `Tone: Warm, reflective, archival storytelling. Pace: measured and steady with gentle weight on historical facts.`
- **Modul 3 (Protektif)**: `Tone: Calm, firm, reassuring, and protective. Slow down slightly on safety instructions; zero comedic exaggeration.`
- **Modul 4 (Keputusan)**: `Tone: Lively, candid, playfully skeptical on myths, crisp on verdicts.`
- **Modul 5 (Observasi/BTS)**: `Tone: Casual, quick-witted, relatable, conversational with natural micro-chuckles.`

### `[ACCENT_BLOCK]` Snippets
- **`id-natural`**: `Accent: Natural, modern Indonesian cadence with clear standard pronunciation and warm conversational rhythm.`
- **`sunda-priangan`**: `Accent: Subtle West Java Priangan (Bandung-Tasikmalaya) melody—gentle musical swing, soft rising pitch before commas, warm rounded vowels, and natural emphasis on particles like "mah", "teh", "atuh", and "pisan". Never turn F or V into P, and never sound like a comedy parody; 100% intelligible nationwide.`
- **`jakarta-santai`**: `Accent: Natural urban Jakarta conversational pacing, relaxed endings, crisp energy without sounding rushed.`
- **`jawa-halus`**: `Accent: Gentle, measured Central/East Java warmth—calm syllable pacing, polite grounded authority, smooth transitions.`
