# Reusable Asset, Illustration, Evidence & WCAG Reference

## WCAG 2.2 Contrast Rules (`brand/inti-brand.md`)
- Small text / `<SourceTag>`: **>= 4.5:1** contrast ratio against background.
- Large text (>= 56 px bold) and icons: **>= 3.0:1** contrast ratio.
- **Never** use yellow `accent` (`#FFC531`) as text color on light `paper` (`#F7F8FA` / `#FFFFFF`) — ratio is only 1.5:1. Use `accent` strictly as highlight behind dark `ink` (`#0E1220` / `#14171F`, 11.8:1).
- Use `ink` (`#0E1220` / `#14171F`) for small labels on `good` (`#22A06B`, 5.6:1) and `bad` (`#E5484D`, 4.8:1).

## Module Visual Overrides Summary
| Module | Background | Corner Radius | Special Visual Rule |
| --- | --- | --- | --- |
| 1 Edukasi | `#F6F4EF` / `#F7F8FA` | 24-32 px | Soft 1-layer shadow, zero texture |
| 2 Dokumenter | `#EFE6D6` warm paper | 4 px | Paper grain + polaroid frames, archival red `#B23A2E` |
| 3 Protektif | `#111418` -> light | 8-12 px | ISO sign shapes, `#F5A524` warn, high clarity |
| 4 Keputusan | `#F6F4EF` / `#F2F3F5` | 20-24 px | Bento cards + split comparison bars + `✓`/`✗` stamps |
| 5 Observasi/BTS | `#0D1117` editor dark | 12-16 px | App/terminal window chrome, lime + purple |

## Naming & Storage Conventions
- **Reusable Primitives/Objects (`assets/catalog.json`):** kebab-case generic nouns (`merchant-phone`, `cell-tower`, `lock-closed`, `bank-queue`).
- **Reusable Editorial Hero Illustrations (`assets/hero/`):** `hero-<slug>.png` (or `.jpg`) + register in `assets/catalog.json` (`objects[]`) & `assets/LICENSES.md` (with prompt summary & style preset).
- **Episode-Specific Illustrations (`explainer-engine/episodes/<dir>/media/`):** `illus-<slug>.png` (accessed in Remotion via `staticFile("<dir>/media/illus-<slug>.png")`).
- **Episode-Specific Evidence Screenshots (`explainer-engine/episodes/<dir>/media/`):** `evidence-<slug>.png` + mandatory `media-sources.md` (recording URL, page title, capture date, crop scope, and citation note).
- **Lottie (`assets/lottie/`):** `<slug>.json` (verify commercial license & light file size before bundling).

## Editorial Illustration Quality Checklist (`image-generator`)
- Match the channel's crisp dark-ink outline (`#14171F`) + warm cel-shaded 2D editorial explainer look (`storyboard.jpeg` quality).
- Specify a clean card-ready background (`#FAF8F2` or `#FFFFFF`) and 4:3 or 16:9 framing suitable for Bento cards.
- **Always forbid embedded text, numbers, letters, logos, and fake UI overlays** in the generation prompt (add text/badges cleanly via HTML/React inside Remotion instead).
- Inspect every generated image with `read_file` before integrating; regenerate if text artifacts or distorted hardware appear.

## Evidence Screenshot Capture Checklist
- Capture at high desktop resolution (`~1280px` wide) after dismissing cookie/newsletter popups.
- Crop tightly around the authoritative headline, paragraph, or data chart (no browser tabs, bookmarks bar, or empty margins).
- Always render inside a clean source frame (`support.apple.com/...` or `<SourceTag>`) so provenance is immediately legible at mobile viewing distance.
