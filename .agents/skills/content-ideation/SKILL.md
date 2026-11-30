---
name: content-ideation
description: >-
  Selects, scores, and validates faceless tech/gadget video ideas, maps each idea to
  a Brand Module (1-5), picks one everyday Indonesian analogy, and outputs a concise
  episode brief. Use when starting a new episode, picking from the idea bank, or validating angles.
---

# Content Ideation (Stage 1)

Produces a compact `explainer-engine/episodes/<dir>/brief.md` (<= 40 lines) without loading entire research banks into context.

## Token-Saving Lookup Rules
- **Do not read entire idea files.** Start by reading the active batch table in `research/roadmap-2026.md` (Single Source of Truth, Inti + Orbit 60/25/15), then use targeted search (`rg -n`) on `research/idea-bank.md` or `research/hp-gadget/` only for the chosen ID. Skip rows tagged `[MERGED -> <ID>]`, `[GLOBAL-ONLY]`, or `[BACKLOG-M5]`, and always apply the safe hook note on `[NEEDS-REFRAME]` rows.
- Read [idea-scoring.md](./references/idea-scoring.md) only if validating a brand-new topic outside the banks.
- Read **only the mapping table** in `brand/README.md` (lines 22-66) to assign Module 1-5.

## Steps
1. **Select or Frame Topic**: Pick an idea ID (e.g. `#11`, `HP-019`) or user topic. Define the **1 core question** it answers and target **1 primary emotion** (`Nostalgia` | `Kesal` | `Kaget` | `Penasaran`).
2. **Map Brand Module (1-5)**:
   - `1 Edukasi`: "Kok bisa begitu?" (cara kerja)
   - `2 Dokumenter`: "Bagaimana ceritanya dulu?" (sejarah/bisnis)
   - `3 Protektif`: "Apa yang harus kulakukan supaya aman?"
   - `4 Keputusan`: "Benar atau salah? Pilih yang mana?"
   - `5 Observasi`: "Ini aku banget" / vibe coding / BTS
3. **Choose Curiosity Gap & 1 Everyday Analogy**:
   - Pick 1 gap type: `Paradoks`, `Skala`, `Tersembunyi`, or `Ternyata`.
   - Lock **1 everyday Indonesian analogy** (warung, ojol, kurir, satpam, antrean bank, kulkas). Never mix two analogies in one short.
4. **Select Accent Preset & Target Audience**:
   - Primary audience: Awam (`S1`/`S2`) for reach; IT (`S3`) layer reserved for caption/pinned comment.
   - Set `accentPreset`: `id-natural` (default) | `sunda-priangan` | `jakarta-santai` | `jawa-halus` | `en-global`.
5. **List Fact-Check Requirements**: Note any numbers, dates, or technical claims that **must** have a verified URL before drafting `naskah.md`.
6. **Write Output**: Save `explainer-engine/episodes/<dir>/brief.md` using the schema below.

## Output Template (`brief.md`)
```markdown
# Brief · <epXXX> · <Topik Singkat>
- **Ide #:** <ID/custom> · **Modul Brand:** <1-5> · **Emosi:** <Nostalgia|Kesal|Kaget|Penasaran>
- **Segmen:** <S1|S2|S3> · **Platform Utama:** TikTok, IG Reels, YT Shorts
- **Accent Preset:** <id-natural|sunda-priangan|...> · **Durasi Target:** <45-75 dtk>
- **Information Gap:** <Paradoks|Skala|Tersembunyi|Ternyata>
- **Analogi Utama (1 saja):** <Benda keseharian Indonesia> = <Konsep teknis>
- **Jargon Terlarang di Hook:** <Daftar istilah teknis yang ditunda sampai setelah analogi>
- **Wajib Cek Fakta (sebelum naskah):**
  - [ ] <Klaim/angka yang butuh sumber resmi>
```

## Validation
Confirm `brief.md` has exactly 1 Brand Module, 1 everyday analogy, an explicit `accentPreset`, and zero unverified numbers presented as final facts.
