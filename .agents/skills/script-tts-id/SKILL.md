---
name: script-tts-id
description: >-
  Writes human-sounding Indonesian tech scripts, 3 hook options, localized dialect/accent
  dialogue, and English style prompts ready for Google AI Studio (Gemini TTS) and ElevenLabs
  while keeping caption text clean. Use when drafting or adapting episode scripts and TTS packs.
---

# Script, Hooks & TTS Pack (Stage 2)

Reads `explainer-engine/episodes/<dir>/brief.md` + **only** the matching `brand/modul-<N>-*.md`. Outputs `naskah.md` (clean captions) and `tts-pack.md` (ready-to-use Google AI Studio & ElevenLabs prompts + accented dialogue).

## Critical Pipeline Rule: Dual Text Separation (`vo` vs `ttsText`)
`explainer-engine/scripts/ep-captions.ts` replaces Whisper words directly with `scenes[].vo`.
- **`vo` (in `naskah.md` & `episode.json`)**: Standard Indonesian spelling (`ejaan baku`), no `...`, no phonetic spelling (`iyah`, `gituh`), no `[chuckle]` or `<short pause>` tags.
- **`ttsText` (in `tts-pack.md` & optional `episode.json`)**: Contains natural pauses, rhythmic commas, phonetic softening (when appropriate), and platform-specific inline vocal/audio tags.

## Steps
1. **Load Minimal Context**:
   - Read `brief.md` and the single matching `brand/modul-<N>-*.md` (for duration ratios, humor rules, and prohibitions).
   - Load [accent-presets.md](./references/accent-presets.md) for the chosen `accentPreset`.
   - Load [tts-google-ai-studio.md](./references/tts-google-ai-studio.md) and/or [tts-elevenlabs.md](./references/tts-elevenlabs.md).
2. **Draft 3 Hook Options (<= 12 words each)**:
   - Use 3 different gap angles (Paradoks / Skala / Tersembunyi / Ternyata) with a familiar everyday object. Recommend the strongest 1 and mark it.
3. **Write Body (120-180 words for 50-75s, 1 line = 1 scene = 1 VO file)**:
   - Structure: Hook -> everyday anchor -> core constraint -> naive solution fails -> 2-3 mini-reveals -> scale number -> payoff/reframe -> loop/CTA.
   - **Anti-AI Prose Guardrails**:
     - Ban: `"di era digital"`, `"mari kita"`, `"tentunya"`, `"sangat penting"`, `"dunia teknologi"`, `"tak hanya itu"`, `"menariknya"`, `"bukan X tapi Y"` templates, triple-negation lists, and long em-dashes (`—`).
     - Sentence length <= 12 words, address viewer as `"kamu"`, write `"HP"` (not `"hape"` in `vo`).
     - Introduce technical terms **only after** the analogy is understood.
     - Optional humor: max 1 (or 2 if one is in Outro) following `research/hp-gadget/humor-pola.md`; target scammers/systems/self, never victims.
4. **Apply Accent / Dialect Layer (if preset != `id-natural`)**:
   - Respect module particle cap (`Modul 1/4/5`: 4-6 particles per 150 words; `Modul 2/3`: <= 2; zero particles in safety/emergency instructions).
   - Never sandwich numbers or technical terms directly between regional particles.
   - Run the **Non-Sunda / National Ear Test**: removing particles must leave a 100% grammatical, clear national Indonesian sentence.
5. **Generate `naskah.md` & `tts-pack.md`**:
   - `naskah.md`: Hook options, structure summary, numbered `vo` lines (1 line = 1 scene), verified source URLs for every number, and IT-pro notes for caption/pinned comment.
   - `tts-pack.md`: Ready-to-copy sections for **Google AI Studio (Gemini TTS)** (English Director's Notes + `id-ID` transcript with `<short pause>`/`[chuckle]` tags) and **ElevenLabs v3** (English Voice Settings/Delivery Notes + script with lowercase `[tags]`, phonetic spelling for numbers/acronyms, max 1-2 tags per block, no SSML).

## Gate 1 Checklist (Verify before moving to Stage 2b/3)
- [ ] Total word count fits target duration (120-180 words for 50-75s; ~90-120 for 45s).
- [ ] Every sentence <= 12 words; zero banned AI filler phrases.
- [ ] Every number/claim has a source link in `naskah.md`.
- [ ] `vo` column is 100% clean standard spelling (no tags/ellipses/phonetic spellings).
- [ ] English Style Prompt in `tts-pack.md` matches the Brand Module tone and accent preset without caricature rules (e.g. never turning F/V into P).
