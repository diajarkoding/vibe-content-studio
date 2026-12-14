---
name: content-04-assets
description: >-
  Creates, registers, and maintains reusable visual primitives, icons, Lottie files,
  and hero images in assets/catalog.json and explainer-engine without duplicating or
  hardcoding episode-specific copy. Use when storyboard.md flags an asset gap.
---

# Reusable Assets (Stage 4)

Maintains a single, clean, commercially licensed visual library across all episodes.

## Dependent Skills
- **Conditional:** `/remotion-best-practices` ([remotion-best-practices](../remotion-best-practices/SKILL.md)) — load before writing any new TSX primitive or scene component in Step 3 (`>= 3` episodes rule).

## Catalog-First Rule
Before creating any visual component, read `assets/catalog.json` and `explainer-engine/src/primitives/registry.tsx`. If an existing object ID can serve with an episode-level `nodeLabels` override, **do not build a new asset**.

## Asset Hierarchy (from Blueprint & Brand Kit)
1. **Tier 1 — Parametric React / SVG Primitives (`explainer-engine/src/primitives/`)**:
   - Covers ~80% of visuals (phones, servers, packets, arrows, cards).
   - Must read colors from `src/theme/tokens.ts` (never invert `good`/`bad` meaning; pass WCAG 2.2 contrast >= 4.5:1 small text / >= 3:1 large text & icons).
2. **Tier 2 — Single Icon Library (`lucide-react` via `registry.tsx`)**:
   - One uniform stroke (`STROKE = 2.5` or module spec). Never mix icon packs.
   - Map generic IDs (`guard`, `shield`, `lock`, `cloud`, `database`) -> never hardcode episode-specific names like `"HP abang"` in `registry.tsx`.
3. **Tier 3 — Lottie (`assets/lottie/`), Local Hero Art (`assets/hero/`), & Motion-Friendly Backgrounds (`assets/backgrounds/`)**:
   - Only for real-world complex objects, character puppet rigs, or recurring layered backdrops that cannot be simplified geometrically.
   - Store files in root `assets/lottie/`, `assets/hero/`, or `assets/backgrounds/` (accessed by Remotion via `staticFile("_shared/lottie/...")`, `staticFile("_shared/hero/...")`, or `staticFile("_shared/backgrounds/...")` through the `episodes/_shared` symlink).
   - For AI-generated hero/background images (e.g., Draw Things on M2 or image generator), record prompt, seed, and style preset alongside the asset, and prefer grid-free RGBA overlays when layering over animated dot-grids.

## Steps
1. Read `[ASSET GAP]` items from `episodes/<dir>/storyboard.md` and read [asset-guidelines.md](./references/asset-guidelines.md) if adding a new primitive or external file.
2. Load only `brand/inti-brand.md` (color/WCAG rules) + the episode's `brand/modul-<N>-*.md` (border radius, stroke, shadow, texture).
3. Implement the smallest reusable unit:
   - Icon-only gap -> add `lucide-react` mapping in `explainer-engine/src/primitives/registry.tsx`.
   - New parametric primitive/scene (only if >= 3 episodes need it) -> invoke `/remotion-best-practices` ([remotion-best-practices](../remotion-best-practices/SKILL.md)) and implement in `src/primitives/` or `src/scenes/`.
   - External Lottie/Hero/Background -> save under `assets/lottie/`, `assets/hero/`, or `assets/backgrounds/`.
4. **Register & Audit**:
   - Add entry to `assets/catalog.json` (`objects[]` or `backgrounds[]`).
   - Add source, URL, and commercial license proof to `assets/LICENSES.md`.
5. Run `cd explainer-engine && npm run typecheck` to confirm zero build errors.

## Legal & Brand Prohibitions
- **Never** include trademarked brand logos, copyrighted game sprites, drama clips, or vendor emojis.
- **Never** distinguish states by red vs green color alone; always pair with icon (`✓`/`✗`) or text label.
