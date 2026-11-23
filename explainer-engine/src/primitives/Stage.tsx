import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, video } from "../theme/tokens";

const W = video.portrait.width;
const H = video.portrait.height;

/** Kanvas desain tetap 1080×1920; di 16:9 diskalakan ke tinggi dan diletakkan di tengah. */
export const Stage: React.FC<{ children: React.ReactNode; fadeIn?: number }> = ({
  children,
  fadeIn = 5,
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

/** Latar: titik-titik halus yang bergeser pelan + cahaya di atas. Tanpa animasi CSS (hanya frame). */
export const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${colors.muted}33 3px, transparent 3.5px)`,
          backgroundSize: "72px 72px",
          backgroundPosition: `${(frame * 0.4) % 72}px ${(frame * 0.25) % 72}px`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(900px 700px at 50% 22%, ${colors.data}26, transparent 70%)`,
        }}
      />
    </AbsoluteFill>
  );
};
