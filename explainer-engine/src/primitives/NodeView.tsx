import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, font, springs } from "../theme/tokens";
import { Icon, resolveNode } from "./registry";

type Props = {
  id: string;
  x: number;
  y: number;
  size: number;
  appearAt: number;
  arriveAt: number | null;
  highlight: boolean;
  badgeAt: number | null;
  tone: "data" | "error";
  labelOverride?: string;
  labelSize?: number;
  hideLabel?: boolean;
  labelAbove?: boolean;
};

export const NodeView: React.FC<Props> = ({
  id,
  x,
  y,
  size,
  appearAt,
  arriveAt,
  highlight,
  badgeAt,
  tone,
  labelOverride,
  labelSize = 38,
  hideLabel = false,
  labelAbove = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spec = resolveNode(id, labelOverride !== undefined ? { [id]: labelOverride } : undefined);
  const appear = spring({ frame: frame - appearAt, fps, config: springs.snappy });
  const pulseT = arriveAt === null ? 99 : frame - arriveAt;
  const pulse = interpolate(pulseT, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const lit = highlight && (arriveAt === null || frame >= arriveAt);
  const color = tone === "error" ? colors.error : spec.color;
  const bump = pulseT >= 0 && pulseT < 14 ? 1 + 0.1 * Math.sin(pulse * Math.PI) : 1;
  const Badge = spec.badge;
  const badgeP = badgeAt === null || !Badge ? 0 : spring({ frame: frame - badgeAt, fps, config: springs.bouncy });
  const shake =
    badgeAt !== null && frame >= badgeAt
      ? Math.sin((frame - badgeAt) * 1.6) * 10 * Math.exp(-(frame - badgeAt) / 14)
      : 0;
  const radius = Math.min(28, size * 0.2);

  return (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        opacity: Math.min(1, appear * 1.5),
        scale: String((0.7 + 0.3 * appear) * bump * (lit ? 1.06 : 1)),
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: radius,
          background: lit ? color : colors.surface,
          border: `6px solid ${colors.fg}`,
          boxShadow: `6px 6px 0 ${colors.fg}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon icon={spec.Icon} size={size * 0.48} color={lit ? "#FFFFFF" : color} />
      </div>
      {Badge && badgeP > 0 && (
        <div
          style={{
            position: "absolute",
            top: -size * 0.2,
            right: -size * 0.2,
            width: size * 0.46,
            height: size * 0.46,
            borderRadius: "50%",
            background: colors.data,
            border: `4px solid ${colors.fg}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            scale: String(badgeP),
            rotate: `${shake}deg`,
          }}
        >
          <Icon icon={Badge} size={size * 0.26} color="#FFFFFF" />
        </div>
      )}
      {spec.label && !hideLabel && (
        <div
          style={{
            position: "absolute",
            top: labelAbove ? undefined : size + 18,
            bottom: labelAbove ? size + 18 : undefined,
            left: -size * 0.55,
            width: size * 2.1,
            textAlign: "center",
            color: colors.fg,
            fontFamily: font.family,
            fontWeight: font.weightBold,
            fontSize: labelSize,
            lineHeight: 1.15,
          }}
        >
          {spec.label}
        </div>
      )}
    </div>
  );
};
