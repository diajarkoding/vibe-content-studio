---
name: motion-storyboard
description: >-
  Translates a validated Indonesian script into a deterministic motion storyboard with
  visual asset IDs from assets/catalog.json, camera rules, strict social safe-zone checks,
  audio cue slots, and 3-episode rule gap checks before touching JSON or code. Use after naskah.md is ready.
---

# Motion Storyboard (Stage 3)

Bridges `naskah.md` and `episode.json` so AI never hallucinates non-existent visual props, breaks safe zones, or creates bloated React components prematurely.

## Inputs
- `explainer-engine/episodes/<dir>/naskah.md`
- `explainer-engine/episodes/<dir>/brief.md` (for `Modul Brand 1-5`)
- `assets/catalog.json` (valid scene types, object IDs, and SFX IDs)
-Matching `brand/modul-<N>-*.md` (only Motion, Camera, Layout, and Audio sections)

## Steps
1. **Map Scenes to Valid Schema Types**:
   Read [scene-catalog.md](./references/scene-catalog.md) and `assets/catalog.json`. Assign every line in `naskah.md` to an existing scene (`HookTitle`, `FlowDiagram`, `Analogy`, `OutroLoop`).
2. **Design Each Scene Deterministically**:
   - **`onScreen` headline**: <= 40 chars, readable on mute, 1 core idea per frame.
   - **Visual Objects / Nodes**: pick **only** IDs listed in `assets/catalog.json`. If a label needs episode context (e.g., `"HP abang"`), specify `nodeLabels` override instead of requesting a new primitive.
   - **Motion & Camera**: follow the Brand Module's camera rule (`drift`, `zoom-in`, `pan`, `punch-in`) and visual change cadence (1.5-3s per visual beat; no static frame > 4s).
   - **Max Elements**: <= 3 simultaneous labels; <= 3 moving elements at once; **zero logos/intro in first 3 seconds**.
3. **Strict Safe Zone Check (`1080x1920`)**:
   - Active visual & headline bounds: **`x: 65-940` (width 875), `y: 270-1250`**.
   - Burned-in caption band: **`y: 970-1200`** (keep lower diagram elements above `y = 970` or centered cleanly so subtitles never collide).
4. **Assign Audio Cue Slots**:
   - Mark exact visual triggers (`element_appear`, `packet_arrive`, `error_strike`, `punchline`) and choose **organic/tactile Foley categories** (not generic beep).
   - Enforce **Maks. SFX Humor** from `brand/README.md`: Modul 1 (`<=2`), Modul 2 (`1-2`), Modul 3 (`<=1`), Modul 4 (`<=3`), Modul 5 (`4-5`).
5. **Asset Gap & 3-Episode Rule Audit**:
   - Mark missing visuals/objects as `[ASSET GAP: <description>]`.
   - Before proposing any new TSX scene component, check whether **>= 3 episodes** require that same pattern. If `< 3`, compose it using existing `FlowDiagram` / `Analogy` / `HookTitle` or add only a lightweight `lucide` icon in `registry.tsx`.
6. **Write `explainer-engine/episodes/<dir>/storyboard.md`**:
   Output a compact Markdown table ready for 1:1 translation into `episode.json`.

## Output Template (`storyboard.md`)
```markdown
# Storyboard · <epXXX> · Modul <1-5>

| # | Scene Type | onScreen (<=40) | Visual / Nodes / Analogy (from catalog) | Camera & Beat | Audio Cue Slot | Safe Zone |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | HookTitle | ... | object: `phone` (state: `sleep`) | Frame 1 active, drift | `accent` @ 1.8s | OK (y>=280) |

## Asset & Audio Gaps
- Visual gaps: <none | list + 3-episode rule verdict>
- Audio/BGM brief: <Module BPM + tactile SFX needs>
```
