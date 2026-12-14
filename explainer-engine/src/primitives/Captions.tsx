import React, { useMemo } from "react";
import type { Caption } from "@remotion/captions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { chunkCaptions } from "../captionPages";
import { colors, font } from "../theme/tokens";
import { useLayoutProfile } from "../theme/layoutProfiles";

/**
 * Subtitle karaoke satu baris, bawah-rata ke batas safe zone (zones.caption: y 1130-1245).
 * Kata aktif = stabilo kuning (colors.accent) dengan teks gelap; oranye dicadangkan untuk makna RAM/pengguna.
 */
export const Captions: React.FC<{ captions: Caption[] }> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const { safeZone, zones } = useLayoutProfile();
  const pages = useMemo(() => chunkCaptions(captions), [captions]);
  const ms = (frame / fps) * 1000;
  const page = pages.find((p) => ms >= p.startMs && ms < p.visibleUntilMs);
  if (!page) return null;
  const scale = Math.min(width / 1080, height / 1920);
  const z = zones.caption;
  return (
    <div
      style={{
        position: "absolute",
        left: (width - 1080 * scale) / 2 + safeZone.left * scale,
        top: (height - 1920 * scale) / 2 + z.from * scale,
        width: safeZone.width,
        height: z.to - z.from,
        transformOrigin: "0 0",
        scale: String(scale),
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 0,
          whiteSpace: "nowrap",
          fontFamily: font.family,
          fontWeight: font.weightBold,
          fontSize: z.fontSize,
          lineHeight: 1.2,
          letterSpacing: "-0.01em",
          color: colors.fg,
        }}
      >
        {page.tokens.map((t, i) => {
          const active = ms >= t.startMs && ms < t.endMs;
          return (
            <span
              key={i}
              style={{
                background: active ? colors.accent : "transparent",
                color: colors.fg,
                border: active ? `3px solid ${colors.fg}` : "3px solid transparent",
                boxShadow: active ? `4px 4px 0 ${colors.fg}` : "none",
                borderRadius: 16,
                padding: "2px 9px",
                textShadow: active
                  ? "none"
                  : "0 0 10px #F6F4EF, 0 0 10px #F6F4EF, 2px 2px 0 #FFFFFF, -2px -2px 0 #FFFFFF, 2px -2px 0 #FFFFFF, -2px 2px 0 #FFFFFF",
              }}
            >
              {t.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
