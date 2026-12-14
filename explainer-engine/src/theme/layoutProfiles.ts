import React from "react";

export const LAYOUT_PROFILE_IDS = [
  "multi",
  "full",
  "ig-reels",
  "fb-reels",
  "tiktok",
  "yt-shorts",
] as const;

export const PLATFORM_PROFILE_IDS = [
  "ig-reels",
  "fb-reels",
  "tiktok",
  "yt-shorts",
] as const;

export type LayoutProfileId = (typeof LAYOUT_PROFILE_IDS)[number];

export type LayoutProfile = {
  id: LayoutProfileId;
  label: string;
  safeZone: {
    left: number;
    right: number;
    top: number;
    bottom: number;
    width: number;
    height: number;
    /** Paruh bawah (y >= railFromY) menjauh dari rel ikon like/comment/share di kanan. */
    railFromY: number;
    railRight: number;
  };
  zones: {
    headline: {
      hero: { top: number; size: number };
      chip: { top: number; size: number };
      heroSec: number;
      morphSec: number;
    };
    stage: { from: number; to: number; centerX: number; centerY: number };
    caption: {
      from: number;
      to: number;
      fontSize: number;
      maxWords: number;
      maxChars: number;
      gapMs: number;
      holdMs: number;
    };
    ambient: { from: number; gradientFrom: number; gradientMaxAlpha: number };
  };
  narrator: {
    y: number;
    leftX: number;
    rightMaxX: number;
  };
  /** Pengali skala visual utama di dalam VisualFrame. */
  stageScaleBoost: number;
};

export const LAYOUT_PROFILES: Record<LayoutProfileId, LayoutProfile> = {
  multi: {
    id: "multi",
    label: "Multi-Platform (IG/FB/TikTok/YT Shorts)",
    safeZone: {
      left: 65,
      right: 940,
      top: 270,
      bottom: 1250,
      width: 875,
      height: 980,
      railFromY: 800,
      railRight: 900,
    },
    zones: {
      headline: { hero: { top: 280, size: 76 }, chip: { top: 282, size: 40 }, heroSec: 1.5, morphSec: 0.4 },
      stage: { from: 430, to: 1120, centerX: 502, centerY: 790 },
      caption: { from: 1130, to: 1245, fontSize: 56, maxWords: 3, maxChars: 20, gapMs: 150, holdMs: 220 },
      ambient: { from: 1250, gradientFrom: 1500, gradientMaxAlpha: 0.25 },
    },
    narrator: { y: 1350, leftX: 185, rightMaxX: 655 },
    stageScaleBoost: 1.0,
  },
  full: {
    id: "full",
    label: "Full Screen (Tanpa Safe Zone Sosmed)",
    safeZone: {
      left: 48,
      right: 1032,
      top: 80,
      bottom: 1840,
      width: 984,
      height: 1760,
      railFromY: 1920,
      railRight: 1032,
    },
    zones: {
      headline: { hero: { top: 100, size: 78 }, chip: { top: 108, size: 44 }, heroSec: 1.5, morphSec: 0.4 },
      stage: { from: 260, to: 1480, centerX: 540, centerY: 870 },
      caption: { from: 1510, to: 1640, fontSize: 60, maxWords: 3, maxChars: 20, gapMs: 150, holdMs: 220 },
      ambient: { from: 1840, gradientFrom: 1920, gradientMaxAlpha: 0 },
    },
    narrator: { y: 1680, leftX: 140, rightMaxX: 776 },
    // Ubah ke 1.0 jika ingin ukuran visual tetap sama seperti mode multi (hanya digeser ke tengah 540, 870)
    stageScaleBoost: 1.12,
  },
  "ig-reels": {
    id: "ig-reels",
    label: "Instagram Reels",
    safeZone: {
      left: 65,
      right: 940,
      top: 270,
      bottom: 1250,
      width: 875,
      height: 980,
      railFromY: 800,
      railRight: 920,
    },
    zones: {
      headline: { hero: { top: 280, size: 76 }, chip: { top: 282, size: 40 }, heroSec: 1.5, morphSec: 0.4 },
      stage: { from: 430, to: 1120, centerX: 502, centerY: 790 },
      caption: { from: 1130, to: 1245, fontSize: 56, maxWords: 3, maxChars: 20, gapMs: 150, holdMs: 220 },
      ambient: { from: 1250, gradientFrom: 1500, gradientMaxAlpha: 0.25 },
    },
    narrator: { y: 1350, leftX: 185, rightMaxX: 655 },
    stageScaleBoost: 1.0,
  },
  "fb-reels": {
    id: "fb-reels",
    label: "Facebook Reels",
    safeZone: {
      left: 65,
      right: 940,
      top: 270,
      bottom: 1240,
      width: 875,
      height: 970,
      railFromY: 800,
      railRight: 920,
    },
    zones: {
      headline: { hero: { top: 280, size: 76 }, chip: { top: 282, size: 40 }, heroSec: 1.5, morphSec: 0.4 },
      stage: { from: 425, to: 1110, centerX: 502, centerY: 785 },
      caption: { from: 1120, to: 1235, fontSize: 56, maxWords: 3, maxChars: 20, gapMs: 150, holdMs: 220 },
      ambient: { from: 1240, gradientFrom: 1480, gradientMaxAlpha: 0.25 },
    },
    narrator: { y: 1340, leftX: 185, rightMaxX: 655 },
    stageScaleBoost: 1.0,
  },
  tiktok: {
    id: "tiktok",
    label: "TikTok",
    safeZone: {
      left: 60,
      right: 920,
      top: 230,
      bottom: 1380,
      width: 860,
      height: 1150,
      railFromY: 800,
      railRight: 900,
    },
    zones: {
      headline: { hero: { top: 240, size: 76 }, chip: { top: 242, size: 40 }, heroSec: 1.5, morphSec: 0.4 },
      stage: { from: 390, to: 1245, centerX: 490, centerY: 840 },
      caption: { from: 1255, to: 1375, fontSize: 56, maxWords: 3, maxChars: 20, gapMs: 150, holdMs: 220 },
      ambient: { from: 1380, gradientFrom: 1550, gradientMaxAlpha: 0.22 },
    },
    narrator: { y: 1435, leftX: 170, rightMaxX: 640 },
    stageScaleBoost: 1.0,
  },
  "yt-shorts": {
    id: "yt-shorts",
    label: "YouTube Shorts",
    safeZone: {
      left: 60,
      right: 900,
      top: 260,
      bottom: 1420,
      width: 840,
      height: 1160,
      railFromY: 780,
      railRight: 890,
    },
    zones: {
      headline: { hero: { top: 270, size: 74 }, chip: { top: 272, size: 40 }, heroSec: 1.5, morphSec: 0.4 },
      stage: { from: 420, to: 1285, centerX: 480, centerY: 870 },
      caption: { from: 1295, to: 1415, fontSize: 56, maxWords: 3, maxChars: 20, gapMs: 150, holdMs: 220 },
      ambient: { from: 1420, gradientFrom: 1580, gradientMaxAlpha: 0.2 },
    },
    narrator: { y: 1470, leftX: 160, rightMaxX: 625 },
    stageScaleBoost: 1.0,
  },
};

export const getLayoutProfile = (id?: LayoutProfileId): LayoutProfile =>
  (id && LAYOUT_PROFILES[id]) || LAYOUT_PROFILES.multi;

export const LayoutContext = React.createContext<LayoutProfile>(LAYOUT_PROFILES.multi);

export const useLayoutProfile = (): LayoutProfile => React.useContext(LayoutContext);
