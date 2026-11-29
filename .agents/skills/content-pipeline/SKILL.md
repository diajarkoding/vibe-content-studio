---
name: content-pipeline
description: >-
  Orchestrates the end-to-end token-efficient faceless motion graphic production pipeline
  from ideation to Remotion render and publishing pack. Use when the user asks to produce
  a new episode end-to-end, resume an episode in progress, or coordinate multiple workflow stages.
---

# Content Pipeline Orchestrator

Coordinates 6 modular stages for one episode while minimizing token usage via file-based intermediate representations (IR) and progressive disclosure.

## Workspace Contract (Single Source of Truth)
- **Episode working folder**: `explainer-engine/episodes/<dir>/`
- **Reusable asset manifest**: `assets/catalog.json` (accessible in Remotion via `_shared/...`)
- **Brand kit**: `brand/inti-brand.md` + **one** selected `brand/modul-<1..5>-*.md` (never load all 5 modules at once)

## Stage State Machine & Resume Detection

Inspect `explainer-engine/episodes/<dir>/` first and start from the earliest missing/incomplete artifact:

| Stage | Skill | Required Input | Output Artifact(s) | Gate / Validation |
| --- | --- | --- | --- | --- |
| 1. Ide Konten | [content-ideation](../content-ideation/SKILL.md) | Topic or idea bank row | `brief.md` | Module 1-5 + 1 analogy + fact-check list |
| 2. Naskah & TTS | [script-tts-id](../script-tts-id/SKILL.md) | `brief.md` | `naskah.md`, `tts-pack.md` | Gate 1: read-aloud check, <=12 words/sentence, clean `vo` vs `ttsText` |
| 2b. Generate/Record VO | (External / `ep:vo`) | `tts-pack.md` | `vo/scene-NN.wav` | Normalized `-14 LUFS`, True Peak `<= -1.0 dBFS` via `--trim-silence` (not `say` for final) |
| 3. Storyboard | [motion-storyboard](../motion-storyboard/SKILL.md) | `naskah.md`, `assets/catalog.json` | `storyboard.md` | Strict safe zone `x 65-940, y 270-1250`, contextual `narratorCue` & `background`, 3-episode rule check |
| 4. Reusable Assets | [reusable-assets](../reusable-assets/SKILL.md) | Asset gaps in `storyboard.md` | `primitives/*`, `assets/catalog.json`, `assets/LICENSES.md` | Skip if zero asset gaps; commercial license logged |
| 5. Audio Anti-AI | [audio-curation-anti-ai](../audio-curation-anti-ai/SKILL.md) | `storyboard.md`, `brief.md` | Audio cue plan, `assets/music/*` or `sfx/*`, `assets/LICENSES.md` | Anti-AI-slop check, SFX humor cap respected |
| 6. Pembuatan Konten | [content-production](../content-production/SKILL.md) | `naskah.md`, `storyboard.md`, `vo/*.wav` | `episode.json`, `vo/amplitude.json`, `captions.json`, `out/<id>/<id>-9x16.mp4` (+ `out/<id>/qc/`), `publishing/captions/<dir>.md` | `ep:json --validate` -> `ep:lipsync` -> `ep:captions` -> Still/Preview QC -> `ep:render` |

## Rules for Token & Hardware Efficiency
1. **Load only the active stage's skill** and its required `references/` file. Do not preload downstream skills until needed.
2. **Never invent scene types or asset IDs**: always check `assets/catalog.json` and enforce the **3-episode rule** before writing new TSX components.
3. **Caption-before-preview order**: generate `captions.json` from clean `vo` **before** final Studio/still QC so subtitle collisions are caught before rendering.
4. **Apple Silicon M2 guardrail**: never run heavy local LLM inference concurrently with Remotion rendering (16 GB unified memory).
5. **Leverage existing workspace skills**: invoke `copywriting` for punchy hooks if needed during Stage 2, and `remotion-best-practices` / `remotion-captions` only when building new Remotion components or debugging captions in Stage 4/6.
