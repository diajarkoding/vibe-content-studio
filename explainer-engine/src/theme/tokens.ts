/** Warna = makna. Dipakai ulang di semua episode; disinkronkan dengan brand/inti-brand.md. */
export const colors = {
  data: "#2F80ED", // biru = data
  user: "#F2994A", // oranye = pengguna
  error: "#EB5757", // merah = error
  good: "#22A06B", // hijau = benar/aman
  warn: "#F5A524", // kuning = hati-hati
  brand: "#3D7BFF", // identitas channel
  accent: "#FFC531", // highlight stabilo (hanya di belakang teks gelap)
  bg: "#0F172A",
  fg: "#F8FAFC",
  muted: "#94A3B8",
} as const;

export const font = {
  family: "system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif",
  weightBold: 800,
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
  subtitleY: { from: 1020, to: 1200 },
} as const;

export const motion = {
  transitionFrames: 9,
  /** jeda di akhir tiap scene setelah VO selesai */
  scenePaddingSec: 0.4,
} as const;
