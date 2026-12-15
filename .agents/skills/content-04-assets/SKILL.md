---
name: content-04-assets
description: >-
  Creates, captures, registers, and maintains reusable visual primitives, icons, Lottie files,
  editorial object illustrations, and real evidence screenshots in assets/ and episodes/<dir>/media/
  without falling back to plain icon-only cards. Use when storyboard.md or storyboard.jpeg flags an asset,
  illustration, or evidence gap.
---

# Visual Assets, Illustrations & Evidence (Stage 4)

Builds and curates a rich, commercially safe visual library across `assets/` (reusable) and `episodes/<dir>/media/` (episode-specific evidence & illustrations), ensuring cards never look like plain text + small icon slides.

## Dependent Skills
- **Conditional:** `/remotion-best-practices` ([remotion-best-practices](../remotion-best-practices/SKILL.md)) — load before writing any new TSX primitive or scene component in Step 3 (`>= 3` episodes rule).

## Storyboard-Driven & Visual-First Rule
Before selecting assets, read `assets/catalog.json`, `explainer-engine/src/primitives/registry.tsx`, **and** inspect both `episodes/<dir>/storyboard.md` and `episodes/<dir>/storyboard.jpeg` (if present).
- Never silently downgrade a rich storyboard panel (article quote, test chart, macro object, hardware cutaway) into a plain text box with a single small `lucide-react` icon.
- **Visual-to-Text Ratio:** On main Bento or Editorial visual cards, allocate **~60–75% of the card area** to concrete visuals (real evidence screenshot, editorial object illustration, or data chart) and **~25–40%** to punchy labels and monospace numbers.
- Reuse an existing `assets/catalog.json` object ID **only** when a geometric/icon flow diagram genuinely fits the beat; whenever the beat calls for proof or a concrete object, fulfill `[EVIDENCE GAP]` or `[ILLUSTRATION GAP]`.

## Asset Hierarchy (4 Tiers)
1. **Tier 1 — Parametric React / SVG & Editorial Data-Motion (`explainer-engine/src/primitives/`):**
   - Bento Grid cards, honest 0-baseline comparison bars, misconception correction blocks (`✗ → ✓`), `PhoneFrame`, packets, and arrows.
   - Must read colors from `src/theme/tokens.ts` (never invert `good`/`bad` meaning; pass WCAG 2.2 contrast >= 4.5:1 small text / >= 3:1 large text & icons).
2. **Tier 2 — Single Icon Library (`lucide-react` via `registry.tsx`):**
   - Uniform stroke (`STROKE = 2.5`) used for **badges, status pills, step markers, and supporting indicators** — NOT as the sole visual centerpiece of large Bento/Editorial cards.
   - Map generic IDs (`guard`, `shield`, `lock`, `cloud`, `database`) -> never hardcode episode-specific names like `"HP abang"` in `registry.tsx`.
3. **Tier 3 — Editorial Object Illustrations, Hero Art, Lottie & Layered Backdrops:**
   - **Reusable objects/rigs/backdrops** (`assets/hero/`, `assets/lottie/`, `assets/backgrounds/`): accessed via `staticFile("_shared/hero/...")` and registered in `assets/catalog.json` + `assets/LICENSES.md`.
   - **Episode-specific illustrations** (`explainer-engine/episodes/<dir>/media/illus-<slug>.png`): accessed via `staticFile("<dir>/media/illus-<slug>.png")`.
   - Generate via `image-generator` matching the channel's crisp ink-line (`#14171F`) + warm cel-shaded editorial aesthetic (`storyboard.jpeg` quality), clean solid/card-ready background (`#FAF8F2`/`#FFFFFF`), **strictly zero mangled text/letters**, zero watermarks, and zero characters unless explicitly required.
4. **Tier 4 — Real Evidence & Reference Screenshots (`explainer-engine/episodes/<dir>/media/evidence-<slug>.png`):**
   - Real cropped captures of official documentation (e.g., Apple Support), research test tables/charts (e.g., Gazelle/iFixit), news headlines, or real UI captured via the `browser` subagent (or verified clean local screenshot).
   - Dismiss cookie/consent banners before capturing, crop cleanly without browser chrome or excess whitespace, record source URL + capture date in `episodes/<dir>/media/media-sources.md`, and pair with a visible source label / `<SourceTag>` (optional yellow `accent` `#FFC531` highlight on the cited line).

## 3-Episode Rule Scope
- The **3-episode rule** applies strictly to adding **new TSX scene types** in `explainer-engine/src/scenes/` (`HookTitle`, `FlowDiagram`, `Analogy`, `OutroLoop`).
- It **never** blocks capturing `[EVIDENCE GAP]` screenshots, generating `[ILLUSTRATION GAP]` object art, or adding reusable Bento/Editorial primitive layouts.

## Steps
1. Read `[ASSET GAP]`, `[ILLUSTRATION GAP]`, and `[EVIDENCE GAP]` items from `episodes/<dir>/storyboard.md` and inspect `episodes/<dir>/storyboard.jpeg`. Read [asset-guidelines.md](./references/asset-guidelines.md) for naming, cropping, and WCAG rules.
2. Load only `brand/inti-brand.md` (color/WCAG rules) + the episode's `brand/modul-<N>-*.md` (border radius, stroke, shadow, texture).
3. Fulfill every gap using the right tier:
   - Icon-only badge gap -> add `lucide-react` mapping in `explainer-engine/src/primitives/registry.tsx`.
   - `[ILLUSTRATION GAP]` -> generate via `image-generator`, visually inspect via `read_file` (zero garbled text), save as `assets/hero/hero-<slug>.png` (if reusable across episodes) or `episodes/<dir>/media/illus-<slug>.png` (if episode-only).
   - `[EVIDENCE GAP]` -> capture via `browser` subagent, inspect & crop cleanly to `episodes/<dir>/media/evidence-<slug>.png`, and log URL + date in `episodes/<dir>/media/media-sources.md`.
   - New parametric primitive/scene (only if >= 3 episodes need a new scene contract) -> invoke `/remotion-best-practices` ([remotion-best-practices](../remotion-best-practices/SKILL.md)) and implement in `src/primitives/` or `src/scenes/`.
4. **Register & Audit:**
   - Add reusable assets (`assets/hero/`, `assets/lottie/`, `assets/backgrounds/`, `registry` icons) to `assets/catalog.json` and `assets/LICENSES.md`.
   - Keep episode-specific captures documented in `episodes/<dir>/media/media-sources.md`.
5. Run `cd explainer-engine && npm.cmd run typecheck` (or `npm run typecheck` on macOS/Linux) to confirm zero build errors.

## Legal & Brand Prohibitions
- **Never** include unauthorized stock watermarks, copyrighted game sprites, drama clips, or vendor emojis. Official support/news screenshots used as factual citations must display clear source attribution (`<SourceTag>` / URL bar).
- **Never** distinguish states by red vs green color alone; always pair with icon (`✓`/`✗`) or text label.
