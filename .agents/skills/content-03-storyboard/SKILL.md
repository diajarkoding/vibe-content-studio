---
name: content-03-storyboard
description: >-
  Translates a validated Indonesian script into a deterministic motion storyboard with
  visual asset IDs from assets/catalog.json, camera rules, strict social safe-zone checks,
  audio cue slots, and 3-episode rule gap checks before touching JSON or code. Use after naskah.md is ready.
---

# Motion Storyboard (Stage 3)

Bridges `naskah.md` and `episode.json` so AI never hallucinates non-existent visual props, breaks safe zones, or creates bloated React components prematurely.

## Dependent Skills
- **Mandatory:** `/humanizer` ([humanizer](../humanizer/SKILL.md), Embedded Mode) — polish `onScreen` headlines, `bubble` text, and prose notes in `storyboard.md` without altering catalog IDs or zone bounds.

## Inputs
- `explainer-engine/episodes/<dir>/naskah.md`
- `explainer-engine/episodes/<dir>/brief.md` (for `Modul Brand 1-5` and `Layout Profile`)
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
   - **Background & TalkingHead Choreography**: pick `background` from `assets/catalog.json` (`backgrounds[]`; Module 1 default: `ornamen-wireframe`, RGBA overlay rendered in front of dot-grid). Plan contextual `narratorCue` (`position: left|center|right`, symmetric X & `y` resolved automatically by active `Layout Profile` in `layoutProfiles.ts`): use optional mid-scene `moveTo: { position, atRatio }` when two-card focus shifts, hold calmly (`center`) on dense multi-step diagrams, and keep `glanceWindow` + `bubbleWindow` brief on punchlines only. For `ig-reels` / `fb-reels`, prefer `center` or `right` over `left` so username/description text stays clear.
3. **Layout Profile & Safe Zone Check (`1080x1920`)**:
   - Read `Layout Profile` from `brief.md` (`multi` [default] | `full` | `ig-reels` | `fb-reels` | `tiktok` | `yt-shorts`) and validate against that profile in `explainer-engine/src/theme/layoutProfiles.ts` ([inti-brand.md](../../../brand/inti-brand.md#3-mode-layout-layoutprofile)):
     - **`multi` (default — top & bottom safe zones only, horizontally centered)**: `x: 60-1020` (width `960`, 60 px symmetrical breathing margin), `y: 270-1250`, no side/right-rail cut-in, headline chip `y ~282`, stage `y: 430-1120` (`center 540, 790`), caption `y: 1130-1245`, `TalkingHead y = 1350`.
     - **`full` (no social safe zone)**: `x: 48-1032` (width `984`), `y: 80-1840`, stage `y: 260-1480` (`center 540, 870`, `stageScaleBoost: 1.12`), headline `y: 100-240`, caption `y: 1510-1640`, no bottom dark gradient, `TalkingHead y = 1680`.
     - **Single-platform (`ig-reels` | `fb-reels` | `tiktok` | `yt-shorts`)**: top/bottom bounds per platform with symmetrical `x: 60-1020` (`centerX: 540`) verified via `layoutProfiles.ts` (`useLayoutProfile()`).
   - Keep headline as a stable chip without mid-scene shrink layout shift (`mode="hero"` only on `OutroLoop`) and caption as one line (`<= 3 words / 20 chars`).
   - Plan the visual hierarchy: the correct / recommended option must be the sharpest and largest; wrong options or exceptions are dimmer. Never leave a large near-empty panel, and allocate ~60-75% of primary cards to concrete visuals (evidence screenshots, object illustrations, or data charts) rather than text-only icon boxes. Keep micro labels `>= 22-26 px`, never place yellow text on plain white, and keep visual states 100% synced to VO numbers/events.
   - Reveal order: a label must not appear on screen before the VO explains it (e.g. no `(RAM)` on the analogy before the "meja = RAM" line).
   - One name per thing: on-screen label, `vo`, and `episode.json` must use the same term (not "gudang arsip" vs "gudang berkas").
   - Examples must survive an expert comment: no app that is a known exception (e.g. Maps/navigation keeps running in background) as the "frozen" example; no over-precise numbers (use relative bars instead of `CPU 95%`); avoid jargon for S1/S2 viewers (`cold start` -> "mulai dari nol").
   - Add a beat map: key words (from `captions.json`) -> visual events (e.g. "buang" -> cards fly out one by one). A scene with only 2-3 events over 10s needs more beats.
4. **Assign Audio Cue Slots**:
   - Mark exact visual triggers (`element_appear`, `packet_arrive`, `error_strike`, `punchline`) and choose **organic/tactile Foley categories** (not generic beep).
   - Enforce **Maks. SFX Humor** from `brand/README.md`: Modul 1 (`<=2`), Modul 2 (`1-2`), Modul 3 (`<=1`), Modul 4 (`<=3`), Modul 5 (`4-5`).
5. **Asset, Illustration & Evidence Gap Audit (3-Episode Rule)**:
   - Flag missing concrete object art as **`[ILLUSTRATION GAP: <object & editorial framing description>]`** and missing real citations/screenshots as **`[EVIDENCE GAP: <URL + exact section/chart to capture>]`** so Stage 4 (`/content-04-assets`) generates and captures them instead of falling back to plain icon boxes.
   - Mark generic reusable system primitives/icons as `[ASSET GAP: <description>]`.
   - Before proposing any new TSX **scene type** (`src/scenes/`), check whether **>= 3 episodes** require that same scene schema. Note: the 3-episode rule never blocks generating editorial object illustrations or capturing episode evidence screenshots.
6. **Run `/humanizer` on Screen Copy & Write BOTH `storyboard.md` AND `storyboard.jpeg`**:
   - Apply [humanizer](../humanizer/SKILL.md) (Embedded Mode) to human-facing text (`onScreen` headlines, `bubble` text, and prose notes) so wording feels natural without altering catalog asset IDs, scene types, `nodeLabels` term consistency, or zone bounds. Output `explainer-engine/episodes/<dir>/storyboard.md` ready for 1:1 translation into `episode.json`.
   - **Mandatory Visual Storyboard Sheet (`explainer-engine/episodes/<dir>/storyboard.jpeg`):** Always generate (or update) a high-resolution 16:9 visual storyboard sheet alongside `storyboard.md` via `image-generator` (matching every scene's visual composition, keyframe callouts, audio cue tags, and VO summary). **Always** pass workspace-relative `assets/hero/talking-head-sunda/sunda-idle.png` (Sunda batik *iket* narrator) and the chosen `assets/backgrounds/sunda-tech/` asset (`bg-05-ornamen-wireframe.png` default for Modul 1/4) as visual references so the narrator character and background ornaments match the channel's canonical Remotion assets. Inspect the generated image with `read_file` before moving to Stage 4.

## Output Template (`storyboard.md`)
```markdown
# Storyboard · <epXXX> · Modul <1-5> · Profile `<multi|full|ig-reels|fb-reels|tiktok|yt-shorts>`

| # | Scene Type | onScreen (<=40) | Visual / Nodes / Analogy (from catalog) | Camera & Beat (keyword -> event) | Narrator & BG | Audio Cue Slot | Zone (chip, stage y, caption) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | HookTitle | ... | object: `phone` (state: `sleep`) | Frame 1 active, drift | `center`, `ornamen-wireframe` | `accent` @ 1.8s | OK (y>=280) |

## Asset, Illustration & Evidence Gaps
- Illustration gaps: <none | [ILLUSTRATION GAP: ...]>
- Evidence gaps: <none | [EVIDENCE GAP: ...]>
- Engine/scene gaps: <none | list + 3-episode rule verdict>
- Audio/BGM brief: <Module BPM + tactile SFX needs>
```
