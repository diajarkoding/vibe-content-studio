# explainer-engine

Engine Remotion untuk video explainer teknologi (9:16). Lihat `AGENTS.md` untuk aturan & perintah.

## Setup (sudah dilakukan di mesin ini)
- Homebrew: `cmake` (build whisper.cpp), `audacity` (rekam/edit VO), `ffmpeg` (sudah ada)
- `npm install` → Remotion 4.0.546 (+ zod 4.6.7 sesuai pin Remotion)
- `npm run whisper:install` → whisper.cpp 1.5.5 + model `medium` di `whisper.cpp/` (gitignored)
- Skill agent: `npx skills add https://github.com/remotion-dev/skills --skill remotion-best-practices`

## Opsional / manual
- **Draw Things** (App Store) untuk hero shot AI lokal — tidak diinstal otomatis.
- **Chirp 3: HD:** set `GOOGLE_TTS_API_KEY` dan implementasikan REST di `scripts/ep-vo.ts` (stub sekarang).
- Ollama sengaja **tidak** dipasang.

## Pilih model LLM (naskah → episode.json)
```
npm run ep:json -- <dir>                              # default: opencode
LLM_PROVIDER=claude npm run ep:json -- <dir>          # claude -p
npm run ep:json -- <dir> --provider codex --model <id>
npm run ep:json -- <dir> --provider opencode,claude   # fallback berurutan
LLM_PROVIDER=custom LLM_CMD="gemini -p" npm run ep:json -- <dir>
npm run ep:json -- <dir> --provider antigravity       # handoff: prompt → file + clipboard
```
Antigravity hanya punya CLI peluncur IDE (tidak mengembalikan teks), jadi dipakai lewat handoff: jalankan agent di IDE dengan file prompt, lalu `npm run ep:json -- <dir> --validate`. Handoff menimpa clipboard.
Provider yang belum login / modelnya ditolak langsung dilewati ke provider berikutnya; tiap CLI harus sudah dikonfigurasi sendiri (mis. `~/.codex/config.toml`).

## Smoke test
```
npm run ep:vo -- _template && npm run ep:render -- _template   # → out/smoke-9x16.mp4
```
Catatan: `Config.setPublicDir("episodes")` membuat setiap render menyalin seluruh `episodes/` ke bundle; jika folder membengkak, ganti ke `--public-dir episodes/<dir>` per render.
