# Pre-Render QC & Publishing Pack Checklist

## Pre-Render Still-Frame QC (Inspect `npx remotion still` outputs)
- [ ] **Hook (0-3s, ~frame 15)**: Moving visual visible, `onScreen` <= 40 chars, `y >= 270`, zero channel logo/intro.
- [ ] **Strict Safe Zone**: All headlines, cards, and labels fit inside `x: 65-940`, `y: 270-1250`. Nothing sits under right-side platform icons (`x > 940`) or bottom overlay (`y > 1250`).
- [ ] **Caption Separation**: Diagram nodes stay above `y = 980` so burned-in captions (`y = 1020-1200`) never cover node labels.
- [ ] **No Generic Fallbacks / Leaked Copy**: No unintended `Box` fallback icons; no leaked labels from previous episodes via `nodeLabels`.
- [ ] **Clean Captions**: Zero `[tags]`, `...`, or phonetic TTS spellings (`iyah`, `gituh`) inside `captions.json`.
- [ ] **Commercial Audio Check**: `voice.engine` is NOT `say`, and every `music`/`sfx` file is logged with commercial rights in `assets/LICENSES.md`.

## Publishing Pack Format (`publishing/captions/<dir>.md`)
Follow Blueprint Table E4:
- **YouTube Shorts**: Title <= 60 chars with search keyword + short description + verified source URLs + pinned IT-pro explanation.
- **TikTok**: 1-2 conversational sentences (search keywords in sentence 1) + 3-5 hashtags.
- **Instagram Reels**: 2-4 lines + save/DM-share CTA + IT-pro note.
- **Facebook Reels**: 1-2 practical safety/benefit sentences, minimal hashtags.
- **LinkedIn**: Professional system-design framing connecting analogy to real architecture (for S3 leads).
