import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, font, safeZone } from "../theme/tokens";

/** Teks besar di atas layar; terbaca tanpa suara. Mematuhi safe zone ketat (x 65-940, y >= 270). */
export const Headline: React.FC<{ text: string; top?: number; size?: number; delay?: number }> = ({
  text,
  top = 280,
  size = 86,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 160 } });
  return (
    <div
      style={{
        position: "absolute",
        top: Math.max(safeZone.top, top),
        left: safeZone.left,
        width: safeZone.width,
        textAlign: "center",
        color: colors.fg,
        fontFamily: font.family,
        fontWeight: font.weightBold,
        fontSize: size,
        lineHeight: 1.08,
        letterSpacing: -1,
        opacity: Math.min(1, p * 1.4),
        scale: String(0.9 + 0.1 * p),
      }}
    >
      {text}
    </div>
  );
};
