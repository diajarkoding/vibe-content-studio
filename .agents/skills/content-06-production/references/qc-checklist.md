# Pre-Render QC & Publishing Pack Checklist

## Pre-Render Still-Frame QC (Inspect `npx remotion still` outputs)
- [ ] **Hook (0-3s, ~frame 15)**: Moving visual visible, `onScreen` <= 40 chars, `y >= 270`, zero channel logo/intro.
- [ ] **Layout Profile Safe Zone (`showSafeZone: true`)**: Still frames rendered with `--props='{"showSafeZone":true}'` match the chosen `layoutProfile` (`multi` default: `x 65-940, y 270-1250, railRight 900`; `full`: `x 48-1032, y 80-1840`; or platform profile `ig-reels`/`fb-reels`/`tiktok`/`yt-shorts`). Zero headlines, cards, or labels spill into the red/amber overlay regions.
- [ ] **Screen Utilization**: Main visual centered in `zones.stage` of the active profile (no large near-empty panel pulling the eye); headline stays a stable chip without mid-scene shrink layout shift (`mode="hero"` only on `OutroLoop`); ambient area has only background (+ soft gradient when `gradientMaxAlpha > 0`, and companion `<TalkingHead />` at `profile.narrator.y`).
- [ ] **Caption Separation**: Diagram nodes stay above `zones.caption.from`; the caption is a single line (<=3 words / 20 chars) inside `zones.caption`, never wrapping into the stage.
- [ ] **Caption Sync & Style**: No double spaces; phrases not cut mid-phrase ("ekstra ini yang"); highlight is the yellow `accent` (never the RAM orange); pauses in the audio show as pauses in captions; highlight within ~100 ms of the spoken word (check `silencedetect` vs `captions.json`).
- [ ] **TalkingHead & Lip-Sync QC**: `vo/amplitude.json` generated via `ep:lipsync`; mouth syncs cleanly to RMS without strobe; eye contact stays dominantly `front` (only brief `glanceWindow` on punchlines); symmetric positions (`left/center/right` resolved by active `layoutProfile`) clear of captions and `safeZone.railRight`; zero double SVG eyebrows.
- [ ] **State Sync & Micro Contrast**: Micro labels/badges `>= 22 px`; never place yellow text on plain white; indicator states (e.g., battery level, cleared app cards) stay 100% synced with VO narration & numbers.
- [ ] **Visual Hierarchy & Reveal**: The correct/recommended option is the sharpest (never dimmer than the wrong one, also in the final state of the animation); no label reveals a term before the VO says it; one name per thing across screen, `vo`, and JSON; examples hold up against expert comments (no known exceptions like Maps as "frozen"); no over-precise numbers.
- [ ] **Rhythm & Concise Outro**: A visual change every 1.5-3s (no static frame > 4s); key words in the VO trigger visual events (beat map in `storyboard.md`); scene gaps tightened (`--trim-silence`) so total length fits <= 60s Shorts; `OutroLoop` CTA is concise and direct (e.g. `"Tulis di komentar!"`).
- [ ] **Audio Peak**: Final mix true peak <= -1 dBTP at ~-14 LUFS (no clipping).
- [ ] **No Generic Fallbacks / Leaked Copy**: No unintended `Box` fallback icons; no leaked labels from previous episodes via `nodeLabels`.
- [ ] **Clean Captions**: Zero `[tags]`, `...`, or phonetic TTS spellings (`iyah`, `gituh`) inside `captions.json`.
- [ ] **Commercial Audio Check**: `voice.engine` is NOT `say`, and every `music`/`sfx` file is logged with commercial rights in `assets/LICENSES.md`.
- [ ] **Per-Episode Output Hygiene**: QC stills stored in `explainer-engine/out/<id>/qc/`, final render written to `explainer-engine/out/<id>/<id>-9x16.mp4` (no loose files in `out/`).

## Publishing Pack Format (`publishing/captions/<dir>.md`)
Follow Blueprint Table E4:
- [ ] **Humanizer pass (`/humanizer`)**: All platform captions, IT-pro pinned comments, and `OutroLoop` CTA copy have passed `/humanizer` (zero robotic clichés, not-X-but-Y contrasts, or stacked AI closers; verified URLs/facts intact).
- **YouTube Shorts**: Title <= 60 chars with search keyword + short description + verified source URLs + pinned IT-pro explanation.
- **TikTok**: 1-2 conversational sentences (search keywords in sentence 1) + 3-5 hashtags.
- **Instagram Reels**: 2-4 lines + save/DM-share CTA + IT-pro note.
- **Facebook Reels**: 1-2 practical safety/benefit sentences, minimal hashtags.
- **LinkedIn**: Professional system-design framing connecting analogy to real architecture (for S3 leads).
