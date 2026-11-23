import { z } from "zod";

/**
 * Kontrak antara AI dan engine. Dipakai 3x:
 * 1) JSON Schema untuk prompt (z.toJSONSchema), 2) validasi output AI, 3) props Remotion.
 * Tipe scene baru ditambah hanya setelah 3 episode membutuhkannya (aturan "3 episode").
 */
export const VisualRef = z.object({
  object: z.string(),
  state: z.string().optional(),
});

const Labeled = z.object({
  object: z.string(),
  label: z.string(),
  /** keterangan kecil di bawah label, mis. "Sekarang" / "Biasanya besok" */
  note: z.string().max(24).optional(),
});

export const Scene = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("HookTitle"),
    vo: z.string(),
    onScreen: z.string().max(40),
    visual: VisualRef,
  }),
  z.object({
    type: z.literal("FlowDiagram"),
    vo: z.string(),
    nodes: z.array(z.string()).min(2),
    edges: z.array(z.tuple([z.string(), z.string()])),
    highlight: z.string().optional(),
    /** teks besar di atas diagram (terbaca tanpa suara) */
    onScreen: z.string().max(40).optional(),
    /** isi paket yang berjalan di garis: data (surat/notifikasi, biru) atau money (uang, oranye, lebih lambat) */
    packet: z.enum(["data", "money"]).default("data"),
    /** error = garis merah (solusi naif yang gagal) */
    tone: z.enum(["data", "error"]).default("data"),
    /** chain = berurutan, ring = melingkar, hub = node pertama di tengah */
    layout: z.enum(["chain", "ring", "hub"]).default("chain"),
  }),
  z.object({
    type: z.literal("Analogy"),
    vo: z.string(),
    left: Labeled,
    right: Labeled,
    /** penghubung di antara dua benda (default "=") */
    link: z.string().max(12).default("="),
  }),
  z.object({
    type: z.literal("OutroLoop"),
    vo: z.string(),
    cta: z.string(),
  }),
]);
export type Scene = z.infer<typeof Scene>;

export const Voice = z.object({
  engine: z.enum(["say", "chirp3-hd", "file"]),
  lang: z.string().default("id-ID"),
});

export const Episode = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/i, "hanya huruf, angka, dash"),
  title: z.string(),
  voice: Voice,
  /** file musik latar relatif terhadap folder episode (opsional) */
  music: z.string().optional(),
  scenes: z.array(Scene).min(4).max(14),
});
export type Episode = z.infer<typeof Episode>;
