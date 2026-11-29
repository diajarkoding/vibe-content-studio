# Anti-AI-Slop Sound Design Guide

## Why Generic Stock & Raw AI Audio Hurt Retention
- Viewers swipe past "startup pitch deck" ukulele/clapping music within 1.5 seconds because it signals an automated ad or template.
- Raw AI music generators often produce metallic high-frequency shimmer, awkward 4-bar loops, and muddy mid-ranges (1-4 kHz) that fight the narrator's voice.

## Practical Sourcing Workflow (Rp0 Commercial-Safe)
1. **Self-Recorded Tactile Foley (Best & 100% Owned)**:
   - Use phone voice memo or mic + Audacity/ffmpeg to record 10-second packs of: finger tap on wooden desk (`wood-tap`), crisp paper flick (`paper-whoosh`), mechanical keyboard click (`mech-click`), light switch (`switch-click`), glass clink (`glass-ding`), muffled palm drop (`desk-thud`).
   - High-pass at ~80 Hz (except thud), trim tight to transient start (0-5 ms attack), normalize to -6 dB peak, export 44.1 kHz WAV to `assets/sfx/`.
2. **Freesound.org (Filter: `CC0` license)**:
   - Search concrete physical sources (`"mechanical switch close"`, `"paper page flip"`, `"wood block soft"`, `"analog tape hiss"`) instead of `"UI whoosh"` or `"sci-fi beep"`.
3. **YouTube Audio Library / Indie Stems**:
   - Filter by mood/instrument (`Ambient`, `Minimal`, `Lo-fi Hip Hop`, `Synth`, `No Vocals`).
   - **Skip** anything tagged `Bright Corporate`, `Upbeat Acoustic`, or `Inspirational Whistle`.
   - For TikTok/IG Reels: when platform commercial sound library fits better, export a clean VO+SFX render or keep BGM subtle and replaceable.

## Micro-Layering Formula (Studio Feel)
- **Transition Whoosh**: low-pass noise sweep + crisp paper/cloth flutter (180-300 ms).
- **Important Reveal**: soft wood tick (0 ms) + warm glass/marimba chime (+20 ms).
- **Error / Naive Fail**: short descending pitch blip + muffled desk thud (no harsh cartoonish buzzer unless Modul 4/5 intentional).
- **EQ Carve for Indonesian VO**: apply `-2 to -3 dB` bell cut around `1.8-3.2 kHz` on BGM tracks so Indonesian narration stays crystal clear at low volume.
