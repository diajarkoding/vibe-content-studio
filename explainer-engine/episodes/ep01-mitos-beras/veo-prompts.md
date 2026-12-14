# Panduan & Prompt Veo — Adegan Animasi Mang Asep (`ep01-mitos-beras`)

Dokumen ini berisi **4 pasangan Keyframe 9:16 + Prompt Veo** siap *copy-paste* untuk menghasilkan animasi 2D karakter **Mang Asep** (gaya selaras dengan `storyboard.jpeg` & referensi `assets/video/mang-ujang-meledak.mp4`) lalu digabungkan secara *full-screen* (`layoutProfile: "full"`, `1080×1920`) di `explainer-engine`.

---

## Pengaturan Wajib di Veo (Image-to-Video)

- **Mode:** Image-to-Video (unggah gambar *keyframe* dari folder `explainer-engine/episodes/ep01-mitos-beras/clips/`)
- **Aspect Ratio:** `9:16` (Portrait Full Screen)
- **Audio / Dialog di Veo:** **Matikan / tanpa dialog ucapan** (`no dialogue`, `no speech`, `no text overlay`) — audio final video ini memakai VO `vo-puck.wav` + BGM 118 BPM + Foley di `explainer-engine`.
- **Durasi Klip Target:** 6–8 detik per klip (otomatis disinkronkan oleh `VideoClipScene` di `Episode.tsx` mengikuti durasi VO masing-masing scene).

---

## Daftar Klip & Prompt Siap Paste

### 1. Scene 01 — HP Jatuh ke Bak Mandi & Kubur di Karung Beras (`5,79 dtk` VO)
- **Gambar Referensi (Upload ke Veo):** `clips/keyframe-01-bak-mandi.png`
- **Simpan Hasil Render Sebagai:** `explainer-engine/episodes/ep01-mitos-beras/clips/clip-01-bak-mandi.mp4`
- **Prompt Veo:**
```text
Smooth 2D anime-cartoon animation continuing from the reference frame, 9:16 vertical full-screen. Mang Asep gasps in sudden panic with exaggerated cartoon eyes as his black smartphone plunges into the blue-and-white tiled bathroom water tub, sending bright water splashes upward. He immediately lunges out of the bathroom doorway toward the kitchen, grabs the wet phone, and frantically buries it deep inside the brown woven burlap rice sack. Fast expressive comedic timing, crisp dark ink outlines, vibrant warm 2D lighting, dynamic camera follow, zero text, zero speech, zero subtitles, zero watermarks.
```

---

### 2. Scene 02 (Bagian A) — Time-Lapse Seharian Sawah, Kerbau & Pos Ronda (`0,0–6,0 dtk` dari `11,94 dtk` VO)
- **Gambar Referensi (Upload ke Veo):** `clips/keyframe-02a-timelapse.png`
- **Simpan Hasil Render Sebagai:** `explainer-engine/episodes/ep01-mitos-beras/clips/clip-02a-timelapse-aktivitas.mp4`
- **Prompt Veo:**
```text
Smooth upbeat 2D cartoon time-lapse montage starting from the reference frame, 9:16 vertical full-screen. Mang Asep cheerfully guides the grey water buffalo plowing the muddy green rice terrace under bright afternoon sun, then the lighting smoothly transitions through sunset into warm night lantern glow as he hangs out chatting relaxedly on the bamboo village watch hut (pos ronda) before yawning sleepily as fireflies drift. Fast brisk time-lapse rhythm, clouds racing across the sky, crisp 2D ink lines, warm cinematic colors, zero text, zero speech, zero subtitles, zero watermarks.
```

---

### 3. Scene 02 (Bagian B) — Bangun Pagi, Layar Kedip & Mati Total (`6,0–11,94 dtk` dari `11,94 dtk` VO)
- **Gambar Referensi (Upload ke Veo):** `clips/keyframe-02b-mati-total.png`
- **Simpan Hasil Render Sebagai:** `explainer-engine/episodes/ep01-mitos-beras/clips/clip-02b-bangun-mati-total.mp4`
- **Prompt Veo:**
```text
Smooth 2D cartoon animation starting from the reference frame, 9:16 vertical full-screen. Warm golden morning sunlight glows through the wooden bedroom window. Mang Asep wakes up smiling eagerly, wipes stray rice grains off his smartphone pulled from the brown burlap rice sack beside his woven mat, and presses the side power button. The smartphone screen flickers bright white once, snaps black, and flashes a glowing red skull danger icon as Mang Asep freezes with wide-eyed comic shock. Subtle quick camera punch-in toward the dead phone screen, crisp 2D ink outlines, zero text words, zero speech, zero subtitles, zero watermarks.
```

---

### 4. Scene 08 (Penutup) — Rebutan Karung Beras Sama Si Ambu & Kipas Angin (`11,33 dtk` VO)
- **Gambar Referensi (Upload ke Veo):** `clips/keyframe-08-rebutan-beras.png`
- **Simpan Hasil Render Sebagai:** `explainer-engine/episodes/ep01-mitos-beras/clips/clip-08-rebutan-beras.mp4`
- **Prompt Veo:**
```text
Smooth playful 2D cartoon animation starting from the reference frame, 9:16 vertical full-screen. Inside the cozy Indonesian kitchen, Mang Asep and his mother Si Ambu (wearing a cream hijab and holding a white rice scoop) playfully tug back and forth on the brown burlap rice sack with exaggerated cheerful expressions. Mang Asep then laughs sheepishly, lets go of the sack, gives a friendly thumbs-up, and points toward the smartphone drying safely in the breeze of the small blue desk fan on the wooden table. Warm cozy kitchen lighting, lively expressive motion, zero text, zero speech, zero subtitles, zero watermarks.
```

---

## Cara Memasang Hasil Render Veo ke `episode.json`

Setelah keempat file `.mp4` disimpan ke folder `explainer-engine/episodes/ep01-mitos-beras/clips/`:

1. Tambahkan properti `"videoClips"` ke Scene 01, Scene 02, dan Scene 08 di `explainer-engine/episodes/ep01-mitos-beras/episode.json`:
   - **Scene 01 (`HookTitle`):**
     ```json
     "videoClips": ["clips/clip-01-bak-mandi.mp4"]
     ```
   - **Scene 02 (`FlowDiagram`):**
     ```json
     "videoClips": [
       "clips/clip-02a-timelapse-aktivitas.mp4",
       "clips/clip-02b-bangun-mati-total.mp4"
     ]
     ```
   - **Scene 08 (`OutroLoop`):**
     ```json
     "videoClips": ["clips/clip-08-rebutan-beras.mp4"]
     ```
2. Validasi dan render full layar (`--profile full`):
   ```bash
   cd explainer-engine
   npm run ep:json -- ep01-mitos-beras --validate
   npm run ep:render -- ep01-mitos-beras --format 9x16 --profile full
   ```
   Output final akan tersimpan di `explainer-engine/out/ep01-mitos-beras/ep01-mitos-beras-9x16-full.mp4` (VO `vo-puck.wav`, BGM 118 BPM, Foley, `<TalkingHead />`, dan `captions.json` otomatis terpasang penuh di atas klip animasi).
