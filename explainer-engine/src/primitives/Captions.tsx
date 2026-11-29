import React, { useMemo } from "react";
import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { colors, font, safeZone } from "../theme/tokens";

/** Subtitle burned-in per kata. Teks dari naskah (ep-captions), posisi di safe zone x 65-940, y 1020-1200. */
export const Captions: React.FC<{ captions: Caption[] }> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const { pages } = useMemo(
    () => createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: 900 }),
    [captions],
  );
  const ms = (frame / fps) * 1000;
  const page = pages.find((p, i) => ms >= p.startMs && (i === pages.length - 1 ? ms < p.startMs + 5000 : ms < pages[i + 1].startMs));
  if (!page) return null;
  const scale = Math.min(width / 1080, height / 1920);
  return (
    <div
      style={{
        position: "absolute",
        left: (width - 1080 * scale) / 2 + safeZone.left * scale,
        top: (height - 1920 * scale) / 2 + safeZone.subtitleY.from * scale,
        width: safeZone.width,
        height: safeZone.subtitleY.to - safeZone.subtitleY.from + 40,
        transformOrigin: "0 0",
        scale: String(scale),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 16px",
      }}
    >
      <div style={{ textAlign: "center", fontFamily: font.family, fontWeight: font.weightBold, fontSize: 60, lineHeight: 1.2, color: colors.fg }}>
        {page.tokens.map((t, i) => {
          const active = ms >= t.fromMs && ms < t.toMs;
          return (
            <span
              key={i}
              style={{
                whiteSpace: "pre",
                background: active ? colors.data : "transparent",
                borderRadius: 14,
                padding: "2px 10px",
                margin: "0 -4px",
                textShadow: active ? "none" : "0 4px 16px #0F172A",
              }}
            >
              {t.text.replace(/^ /, "") + " "}
            </span>
          );
        })}
      </div>
    </div>
  );
};
