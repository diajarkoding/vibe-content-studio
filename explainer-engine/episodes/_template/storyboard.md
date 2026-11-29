# Storyboard · _template · Modul 1 (Edukasi)

| # | Scene Type | onScreen (<=40) | Visual / Nodes / Analogy (`assets/catalog.json`) | Camera & Beat | Audio Cue Slot | Safe Zone |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | HookTitle | `Kok pesanmu tetap sampai?` | object: `phone`, state: `sleep` | Frame 1 active, drift | `accent` @ ~55% (`ping`) | OK (y>=280) |
| 02 | FlowDiagram | — | nodes: `["phone-a","server","phone-b"]`, highlight: `server`, nodeLabels: `{"phone-b":"HP teman"}` | Packet chain | `pop` per arrival + `accent` | OK (y 470-970) |
| 03 | Analogy | — | left: `server` ("Server"), right: `guard` ("Satpam") | Side-by-side spring | `transition` @ 0.2s + `pop` @ 0.45 | OK (y 520-920) |
| 04 | OutroLoop | `Kok pesanmu tetap sampai?` | cta: `"Berikutnya: arti centang biru"` | Loop spin + CTA pill | — | OK (y>=280) |

## Asset & Audio Gaps
- Visual gaps: none (semua object tersedia di `assets/catalog.json`).
- Audio/BGM brief: Modul 1 (lo-fi/minimal electronic cerah 90-110 BPM), ganti placeholder SFX sintetis sebelum publish.
