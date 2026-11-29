# Reusable Asset & WCAG Design Reference

## WCAG 2.2 Contrast Rules (`brand/inti-brand.md`)
- Small text / `<SourceTag>`: **>= 4.5:1** contrast ratio against background.
- Large text (>= 56 px bold) and icons: **>= 3.0:1** contrast ratio.
- **Never** use yellow `accent` (`#FFC531`) as text color on light `paper` (`#F7F8FA`) — ratio is only 1.5:1. Use `accent` strictly as highlight behind dark `ink` (`#0E1220`, 11.8:1).
- Use `ink` (`#0E1220`) for small labels on `good` (`#22A06B`, 5.6:1) and `bad` (`#E5484D`, 4.8:1).

## Module Visual Overrides Summary
| Module | Background | Corner Radius | Special Visual Rule |
| --- | --- | --- | --- |
| 1 Edukasi | `#F7F8FA` / `#E9EEFF` (or dark engine theme when consistent) | 24-32 px | Soft 1-layer shadow, zero texture |
| 2 Dokumenter | `#EFE6D6` warm paper | 4 px | Paper grain + polaroid frames, archival red `#B23A2E` |
| 3 Protektif | `#111418` -> light | 8-12 px | ISO sign shapes, `#F5A524` warn, high clarity |
| 4 Keputusan | `#F2F3F5` neutral | 20 px | Split cards + comparison bars |
| 5 Observasi/BTS | `#0D1117` editor dark | 12-16 px | App/terminal window chrome, lime + purple |

## Naming Convention for `assets/`
- Primitives/Objects: kebab-case generic nouns (`merchant-phone`, `cell-tower`, `lock-closed`, `bank-queue`).
- Hero shots: `hero-<slug>.png` + `hero-<slug>.meta.md` (prompt, seed, model, date).
- Lottie: `<slug>.json` (verify commercial license & light file size before bundling).
