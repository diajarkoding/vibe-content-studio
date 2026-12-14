# Scene Catalog & Safe Zone Reference

## Existing Remotion Scenes (`explainer-engine/src/schema/episode.ts`)

| Scene Type | When to Use | Props & Constraints |
| --- | --- | --- |
| `HookTitle` | Scene 1 (0-3s) | `vo`, `onScreen` (<=40 chars), `visual: { object, state? }`. Renders animated hero (`warung`) or icon card (`phone`, `lock`, `bell`, etc.) at `y >= 280`. |
| `FlowDiagram` | Step-by-step flow, naive failure (`tone: "error"`), or scale (`layout: "hub"`) | `vo`, `nodes[]`, `edges[[from,to]]`, `highlight?`, `nodeLabels?` (episode-specific labels), `onScreen?` (<=40), `packet: "data"|"money"`, `tone: "data"|"error"`, `layout: "chain"|"ring"|"hub"`. Diagram centered at `y ~790` (`y: 430-1120`); stable chip headline at `y ~282`. |
| `Analogy` | Side-by-side comparison (`left` vs `right`) | `vo`, `onScreen?` (<=40), `left: { object, label, note? }`, `right: { object, label, note? }`, `link` (<=12 chars, default `"="`). Notes <= 24 chars. |
| `OutroLoop` | Final scene | `vo`, `onScreen?` (<=40), `cta` (keep concise & direct, e.g. `"Tulis di komentar!"`). Hero header (`mode="hero"`) + poll/loop visual + CTA pill. Only place for sonic logo / channel branding. |

Shared optional props on all scenes: `ttsText?`, `variant?`, `background?` (`dots` | `batik-circuit` | `wayang-cyber` | `pegunungan-signal` | `kujang-bambu` | `ornamen-wireframe`), `sfx?`, `narratorCue?` (`hidden?`, `position?`, `moveTo?: { position, atRatio }`, `angle?`, `mood?`, `eyes?`, `glanceWindow?: [start, end]`, `iket?`, `bubble?`, `bubbleWindow?: [start, end]`).

## Strict Channel Safe Zone (`1080x1920`)
- Universal safe box (strictest intersection of TikTok + IG Reels + YT Shorts): **`x: 65-940`**, **`y: 270-1250`**.
- Headline top: **`y >= 280`** (never `< 270`, otherwise covered by IG Reels header). Stable chip at `y ~282` without mid-scene shrink layout shift (`Headline`, `mode="hero"` only for `OutroLoop`).
- Main visual (`VisualFrame`): **`y: 430-1120`, center `y ~790`**, `fit = min(1.3, 875 / native width)`. Visuals already 875 px wide are not scaled up (only centered).
- Captions (`Captions.tsx`): one line, <=3 words / 20 chars, bottom-aligned **`y: 1130-1245`** — keep all labels/cards above **`y = 1120`**.
- Right edge (`x > 940`; `x > 920` when `y >= 800`) & bottom (`y > 1250`): background/decoration only (platform buttons & description live there). Bottom gets a soft dark gradient (`y 1500-1920`), no text/diagram information.

## TalkingHead & Backdrop Defaults
- **Companion `<TalkingHead />` (`DynamicNarrator`)**: sits in the lower ambient band at `y = 1350`, `size = 164` (~105 px clear below caption), symmetric safe X anchors `left: 185`, `center: 420`, `right: 655` (101 px clear of `railRight = 920`). Driven by real 30 fps RMS envelopes (`vo/amplitude.json` from `ep:lipsync`) with dominant `front` eyes, clean skin eyelid blink (`#B67437`), and `Easing.inOut(Easing.cubic)` glide (supports mid-scene `moveTo`).
- **Backdrop (`<SundaBackdrop />`)**: Module 1 default is `ornamen-wireframe`, which renders a grid-free transparent RGBA overlay (`opacity: 0.92`) **in front of** the `#E6E2D8` dot-grid.

## 3-Episode Rule Decision Tree
1. Can the beat be expressed by existing `HookTitle` / `FlowDiagram` / `Analogy` / `OutroLoop`? -> **Reuse scene**.
2. Does it only need a new icon/object ID (`lucide-react`) or `nodeLabels` override? -> **Add 1 entry in `registry.tsx` + `assets/catalog.json`** (cheap, reusable).
3. Does it truly need a new custom animated React scene/primitive? -> **Check if >= 3 planned episodes need it.** If yes, log `[ASSET GAP: new scene/primitive]` for Stage 4 (`reusable-assets`). If no, adapt storyboard to existing scenes.
