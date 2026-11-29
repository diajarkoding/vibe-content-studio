/** Warna = makna. Clean Editorial Tech (Modul 1 Edukasi) disinkronkan dengan brand/inti-brand.md. */
export const colors = {
  // Latar & tinta editorial hangat
  bg: "#F6F4EF",
  dot: "#E6E2D8",
  surface: "#FFFFFF",
  surfaceAlt: "#ECEAE3",
  fg: "#14171F",
  muted: "#5B6270",

  // Semantik komponen & status
  data: "#2E90FA", // biru es = data / freeze / sistem
  freeze: "#2E90FA",
  user: "#FF8A3D", // oranye = RAM / meja kerja / pengguna
  ram: "#FF8A3D",
  cpu: "#7C5CFF", // ungu = CPU / prosesor
  error: "#E5484D", // merah = boros / danger / error
  good: "#22A06B", // hijau = baterai sehat / otomatis / aman
  warn: "#F5A524", // kuning = hati-hati
  brand: "#3D7BFF", // identitas channel
  accent: "#FFC531", // highlight stabilo (hanya di belakang teks gelap)
} as const;

export const font = {
  family: "'Plus Jakarta Sans', system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
  weightBold: 800,
  weightSemi: 700,
} as const;

export const springs = {
  snappy: { damping: 18, stiffness: 220, mass: 0.8 },
  bouncy: { damping: 12, stiffness: 180, mass: 0.9 },
  freeze: { damping: 26, stiffness: 120, mass: 1.2 },
} as const;

export const video = {
  fps: 30,
  portrait: { width: 1080, height: 1920 },
  landscape: { width: 1920, height: 1080 },
} as const;

/** Safe zone ketat 9:16 (brand/inti-brand.md): x 65-940 (lebar 875), y 270-1250. */
export const safeZone = {
  left: 65,
  right: 940,
  top: 270,
  bottom: 1250,
  width: 875,
  height: 980,
  /** paruh bawah (y >= railFromY) menjauh dari rel ikon like/comment di kanan */
  railFromY: 800,
  railRight: 920,
} as const;

/**
 * Peta zona layar 9:16 (brand/inti-brand.md → "Pemetaan zona"). Satu sumber untuk semua scene:
 *  - headline: hero besar ±1,5 dtk lalu mengecil jadi chip, sehingga ruangnya kembali ke visual.
 *  - stage: area visual utama; pusat visual di stage.centerY (sedikit di atas tengah).
 *  - caption: satu baris, bawah-rata ke batas safe zone (y 1250) supaya dekat dengan visual
 *    tetapi tidak menyentuh UI deskripsi/username Reels (y > 1250).
 *  - ambient: y >= 1250 hanya latar + gradien gelap halus, tanpa informasi.
 */
export const zones = {
  headline: { hero: { top: 280, size: 76 }, chip: { top: 282, size: 40 }, heroSec: 1.5, morphSec: 0.4 },
  stage: { from: 430, to: 1120, centerX: 502, centerY: 790 },
  caption: { from: 1130, to: 1245, fontSize: 56, maxWords: 3, maxChars: 20, gapMs: 150, holdMs: 220 },
  ambient: { from: 1250, gradientFrom: 1500, gradientMaxAlpha: 0.25 },
} as const;

/** Pusat visual lama (sebelum zona stage) — dipakai untuk menggeser visual MockupMotion ke centerY baru. */
export const LEGACY_VISUAL_CENTER_Y = 710;

export const motion = {
  transitionFrames: 9,
  /** jeda di akhir tiap scene setelah VO selesai */
  scenePaddingSec: 0.4,
} as const;
