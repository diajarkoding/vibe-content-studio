# Lisensi aset

Catat tiap aset (Visual, BGM, SFX-Foley, Lottie, Hero, VO): sumber, URL, lisensi, dan bukti boleh untuk komersial.
Manifest aktif yang dibaca skill dan `explainer-engine/` ada di [catalog.json](catalog.json).

| Kategori | File | Sumber | Lisensi | Komersial? | Catatan |
| --- | --- | --- | --- | --- | --- |
| SFX-Foley | `assets/sfx/*.wav` (ping, tick, thud, whoosh) | Dibuat sendiri, disintesis dengan ffmpeg (`aevalsrc`/`anoisesrc`) | Milik sendiri | Ya | Placeholder sintetis; ganti/layer dengan Foley organik via `/audio-curation-anti-ai` |
| Visual | Ikon (`lucide-react`) | https://lucide.dev | ISC | Ya | Satu pustaka ikon untuk seluruh `primitives/registry.tsx` |
