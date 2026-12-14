---
name: content-00-pipeline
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
| 1. Ide Konten | [content-01-ideation](../content-01-ideation/SKILL.md) | Topic or idea bank row | `brief.md` | Module 1-5 + `Layout Profile` + 1 analogy + fact-check list + `/humanizer` pass |
| 2. Naskah & TTS | [content-02-script](../content-02-script/SKILL.md) | `brief.md` | `naskah.md`, `tts-pack.md` | Gate 1: `/humanizer` pass + read-aloud check, <=12 words/sentence, clean `vo` vs `ttsText` |
| 2b. Generate/Record VO | (External / `ep:vo`) | `tts-pack.md` | `vo/scene-NN.wav` | Normalized `-14 LUFS`, True Peak `<= -1.0 dBFS` via `--trim-silence` (not `say` for final) |
| 3. Storyboard | [content-03-storyboard](../content-03-storyboard/SKILL.md) | `naskah.md`, `assets/catalog.json` | `storyboard.md` | Active `Layout Profile` zone check, contextual `narratorCue` & `background`, `/humanizer` on `onScreen`/prose, 3-episode rule check |
| 4. Reusable Assets | [content-04-assets](../content-04-assets/SKILL.md) | Asset gaps in `storyboard.md` | `primitives/*`, `assets/catalog.json`, `assets/LICENSES.md` | Skip if zero asset gaps; commercial license logged |
| 5. Audio Anti-AI | [content-05-audio](../content-05-audio/SKILL.md) | `storyboard.md`, `brief.md` | Audio cue plan, `assets/music/*` or `sfx/*`, `assets/LICENSES.md` | Anti-AI-slop check, SFX humor cap respected |
| 6. Pembuatan Konten | [content-06-production](../content-06-production/SKILL.md) | `naskah.md`, `storyboard.md`, `vo/*.wav` | `episode.json`, `vo/amplitude.json`, `captions.json`, `out/<id>/<id>-9x16*.mp4` (+ `out/<id>/qc/`), `publishing/captions/<dir>.md` | `ep:json --validate` -> `ep:lipsync` -> `ep:captions` -> Still/Preview QC -> `ep:render` -> `/humanizer` on publishing pack |

## Rules for Token & Hardware Efficiency
1. **Load only the active stage's skill** and its required `references/` file. Do not preload downstream skills until needed.
2. **Never invent scene types or asset IDs**: always check `assets/catalog.json` and enforce the **3-episode rule** before writing new TSX components.
3. **Caption-before-preview order**: generate `captions.json` from clean `vo` **before** final Studio/still QC so subtitle collisions are caught before rendering.
4. **Apple Silicon M2 guardrail**: never run heavy local LLM inference concurrently with Remotion rendering (16 GB unified memory).
5. **Restrict external Remotion skills to technical reference**: load [remotion-best-practices](../remotion-best-practices/SKILL.md) or [remotion-captions](../remotion-captions/SKILL.md) only when building a new TSX primitive (Stage 4, `>= 3` episodes rule) or debugging render/caption issues (Stage 6). They must **never** override `content-00-pipeline`, `episode.json`, the 3-episode rule, or `brand/inti-brand.md`. Do **not** invoke `copywriting` for video scripts/hooks (it is reserved for web/landing copy).
6. **Mandatory `/humanizer` (Anti-Robot Gate)**: run [humanizer](../humanizer/SKILL.md) (Embedded Mode) on every prose document and audience-facing copy (`brief.md`, `naskah.md`, `tts-pack.md` dialogue, `onScreen`/CTA/bubble copy, and `publishing/captions/<dir>.md`) before finalizing, while keeping metadata, asset IDs, numbers/URLs, and valid TTS tags unchanged.
