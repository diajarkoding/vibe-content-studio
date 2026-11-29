# Scene Catalog & Safe Zone Reference

## Existing Remotion Scenes (`explainer-engine/src/schema/episode.ts`)

| Scene Type | When to Use | Props & Constraints |
| --- | --- | --- |
| `HookTitle` | Scene 1 (0-3s) | `vo`, `onScreen` (<=40 chars), `visual: { object, state? }`. Renders animated hero (`warung`) or icon card (`phone`, `lock`, `bell`, etc.) at `y >= 280`. |
| `FlowDiagram` | Step-by-step flow, naive failure (`tone: "error"`), or scale (`layout: "hub"`) | `vo`, `nodes[]`, `edges[[from,to]]`, `highlight?`, `nodeLabels?` (episode-specific labels), `onScreen?` (<=40), `packet: "data"|"money"`, `tone: "data"|"error"`, `layout: "chain"|"ring"|"hub"`. Diagram stays in `y: 420-980` above subtitles. |
| `Analogy` | Side-by-side comparison (`left` vs `right`) | `vo`, `left: { object, label, note? }`, `right: { object, label, note? }`, `link` (<=12 chars, default `"="`). Notes <= 24 chars. |
| `OutroLoop` | Final scene | `vo`, `cta`. Repeats opening `episode.title` + loop icon + CTA pill. Only place for sonic logo / channel branding. |

## Strict Channel Safe Zone (`1080x1920`)
- Universal safe box (strictest intersection of TikTok + IG Reels + YT Shorts): **`x: 65-940`**, **`y: 270-1250`**.
- Headline top: **`y >= 280`** (never `< 270`, otherwise covered by IG Reels header).
- Subtitles (`Captions.tsx`): **`y: 1020-1200`** — keep all interactive diagram labels/cards above **`y = 980`**.
- Right edge (`x > 940`) & bottom (`y > 1250`): background/decoration only (platform buttons & description live there).

## 3-Episode Rule Decision Tree
1. Can the beat be expressed by existing `HookTitle` / `FlowDiagram` / `Analogy` / `OutroLoop`? -> **Reuse scene**.
2. Does it only need a new icon/object ID (`lucide-react`) or `nodeLabels` override? -> **Add 1 entry in `registry.tsx` + `assets/catalog.json`** (cheap, reusable).
3. Does it truly need a new custom animated React scene/primitive? -> **Check if >= 3 planned episodes need it.** If yes, log `[ASSET GAP: new scene/primitive]` for Stage 4 (`reusable-assets`). If no, adapt storyboard to existing scenes.
