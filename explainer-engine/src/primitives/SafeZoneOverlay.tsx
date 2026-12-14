import React from "react";
import { useVideoConfig } from "remotion";
import { font, video } from "../theme/tokens";
import { useLayoutProfile } from "../theme/layoutProfiles";

const W = video.portrait.width;
const H = video.portrait.height;

/**
 * Overlay QC/Studio untuk memvisualisasikan batas safe zone & zona layar sesuai layoutProfile aktif.
 * Hanya dirender saat props `showSafeZone: true` (tidak pernah muncul di render final default).
 */
export const SafeZoneOverlay: React.FC = () => {
  const { width, height } = useVideoConfig();
  const profile = useLayoutProfile();
  const { safeZone, zones } = profile;
  const scale = Math.min(width / W, height / H);
  const hasRightRail = safeZone.railRight < safeZone.right && safeZone.railFromY < safeZone.bottom;

  return (
    <div
      style={{
        position: "absolute",
        left: (width - W * scale) / 2,
        top: (height - H * scale) / 2,
        width: W,
        height: H,
        transformOrigin: "0 0",
        scale: String(scale),
        pointerEvents: "none",
      }}
    >
      {/* Area di luar safe zone (berpotensi tertutup UI platform) */}
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: safeZone.top, background: "rgba(229,72,77,0.18)" }} />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: safeZone.bottom,
          width: W,
          height: H - safeZone.bottom,
          background: "rgba(229,72,77,0.18)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: safeZone.top,
          width: safeZone.left,
          height: safeZone.height,
          background: "rgba(229,72,77,0.14)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: safeZone.right,
          top: safeZone.top,
          width: W - safeZone.right,
          height: safeZone.height,
          background: "rgba(229,72,77,0.18)",
        }}
      />
      {hasRightRail && (
        <div
          style={{
            position: "absolute",
            left: safeZone.railRight,
            top: safeZone.railFromY,
            width: safeZone.right - safeZone.railRight,
            height: safeZone.bottom - safeZone.railFromY,
            background: "rgba(245,165,36,0.22)",
            borderLeft: "2px dashed #F5A524",
          }}
        />
      )}

      {/* Garis batas safe zone utama */}
      <div
        style={{
          position: "absolute",
          left: safeZone.left,
          top: safeZone.top,
          width: safeZone.width,
          height: safeZone.height,
          border: "3px dashed #22A06B",
          boxSizing: "border-box",
        }}
      />

      {/* Garis zona stage visual */}
      <div
        style={{
          position: "absolute",
          left: safeZone.left,
          top: zones.stage.from,
          width: safeZone.width,
          height: zones.stage.to - zones.stage.from,
          border: "2px dashed #2E90FA",
          boxSizing: "border-box",
        }}
      />

      {/* Garis zona caption */}
      <div
        style={{
          position: "absolute",
          left: safeZone.left,
          top: zones.caption.from,
          width: safeZone.width,
          height: zones.caption.to - zones.caption.from,
          border: "2px dashed #FFC531",
          background: "rgba(255,197,49,0.08)",
          boxSizing: "border-box",
        }}
      />

      {/* Badge informasi profil aktif */}
      <div
        style={{
          position: "absolute",
          left: 24,
          top: 24,
          padding: "8px 16px",
          borderRadius: 10,
          background: "rgba(14,18,32,0.88)",
          color: "#FFFFFF",
          fontFamily: font.mono,
          fontSize: 22,
          fontWeight: 700,
          border: "2px solid #22A06B",
        }}
      >
        PROFILE: {profile.id} ({safeZone.width}×{safeZone.height}) | boost {profile.stageScaleBoost}x
      </div>
    </div>
  );
};
