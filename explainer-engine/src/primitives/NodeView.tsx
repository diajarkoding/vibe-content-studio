import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, font } from "../theme/tokens";
import { Icon, resolveNode } from "./registry";

type Props = {
  id: string;
  x: number;
  y: number;
  size: number;
  /** frame saat node muncul */
  appearAt: number;
  /** frame saat paket tiba (memicu denyut); null = tidak ada */
  arriveAt: number | null;
  highlight: boolean;
  /** frame badge (bel) muncul; null = tanpa badge */
  badgeAt: number | null;
  tone: "data" | "error";
  labelOverride?: string;
  labelSize?: number;
  hideLabel?: boolean;
  labelAbove?: boolean;
};

export const NodeView: React.FC<Props> = ({
  id, x, y, size, appearAt, arriveAt, highlight, badgeAt, tone, labelOverride, labelSize = 44, hideLabel = false, labelAbove = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spec = resolveNode(id, labelOverride !== undefined ? { [id]: labelOverride } : undefined);
  const appear = spring({ frame: frame - appearAt, fps, config: { damping: 14, stiffness: 150 } });
  const pulseT = arriveAt === null ? 99 : frame - arriveAt;
  const pulse = interpolate(pulseT, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const lit = highlight && (arriveAt === null || frame >= arriveAt);
  const color = tone === "error" ? colors.error : spec.color;
  const bump = pulseT >= 0 && pulseT < 14 ? 1 + 0.12 * Math.sin(pulse * Math.PI) : 1;
  const Badge = spec.badge;
  const badgeP = badgeAt === null || !Badge ? 0 : spring({ frame: frame - badgeAt, fps, config: { damping: 8, stiffness: 200 } });
  const shake = badgeAt !== null && frame >= badgeAt ? Math.sin((frame - badgeAt) * 1.6) * 10 * Math.exp(-(frame - badgeAt) / 14) : 0;
  const radius = size * 0.24;

  return (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        opacity: Math.min(1, appear * 1.5),
        scale: String((0.6 + 0.4 * appear) * bump * (lit ? 1.06 : 1)),
      }}
    >
      {arriveAt !== null && pulseT >= 0 && pulseT < 18 && (
        <div
          style={{
            position: "absolute",
            inset: -6,
            borderRadius: radius + 6,
            border: `6px solid ${color}`,
            opacity: 1 - pulseT / 18,
            scale: String(1 + (pulseT / 18) * 0.5),
          }}
        />
      )}
      <div
        style={{
          width: size,
          height: size,
          borderRadius: radius,
          background: "#1E293B",
          border: `6px solid ${color}`,
          boxShadow: lit ? `0 0 70px ${color}88` : "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon icon={spec.Icon} size={size * 0.5} color={color} />
      </div>
      {Badge && badgeP > 0 && (
        <div
          style={{
            position: "absolute",
            top: -size * 0.22,
            right: -size * 0.22,
            width: size * 0.5,
            height: size * 0.5,
            borderRadius: "50%",
            background: colors.data,
            border: `5px solid ${colors.bg}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            scale: String(badgeP),
            rotate: `${shake}deg`,
          }}
        >
          <Icon icon={Badge} size={size * 0.28} color={colors.fg} />
        </div>
      )}
      {spec.label && !hideLabel && (
        <div
          style={{
            position: "absolute",
            top: labelAbove ? undefined : size + 14,
            bottom: labelAbove ? size + 14 : undefined,
            left: -size * 0.6,
            width: size * 2.2,
            textAlign: "center",
            color: colors.fg,
            fontFamily: font.family,
            fontWeight: font.weightBold,
            fontSize: labelSize,
            lineHeight: 1.1,
          }}
        >
          {spec.label}
        </div>
      )}
    </div>
  );
};
