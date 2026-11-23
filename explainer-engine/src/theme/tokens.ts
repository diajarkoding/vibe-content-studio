/** Warna = makna. Dipakai ulang di semua episode. */
export const colors = {
  data: "#2F80ED", // biru = data
  user: "#F2994A", // oranye = pengguna
  error: "#EB5757", // merah = error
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

/** Safe zone 9:16 (1080×1920): teks penting di tengah ± 900×1400. */
export const safeZone = {
  width: 900,
  height: 1400,
  subtitleY: { from: 1050, to: 1200 },
} as const;

export const motion = {
  transitionFrames: 8,
  /** jeda di akhir tiap scene setelah VO selesai */
  scenePaddingSec: 0.4,
} as const;
