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

/** Cue SFX per scene (diisi dari storyboard / audio curation; relatif terhadap _shared/ atau folder episode). */
export const SfxCue = z.object({
  file: z.string(),
  /** detik sejak awal scene (opsional; alternatif dari atRatio) */
  atSec: z.number().min(0).optional(),
  /** posisi proporsional 0..1 terhadap durasi scene (default 0.1) */
  atRatio: z.number().min(0).max(1).optional(),
  volume: z.number().min(0).max(1).default(0.5),
});
export type SfxCue = z.infer<typeof SfxCue>;

const sceneCommon = {
  /** Teks ejaan baku bersih untuk subtitle/caption (tanpa tag TTS atau elipsis aksen). */
  vo: z.string(),
  /** Teks opsional khusus TTS (jeda, koma ritmis, aksen, audio tag) agar tidak membocori caption. */
  ttsText: z.string().optional(),
  /** Cue SFX/Foley spesifik scene. Bila diisi, menggantikan SFX placeholder bawaan scene. */
  sfx: z.array(SfxCue).optional(),
};

export const Scene = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("HookTitle"),
    ...sceneCommon,
    onScreen: z.string().max(40),
    visual: VisualRef,
  }),
  z.object({
    type: z.literal("FlowDiagram"),
    ...sceneCommon,
    nodes: z.array(z.string()).min(2),
    edges: z.array(z.tuple([z.string(), z.string()])),
    highlight: z.string().optional(),
    /** Override label node per episode agar registry tetap generik & reusable. */
    nodeLabels: z.record(z.string(), z.string()).optional(),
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
    ...sceneCommon,
    left: Labeled,
    right: Labeled,
    /** penghubung di antara dua benda (default "=") */
    link: z.string().max(12).default("="),
  }),
  z.object({
    type: z.literal("OutroLoop"),
    ...sceneCommon,
    cta: z.string(),
  }),
]);
export type Scene = z.infer<typeof Scene>;

export const Voice = z.object({
  engine: z.enum(["say", "chirp3-hd", "elevenlabs", "gemini-tts", "file"]),
  lang: z.string().default("id-ID"),
});

export const BrandModule = z.enum(["edukasi", "dokumenter", "protektif", "keputusan", "observasi"]);
export type BrandModule = z.infer<typeof BrandModule>;

export const Episode = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/i, "hanya huruf, angka, dash"),
  title: z.string(),
  module: BrandModule.default("edukasi"),
  voice: Voice,
  /** file musik latar relatif terhadap folder episode atau _shared/music/... (opsional) */
  music: z.string().optional(),
  /** level dasar BGM (default 0.11, otomatis di-duck saat VO aktif) */
  musicVolume: z.number().min(0).max(1).optional(),
  scenes: z.array(Scene).min(4).max(14),
});
export type Episode = z.infer<typeof Episode>;
