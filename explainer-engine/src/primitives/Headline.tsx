import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, font, springs } from "../theme/tokens";
import { useLayoutProfile } from "../theme/layoutProfiles";

/**
 * Judul editorial stabil tanpa layout shift di tengah scene.
 * - mode="chip" (default): langsung tampil sebagai pill editorial rapi di y ~278 sejak frame 0.
 * - mode="hero": teks judul besar statis (dipakai HookTitle & OutroLoop) tanpa menyusut mendadak.
 */
export const Headline: React.FC<{
  text: string;
  mode?: "chip" | "hero" | "morph";
  delay?: number;
  heroSize?: number;
}> = ({ text, mode = "chip", delay = 0, heroSize }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { safeZone, zones } = useLayoutProfile();
  const p = spring({ frame: frame - delay, fps, config: springs.snappy });
  const isHero = mode === "hero";
  const fontSize = isHero ? (heroSize ?? 64) : 44;
  const top = isHero ? zones.headline.hero.top : zones.headline.chip.top;

  return (
    <div
      style={{
        position: "absolute",
        top: Math.max(safeZone.top, top),
        left: safeZone.left,
        width: safeZone.width,
        display: "flex",
        justifyContent: "center",
        opacity: Math.min(1, p * 1.5),
        transform: `translateY(${(1 - p) * 12}px) scale(${0.96 + 0.04 * p})`,
      }}
    >
      <div
        style={{
          textAlign: "center",
          color: colors.fg,
          fontFamily: font.family,
          fontWeight: font.weightBold,
          fontSize,
          lineHeight: 1.12,
          letterSpacing: "-0.02em",
          padding: isHero ? "0 12px" : "12px 28px",
          borderRadius: 999,
          background: isHero ? "transparent" : colors.surface,
          border: isHero ? "none" : `4px solid ${colors.fg}`,
          boxShadow: isHero ? "none" : `5px 5px 0 ${colors.fg}`,
        }}
      >
        {text}
      </div>
    </div>
  );
};
