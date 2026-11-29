---
name: content-production
description: >-
  Generates and validates episode.json, normalizes final VO audio, creates whisper-aligned
  captions BEFORE preview, runs safe-zone still-frame QC, renders 9:16/16:9 on M2, and
  produces multi-platform publishing captions and metrics tracking. Use in Stage 6.
---

# Content Production & Publishing (Stage 6)

Executes the deterministic build-to-publish loop in the **corrected order**: `episode.json` -> normalized VO -> `captions.json` -> Still/Studio QC -> Render -> Publishing Pack.

## Token & Compute Rules
- Use lightweight/free LLM (`opencode` default in `ep-json.ts`) for translating `naskah.md` + `storyboard.md` into `episode.json` and generating platform captions.
- Never run heavy local LLM inference during `remotion render` on M2 (16 GB unified memory).
- Load `remotion-best-practices` or `remotion-captions` only if debugging Remotion errors.

## Steps
1. **Generate & Validate `episode.json`**:
   - Ensure `explainer-engine/episodes/<dir>/` contains `naskah.md`, `storyboard.md`, and `tts-pack.md`.
   - Generate `episode.json` (either directly from `storyboard.md` + `naskah.md` or via `cd explainer-engine && npm run ep:json -- <dir>`).
   - Ensure `vo` stays clean standard spelling and put any TTS-specific pauses/tags/accents into `ttsText`. Include `module`, `nodeLabels`, `music`, and `sfx` per `storyboard.md`.
   - Register `<dir>` in `explainer-engine/src/episodes.ts`.
   - Validate: `cd explainer-engine && npm run ep:json -- <dir> --validate` and `npm run typecheck`.
2. **Integrate & Normalize VO Audio**:
   - Preferred (final publish): import downloaded Google AI Studio / ElevenLabs / mic files via:
     `cd explainer-engine && npm run ep:vo -- <dir> --import <raw-audio-folder>`
     (normalizes to **-14 LUFS**, true peak `-1.0 dBTP`, 44.1 kHz mono WAV at `vo/scene-NN.wav`).
   - Draft timing only: `npm run ep:vo -- <dir> --engine say` (**warn user loudly before final render if `voice.engine === "say"`!**).
3. **Generate Captions BEFORE Preview**:
   - Run `cd explainer-engine && npm run ep:captions -- <dir>` (uses whisper.cpp for timestamps + replaces text with clean `scenes[].vo` -> zero typos).
   - Verify `captions.json` exists and spot-check reading speed (`<= 17 chars/sec`).
4. **Still-Frame & Studio QC (Mandatory Before Full Render)**:
   - Run [qc-checklist.md](./references/qc-checklist.md).
   - Render 3-4 key still frames (Hook frame ~15, Mid diagram, Caption-heavy frame, Outro) using `npx remotion still <CompId> out/<id>-qc-NN.png --frame=<F>` and inspect visually (or check in `npm run studio`) for safe zone (`x 65-940, y 270-1250`), subtitle collision (`y 1020-1200`), and zero unintended `Box` fallbacks.
5. **Render Final Video (Apple Silicon M2)**:
   - 9:16 short: `cd explainer-engine && npm run ep:render -- <dir> --format 9x16`
   - 16:9 compilation (when batching): `cd explainer-engine && npm run ep:render -- <dir> --format 16x9`
   - If VideoToolbox shows blocking artifacts, re-render with software x264 CRF 18.
6. **Publishing Pack & Tracking**:
   - Create `publishing/captions/<dir>.md` tailored per platform (`TikTok`, `Instagram Reels`, `Facebook Reels`, `YouTube Shorts`, `LinkedIn`) including verified sources and the IT-pro explanation layer.
   - Update idea status to `tayang` (or `siap-tayang`) in `research/idea-bank.md` / `hp-gadget/` and prepare 48h & 7d row in `publishing/metrics.csv`.
