# ElevenLabs (v3 / Multilingual v2) Format Guide

Use this exact structure in the `## ElevenLabs` section of `tts-pack.md`. Note: ElevenLabs Free is non-commercial; use ElevenLabs Starter+ (commercial license) only if A/B testing proves ROI over Chirp 3 HD / own voice.

## Rules for ElevenLabs v3
1. **Audio Tags (Lowercase Square Brackets)**: Put performance cues directly before the phrase they affect: `[curious]`, `[warmly]`, `[serious]`, `[whispers]`, `[chuckles]`, `[sighs]`, `[pause]`, `[long pause]`.
2. **NO SSML Break Tags**: Eleven v3 does **not** support `<break time="1s"/>`. Use `[pause]`, `...`, or commas instead.
3. **Tag Cap**: Max **1-2 audio tags per scene/paragraph**. Over-tagging causes looping or audio artifacts.
4. **Indonesian Pronunciation Normalization**:
   - Spell out numbers, currencies, and tricky Indonesian/English words phonetically in `ttsText` so ElevenLabs doesn't misread them or sound stiff:
     - `HP` -> `hape`
     - `baterai` -> `batre`
     - `CPU` -> `si-pi-yu`
     - `Rp50.000` -> `lima puluh ribu rupiah`
     - `70+ juta` -> `lebih dari tujuh puluh juta`
     - `QRIS` -> `kris` (or `kiu-ris` depending on chosen channel convention—keep consistent)
     - `H+1` -> `ha plus satu`
   - Keep `vo` in `naskah.md` / `episode.json` clean (`HP`, `baterai`, `CPU`, `70+ juta`, `QRIS`), and put spelled-out forms only in `ttsText`.
5. **Commercial Voice Consistency**: Lock **one** Voice ID for Indonesian across all 5 modules.

## English Voice Settings & Delivery Brief (Copy to ElevenLabs UI / API)
```text
Model: Eleven v3 (or Multilingual v2 for flat stability fallback)
Voice Settings (Eleven v3):
- Stability: [42% for Modul 1/4/5 expressive | 60% for Modul 2/3 steady]
- Similarity Boost: 75%
- Style Exaggeration: 10% (keep 0-15% to prevent artifacts)
- Speed: 1.00 - 1.04

Voice Persona & Accent Direction (for Voice Design / Selection):
Warm 25-30yo Indonesian narrator. Clear national pronunciation with [subtle Priangan Sunda musical lilt / natural conversational Jakarta rhythm]. Friendly, grounded, coffee-table explanation style—never salesy, never parody.
```

## Example Scene Block in `tts-pack.md`
```text
[Scene 01 - Hook]
[curious] Scan kris, abang tahu crispy langsung dapat notifikasi. [pause] Uangnya lewat mana?

[Scene 07 - Scale]
[impressed] Lebih dari tujuh puluh juta orang pakai jalur ini.
```
