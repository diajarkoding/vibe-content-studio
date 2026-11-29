import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, LEGACY_VISUAL_CENTER_Y, video, zones } from "../theme/tokens";
import { SundaBackdrop, useBackdropVariant, type BackdropId } from "./SundaBackdrop";

const W = video.portrait.width;
const H = video.portrait.height;

/** Kanvas desain tetap 1080×1920; di 16:9 diskalakan ke tinggi dan diletakkan di tengah. */
export const Stage: React.FC<{ children: React.ReactNode; fadeIn?: number }> = ({
  children,
  fadeIn = 4,
}) => {
  const { width, height } = useVideoConfig();
  const frame = useCurrentFrame();
  const scale = Math.min(width / W, height / H);
  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <div
        style={{
          position: "absolute",
          left: (width - W * scale) / 2,
          top: (height - H * scale) / 2,
          width: W,
          height: H,
          transformOrigin: "0 0",
          scale: String(scale),
          opacity: interpolate(frame, [0, fadeIn], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Pembungkus visual utama: memusatkan visual di zones.stage.centerY (sedikit di atas tengah) dan
 * memperbesarnya sebesar `fit`. `fit` dipilih per visual agar lebar akhir tetap ≤ 875 px (x 65-940).
 * Visual MockupMotion digambar di sekitar y ±710, jadi digeser ke centerY baru.
 */
export const VisualFrame: React.FC<{ children: React.ReactNode; fit?: number }> = ({ children, fit = 1 }) => (
  <AbsoluteFill
    style={{
      transformOrigin: `${zones.stage.centerX}px ${LEGACY_VISUAL_CENTER_Y}px`,
      transform: `translateY(${zones.stage.centerY - LEGACY_VISUAL_CENTER_Y}px) scale(${fit})`,
    }}
  >
    {children}
  </AbsoluteFill>
);

/** Latar Clean Editorial Tech: memakai SundaBackdrop bila aktif di episode/scene, atau dot-grid default. */
export const Backdrop: React.FC<{ variant?: BackdropId }> = ({ variant }) => {
  const ctxVariant = useBackdropVariant();
  const active = variant ?? ctxVariant;
  const frame = useCurrentFrame();
  if (active !== "dots") {
    return <SundaBackdrop variant={active} />;
  }
  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${colors.dot} 3.2px, transparent 3.6px)`,
          backgroundSize: "56px 56px",
          backgroundPosition: `${(frame * 0.35) % 56}px ${(frame * 0.2) % 56}px`,
          opacity: 0.75,
        }}
      />
      {/* zona ambient (y > 1500): gradien gelap halus agar teks putih UI platform tetap terbaca di latar terang */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(to bottom, transparent ${zones.ambient.gradientFrom}px, rgba(14,18,32,${zones.ambient.gradientMaxAlpha}) ${video.portrait.height}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(860px 680px at 46% 32%, rgba(255,255,255,0.65), transparent 72%)",
        }}
      />
    </AbsoluteFill>
  );
};
