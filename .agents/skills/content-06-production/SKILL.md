---
name: content-06-production
description: >-
  Generates and validates episode.json, normalizes final VO audio, creates whisper-aligned
  captions BEFORE preview, runs safe-zone still-frame QC, renders 9:16/16:9 on M2, and
  produces multi-platform publishing captions and metrics tracking. Use in Stage 6.
---

# Content Production & Publishing (Stage 6)

Executes the deterministic build-to-publish loop in the **corrected order**: `episode.json` -> normalized VO -> `ep:lipsync` (`vo/amplitude.json`) -> `captions.json` -> Still/Studio QC -> Render -> Publishing Pack.

## Dependent Skills
- **Mandatory:** `/humanizer` ([humanizer](../humanizer/SKILL.md), Embedded Mode) — run in Step 7 on `publishing/captions/<dir>.md` (all platform captions + pinned IT-pro comments) and any `OutroLoop` CTA copy.
- **Conditional:** `/remotion-best-practices` ([remotion-best-practices](../remotion-best-practices/SKILL.md)) and `/remotion-captions` ([remotion-captions](../remotion-captions/SKILL.md)) — load only when debugging Remotion render or caption alignment errors.

## Token & Compute Rules
- Use lightweight/free LLM (`opencode` default in `ep-json.ts`) for translating `naskah.md` + `storyboard.md` into `episode.json` and generating platform captions.
- Never run heavy local LLM inference during `remotion render` on M2 (16 GB unified memory).
- Load `/remotion-best-practices` or `/remotion-captions` only if debugging Remotion errors.

## Steps
1. **Generate & Validate `episode.json`**:
   - Ensure `explainer-engine/episodes/<dir>/` contains `naskah.md`, `storyboard.md`, and `tts-pack.md`.
   - Generate `episode.json` (either directly from `storyboard.md` + `naskah.md` or via `cd explainer-engine && npm run ep:json -- <dir>`).
   - Ensure `vo` stays clean standard spelling and put any TTS-specific pauses/tags/accents into `ttsText`. Set `layoutProfile` matching `brief.md` (`"multi"` default, `"full"`, or `"ig-reels" | "fb-reels" | "tiktok" | "yt-shorts"`), and omit `narrator.y` unless explicitly pinning Y so it adapts per profile. Include `module`, `background`, `narrator` / `narratorCue` (with `position`, optional mid-scene `moveTo`, `glanceWindow`, `bubbleWindow`), `nodeLabels`, `music`, and `sfx` per `storyboard.md`. Keep `OutroLoop` `cta` concise and direct (e.g. `"Tulis di komentar!"`).
   - Register `<dir>` in `explainer-engine/src/episodes.ts`.
   - Validate: `cd explainer-engine && npm run ep:json -- <dir> --validate` and `npm run typecheck`.
2. **Integrate & Normalize VO Audio**:
   - Preferred (final publish): import downloaded Google AI Studio / ElevenLabs / mic files via:
     `cd explainer-engine && npm run ep:vo -- <dir> --import <raw-audio-folder> --trim-silence`
     (normalizes to **-14 LUFS**, true peak limited via `alimiter` to `-1.0 dBFS`, 44.1 kHz mono WAV at `vo/scene-NN.wav`).
   - Draft timing only: `npm run ep:vo -- <dir> --engine say` (**warn user loudly before final render if `voice.engine === "say"`!**).
3. **Generate Real-Audio Lip-Sync Envelope (`ep:lipsync`)**:
   - Run `cd explainer-engine && npm run ep:lipsync -- <dir>` to extract the normalized 30 fps RMS amplitude curve into `vo/amplitude.json` (used by `DynamicNarrator` / `<TalkingHead />` to prevent mouth strobe).
4. **Generate Captions BEFORE Preview**:
   - Run `cd explainer-engine && npm run ep:captions -- <dir>` (uses whisper.cpp timestamps + subword merging + Needleman-Wunsch DP word alignment while keeping clean `scenes[].vo` -> zero typos).
   - Verify `captions.json` exists and spot-check reading speed (`<= 17 chars/sec`) and sync: cross-check word timestamps against silences in the final audio (`ffmpeg -i audio.wav -af silencedetect=n=-35dB:d=0.15 -f null -`); a highlight more than ~100 ms off the spoken word means the timestamps were split evenly instead of force-aligned (the `align()` fallback in `ep-captions.ts`) and must be re-aligned (WhisperX / stable-ts).
5. **Still-Frame & Studio QC (Mandatory Before Full Render)**:
   - Run [qc-checklist.md](./references/qc-checklist.md).
   - Render 4-5 key still frames (Hook, Mid/Transition, TalkingHead contextual move & lip-sync, Outro) with the safe-zone overlay active:
     `npx remotion still <CompId> out/<id>/qc/<id>-qc-NN.png --frame=<F> --props='{"showSafeZone":true}'`
     (add `"layoutProfile":"<id>"` inside `--props` to inspect `full`, `tiktok`, `yt-shorts`, etc.) and inspect visually (or check in `npm run studio`) against the active `Layout Profile` bounds in `layoutProfiles.ts`: safe zone clearance, caption band (one line, <=3 words / 20 chars), stage fill (no large empty area), companion `<TalkingHead />` position, and zero unintended `Box` fallbacks. Full list in `qc-checklist.md`.
6. **Render Final Video (Apple Silicon M2)**:
   - 9:16 default (`multi` or `episode.layoutProfile`): `cd explainer-engine && npm run ep:render -- <dir> --format 9x16` (writes `out/<id>/<id>-9x16.mp4` for `multi`, or `out/<id>/<id>-9x16-<profile>.mp4` for non-`multi`)
   - Specific layout override (`full`, `tiktok`, `yt-shorts`, `ig-reels`, `fb-reels`, or `all-platforms`):
     `cd explainer-engine && npm run ep:render -- <dir> --format 9x16 --profile <id|all-platforms>`
   - 16:9 compilation (when batching): `cd explainer-engine && npm run ep:render -- <dir> --format 16x9` (writes `out/<id>/<id>-16x9.mp4`)
   - If VideoToolbox shows blocking artifacts, re-render with software x264 CRF 18.
7. **Publishing Pack & Tracking**:
   - Draft `publishing/captions/<dir>.md` tailored per platform (`TikTok`, `Instagram Reels`, `Facebook Reels`, `YouTube Shorts`, `LinkedIn`) including verified sources and the IT-pro explanation layer.
   - Run [humanizer](../humanizer/SKILL.md) (Embedded Mode) across all platform captions, the IT-pro pinned comment, and any `OutroLoop` CTA copy before saving, preserving verified URLs, facts, and hashtag constraints.
   - Update idea status to `tayang` (or `siap-tayang`) in `research/idea-bank.md` / `hp-gadget/` and prepare 48h & 7d row in `publishing/metrics.csv`.
