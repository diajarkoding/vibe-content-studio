---
name: content-05-audio
description: >-
  Curates and designs tactile, non-generic BGM, Foley, and SFX per Brand Module while
  blocking generic stock music and raw AI-slop audio. Maps episode audio cues, enforces
  VO-first ducking and -14 LUFS mastering, and updates assets/catalog.json and LICENSES.md.
---

# Audio Curation Anti-AI (Stage 5)

Replaces flat synthetic beeps and generic "corporate ukulele" stock audio with intentional, tactile sound design tailored to the episode's Brand Module.

## Dependent Skills
- Standalone stage (no mandatory external skill; follows `assets/catalog.json` and `assets/LICENSES.md`).

## Anti-AI-Slop & Anti-Generic Rules (Mandatory)
Read [anti-ai-audio-guide.md](./references/anti-ai-audio-guide.md) when sourcing or designing new tracks/SFX.
1. **BGM Blacklist**:
   - **NEVER** use corporate ukulele + clapping, cheesy whistling, generic motivational piano, or raw unedited AI-generated music tracks with phase/loop artifacts.
   - **NEVER** reuse one flat static sine drone (`bed.wav`) across every episode without texture or rhythm.
2. **Tactile Foley > Plastic UI Beeps**:
   - Match vector motion to real-world textures: paper/cloth brush for transitions (`whoosh`), soft wood tap / mechanical key click for labels/nodes (`tick`), warm glass chime for reveals (`ping`), muffled desk thud + subtle sub-drop for errors (`thud`).
   - If using synthesized or generative base audio, **always layer/process** (EQ carve, pitch shift, chop, or layer with real mic Foley) — never ship raw one-layer synthetic output as final if organic SFX is available.
3. **Commercial Safety**:
   - Every track/SFX saved in `assets/music/` or `assets/sfx/` **must** have verified commercial rights (CC0, YouTube Audio Library non-attribution/attributed properly, self-recorded Foley, or cleared license) logged in `assets/LICENSES.md`.

## Steps
1. Read `explainer-engine/episodes/<dir>/storyboard.md` (Audio Cue Slots) and `brief.md` (Modul Brand 1-5).
2. Read [module-audio-recipes.md](./references/module-audio-recipes.md) for the episode's Brand Module (BPM, genre, SFX palette, max humor SFX cap).
3. **Check `assets/catalog.json` First**:
   - Inspect existing `music[]` and `sfx[]`. Note any `synthetic-placeholder` items that should be upgraded with organic Foley.
   - If the required BGM/SFX is not yet in `assets/`, provide:
     - Exact **search queries & source recommendations** (YouTube Audio Library / Freesound CC0 / self-Foley recipe), **or**
     - FFmpeg/Audacity layering instructions to build custom non-generic textures from recorded/CC0 stems.
4. **Produce Audio Cue Plan** (append to `storyboard.md` or verify before Stage 6):
   - Map `music` path (`_shared/music/<track>.wav` or episode-local) and `musicVolume` (target **-18 to -24 dB under VO**, ducked automatically in `Episode.tsx`).
   - Map `sfx[]` per scene (`file`, `atSec` or `atRatio`, `volume`) respecting **Maks. SFX Humor** (Modul 1: `<=2`, Modul 2: `1-2`, Modul 3: `<=1`, Modul 4: `<=3`, Modul 5: `4-5`).
   - Reserve channel **sonic logo** (1-2s) strictly for `OutroLoop`.
5. **Update Catalog & Licenses**: Register every newly added audio file in `assets/catalog.json` and `assets/LICENSES.md`.

## Mastering Guardrails
- **VO priority #1**: normalized to **-14 LUFS**, true peak **<= -1.0 dBTP**.
- **Frequency split**: carve slight 1-4 kHz space on dense BGM if it competes with Indonesian consonants; avoid heavy sub-bass colliding with voice warmth.
- **No dead air**: keep subtle room tone or low-level textured bed so cuts never sound abruptly muted.
