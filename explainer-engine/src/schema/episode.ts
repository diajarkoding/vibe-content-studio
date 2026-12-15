import { z } from "zod";
import { LAYOUT_PROFILE_IDS } from "../theme/layoutProfiles";

export const LayoutProfileId = z.enum(LAYOUT_PROFILE_IDS);
export type LayoutProfileId = z.infer<typeof LayoutProfileId>;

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

export const NarratorPosition = z.enum(["left", "center", "right"]);
export type NarratorPosition = z.infer<typeof NarratorPosition>;

export const NarratorAngle = z.enum(["front", "tilt-left", "tilt-right", "peek-left", "peek-right"]);
export type NarratorAngle = z.infer<typeof NarratorAngle>;

export const NarratorMood = z.enum([
  "curious",
  "relatable",
  "calm",
  "funny",
  "serious",
  "helpful",
  "playful",
]);
export type NarratorMood = z.infer<typeof NarratorMood>;

/** Koreografi narator per scene (opsional, backward-compatible). */
export const NarratorCue = z.object({
  /** Sembunyikan avatar pada scene ini bila fokus 100% ke diagram. */
  hidden: z.boolean().optional(),
  position: NarratorPosition.optional(),
  /** Perpindahan posisi opsional di tengah scene mengikuti pergeseran fokus visual (mis. kartu kiri -> kanan). */
  moveTo: z
    .object({
      position: NarratorPosition,
      atRatio: z.number().min(0.05).max(0.95),
    })
    .optional(),
  angle: NarratorAngle.optional(),
  mood: NarratorMood.optional(),
  eyes: z.enum(["front", "side"]).optional(),
  /** Jendela rasio [mulai, selesai] (0..1) untuk lirikan singkat ke samping lalu kembali front. */
  glanceWindow: z.tuple([z.number().min(0).max(1), z.number().min(0).max(1)]).optional(),
  iket: z.enum(["samping", "simpul", "lilit"]).optional(),
  bubble: z.string().max(24).optional(),
  /** Jendela rasio [mulai, selesai] (0..1) kapan balon reaksi muncul singkat lalu hilang. */
  bubbleWindow: z.tuple([z.number().min(0).max(1), z.number().min(0).max(1)]).optional(),
});
export type NarratorCue = z.infer<typeof NarratorCue>;

export const BackdropVariant = z.enum([
  "dots",
  "batik-circuit",
  "wayang-cyber",
  "pegunungan-signal",
  "kujang-bambu",
  "ornamen-wireframe",
]);
export type BackdropVariant = z.infer<typeof BackdropVariant>;

const sceneCommon = {
  /** Teks ejaan rapi bersih untuk subtitle/caption (tanpa tag TTS atau elipsis aksen). */
  vo: z.string(),
  /** Teks opsional khusus TTS (jeda, koma ritmis, aksen, audio tag) agar tidak membocori caption. */
  ttsText: z.string().optional(),
  /** Varian visual mockup-motion opsional (backward-compatible). */
  variant: z.string().optional(),
  /** Override background Sunda-Tech per scene (opsional). */
  background: BackdropVariant.optional(),
  /** Batas timestamp opsional (ms) dari captions.json untuk sinkronisasi storyboard. */
  startMs: z.number().min(0).optional(),
  endMs: z.number().min(0).optional(),
  /** Koreografi talking head per scene (posisi kiri/tengah/kanan, angle, mood, bubble). */
  narratorCue: NarratorCue.optional(),
  /** Cue SFX/Foley spesifik scene. Bila diisi, menggantikan SFX placeholder bawaan scene. */
  sfx: z.array(SfxCue).optional(),
  /** Klip video animasi full-bleed opsional (path relatif folder episode, mis. clips/clip-01.mp4). */
  videoClips: z.array(z.string()).optional(),
  /** Rangkaian slide ilustrasi 2.5D prosedural (Ken Burns + partikel + scrim + efek flash/shake). */
  storySlides: z
    .array(
      z
        .object({
          file: z.string().optional(),
          procedural: z.string().optional(),
          weight: z.number().min(0.1).max(10).default(1),
          motion: z
            .enum(["zoom-in", "zoom-out", "pan-left", "pan-right", "shake-zoom", "flash-punch"])
            .default("zoom-in"),
          atmosphere: z
            .enum(["none", "splash", "sunlight", "fireflies", "danger", "breeze"])
            .default("none"),
          overlay: z
            .enum(["none", "mitos-stamp", "drying-chart", "jar-corrosion", "safe-steps"])
            .default("none"),
        })
        .refine((s) => Boolean(s.file || s.procedural), {
          message: "storySlides harus mengisi file atau procedural",
        }),
    )
    .optional(),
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
    /** judul singkat di atas perbandingan (opsional agar ritme header konsisten) */
    onScreen: z.string().max(40).optional(),
    left: Labeled,
    right: Labeled,
    /** penghubung di antara dua benda (default "=") */
    link: z.string().max(12).default("="),
  }),
  z.object({
    type: z.literal("OutroLoop"),
    ...sceneCommon,
    /** judul CTA di atas layar (opsional; fallback ke episode.title) */
    onScreen: z.string().max(40).optional(),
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

/** Konfigurasi opsional avatar narator / talking head di seluruh episode. */
export const Narrator = z.object({
  enabled: z.boolean().default(true),
  iket: z.enum(["samping", "simpul", "lilit"]).default("simpul"),
  restExpression: z.enum(["idle", "smile"]).default("smile"),
  size: z.number().min(100).max(320).default(164),
  x: z.number().optional(),
  /** Kosongkan agar otomatis mengikuti profile.narrator.y sesuai layoutProfile aktif. */
  y: z.number().optional(),
  framed: z.boolean().default(false),
  shadow: z.boolean().default(true),
});
export type Narrator = z.infer<typeof Narrator>;

export const Episode = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/i, "hanya huruf, angka, dash"),
  title: z.string(),
  module: BrandModule.default("edukasi"),
  /** Profil layar & safe zone: "multi" (default lintas platform), "full" (tanpa safe zone), atau per platform. */
  layoutProfile: LayoutProfileId.default("multi"),
  /** Background reusable Sunda-Tech (default "dots" dot-grid editorial). */
  background: BackdropVariant.optional(),
  voice: Voice,
  /** Narator visual / talking head opsional (sinkron otomatis ke captions.json). */
  narrator: Narrator.optional(),
  /** file musik latar relatif terhadap folder episode atau _shared/music/... (opsional) */
  music: z.string().optional(),
  /** level dasar BGM (default 0.11, otomatis di-duck saat VO aktif) */
  musicVolume: z.number().min(0).max(1).optional(),
  scenes: z.array(Scene).min(4).max(14),
});
export type Episode = z.infer<typeof Episode>;
