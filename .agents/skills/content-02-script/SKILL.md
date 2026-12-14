---
name: content-02-script
description: >-
  Writes human-sounding Indonesian tech scripts, 3 hook options, localized dialect/accent
  dialogue, and English style prompts ready for Google AI Studio (Gemini TTS) and ElevenLabs
  while keeping caption text clean. Use when drafting or adapting episode scripts and TTS packs.
---

# Script, Hooks & TTS Pack (Stage 2)

Reads `explainer-engine/episodes/<dir>/brief.md` + **only** the matching `brand/modul-<N>-*.md`. Outputs `naskah.md` (clean captions) and `tts-pack.md` (ready-to-use Google AI Studio & ElevenLabs prompts + accented dialogue).

## Dependent Skills
- **Mandatory:** `/humanizer` ([humanizer](../humanizer/SKILL.md), Embedded Mode) — polish the 3 hooks, every `vo` line, IT-pro notes, and `tts-pack.md` dialogue/Director's Notes before finalizing.

## Critical Pipeline Rule: Dual Text Separation (`vo` vs `ttsText`)
`explainer-engine/scripts/ep-captions.ts` replaces Whisper words directly with `scenes[].vo`.
- **`vo` (in `naskah.md` & `episode.json`)**: **Natural spoken Indonesian** (bahasa lisan santai yang ramah lidah, **bukan** bahasa tulis/buku yang kaku) with clean, readable spelling for subtitles—no `...`, no phonetic spelling (`hape`, `batre`, `si-pi-yu`, `iyah`, `gituh`), no `[chuckle]` or `<short pause>` tags. Everyday spoken words like `bayangin`, `habis`, `lagi`, `kayak`, `bikin`, `biarin`, `ibarat` are **encouraged** in `vo`.
- **`ttsText` (in `tts-pack.md` & optional `episode.json`)**: Contains natural pauses, rhythmic commas, phonetic pronunciation helpers (`HP` -> `hape`, and for ElevenLabs `baterai` -> `batre`, `CPU` -> `si-pi-yu`), and platform-specific inline vocal/audio tags.

## Steps
1. **Load Minimal Context**:
   - Read `brief.md` and the single matching `brand/modul-<N>-*.md` (for duration ratios, humor rules, and prohibitions).
   - Load [accent-presets.md](./references/accent-presets.md) for the chosen `accentPreset`.
   - Load [tts-google-ai-studio.md](./references/tts-google-ai-studio.md) and/or [tts-elevenlabs.md](./references/tts-elevenlabs.md).
2. **Draft 3 Hook Options (<= 12 words each)**:
   - Use 3 different gap angles (Paradoks / Skala / Tersembunyi / Ternyata) with a familiar everyday object. Recommend the strongest 1 and mark it.
3. **Write Body (120-180 words for 50-75s, 1 line = 1 scene = 1 VO file)**:
   - Structure: Hook -> everyday anchor -> core constraint -> naive solution fails -> 2-3 mini-reveals -> scale number -> payoff/reframe -> loop/CTA.
   - **Anti-AI Prose & Spoken-Indonesian (Ramah Lidah) Guardrails**:
     - Ban: `"di era digital"`, `"mari kita"`, `"tentunya"`, `"sangat penting"`, `"dunia teknologi"`, `"tak hanya itu"`, `"menariknya"`, `"bukan X tapi Y"` templates, triple-negation lists, and long em-dashes (`—`).
     - **Avoid stiff bookish prose (bahasa tulis):**
       - Cut heavy stacked affixes (`me-kan`, `di-kan`, `-kannya`, e.g. *otomatis menidurkannya*, *menyuruhnya membereskan*, *mengatur memori secara otomatis*) -> replace with light spoken verbs (*langsung tidur*, *suruh dia simpan*, *atur memori otomatis*).
       - Cut bookish connectors/fillers (*Baik X maupun Y*, *adalah*, *inilah yang*, *secara otomatis*, *menyedot tenaga*) -> use spoken rhythm (*Di X atau Y*, *ibarat*, *ini yang bikin*, *otomatis*, *bikin cepat habis*).
       - **Read-Aloud / Anti-Tongue-Twister Check:** Catch adjacent consonant collisions (e.g. `kan-kar-kan` in *"Bayangkan karyawan kantor"*, `ks-mny` in *"refleks menyapu"*, `k-rj-k-r` in *"kerja keras"*) and simplify them so a human narrator never stumbles on mic.
     - Sentence length <= 12 words, cut to natural breath phrasing, address viewer as `"kamu"`, write `"HP"` in `vo` (and `"hape"` in `ttsText`).
     - Introduce technical terms **only after** the analogy is understood.
     - Optional humor: max 1 (or 2 if one is in Outro) following `research/hp-gadget/humor-pola.md`; target scammers/systems/self, never victims.
4. **Apply Accent / Dialect Layer (if preset != `id-natural`)**:
   - Respect module particle cap (`Modul 1/4/5`: 4-6 particles per 150 words; `Modul 2/3`: <= 2; zero particles in safety/emergency instructions).
   - Never sandwich numbers or technical terms directly between regional particles.
   - Run the **Non-Sunda / National Ear Test**: removing particles must leave a 100% grammatical, clear national Indonesian sentence.
5. **Run `/humanizer` (Embedded Mode) Across All Outputs**:
   - Before finalizing, pass the 3 hook options, every `vo` line and IT-pro note in `naskah.md`, and the spoken dialogue + Director's Notes in `tts-pack.md` through [humanizer](../humanizer/SKILL.md) (Embedded Mode).
   - Remove AI tells (§1 not-X-but-Y contrasts, §2 dramatic one-line closers, §3 sayings that sound deep, forced triads, stock AI clichés, stiff bookish affixes) while **strictly preserving**: `1 line = 1 scene` mapping, verified numbers/URLs, `<= 12 words/sentence`, clean `vo` rules, and intentional TTS tags/phonetic helpers in `ttsText` (`<short pause>`, `[chuckle]`, `hape`, `batre`, `si-pi-yu`, regional particle cap).
6. **Generate `naskah.md` & `tts-pack.md`**:
   - `naskah.md`: Hook options, structure summary, numbered `vo` lines (1 line = 1 scene), verified source URLs for every number, and IT-pro notes for caption/pinned comment.
   - `tts-pack.md`: Ready-to-copy sections for **Google AI Studio (Gemini TTS)** (English Director's Notes + `id-ID` transcript with `<short pause>`/`[chuckle]` tags) and **ElevenLabs v3** (English Voice Settings/Delivery Notes + script with lowercase `[tags]`, phonetic spelling for numbers/acronyms, max 1-2 tags per block, no SSML).

## Gate 1 Checklist (Verify before moving to Stage 2b/3)
- [ ] Total word count fits target duration (120-180 words for 50-75s; ~90-120 for 45s).
- [ ] Every sentence <= 12 words; zero banned AI filler phrases.
- [ ] **Humanizer pass (`/humanizer`) selesai:** nol pola AI (§1 kontras bukan-X-tapi-Y, §2 penutup dramatis, §3 frasa sok dalam, triad paksaan, klise AI) pada hook, `vo`, catatan IT-pro, dan dialog `tts-pack.md`.
- [ ] **Read-aloud test passed:** sounds like natural spoken Indonesian (no stacked `me-kan-nya` affixes, no bookish `Baik X maupun Y` / `adalah`, no consonant tongue-twisters).
- [ ] Every number/claim has a source link in `naskah.md`.
- [ ] `vo` column is clean & readable for captions (natural spoken words OK, zero tags/ellipses/phonetic spellings like `hape`/`batre`/`si-pi-yu`).
- [ ] English Style Prompt in `tts-pack.md` matches the Brand Module tone and accent preset without caricature rules (e.g. never turning F/V into P).
