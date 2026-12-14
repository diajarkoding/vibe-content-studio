import { LAYOUT_PROFILES } from "./layoutProfiles";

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

/**
 * Safe zone & peta zona default ("multi" — irisan teraman lintas platform).
 * Sumber utama seluruh 6 profil ada di src/theme/layoutProfiles.ts; ekspor ini dipertahankan
 * untuk kompatibilitas skrip/komponen lama.
 */
export const safeZone = LAYOUT_PROFILES.multi.safeZone;

export const zones = LAYOUT_PROFILES.multi.zones;

/** Pusat visual lama (sebelum zona stage / layoutProfiles) — dipakai menggeser visual MockupMotion ke centerX/centerY profil aktif. */
export const LEGACY_VISUAL_CENTER_X = 502;
export const LEGACY_VISUAL_CENTER_Y = 710;

export const motion = {
  transitionFrames: 9,
  /** jeda di akhir tiap scene setelah VO selesai */
  scenePaddingSec: 0.4,
} as const;
