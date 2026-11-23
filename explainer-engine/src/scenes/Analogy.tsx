import React from "react";
import { Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Backdrop, Stage } from "../primitives/Stage";
import { Icon, resolveObject } from "../primitives/registry";
import { colors, font } from "../theme/tokens";
import type { Scene } from "../schema/episode";

type P = Extract<Scene, { type: "Analogy" }> & { frames: number };

const Card: React.FC<{ obj: string; label: string; note?: string; x: number; at: number }> = ({ obj, label, note, x, at }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - at, fps, config: { damping: 13, stiffness: 150 } });
  const { Icon: I, color } = resolveObject(obj);
  return (
    <div style={{ position: "absolute", left: x - 210, top: 520, width: 420, opacity: Math.min(1, p * 1.5), scale: String(0.7 + 0.3 * p), textAlign: "center" }}>
      <div style={{ width: 300, height: 300, margin: "0 auto", borderRadius: 72, background: "#1E293B", border: `8px solid ${color}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 70px ${color}55` }}>
        <Icon icon={I} size={160} color={color} />
      </div>
      <div style={{ marginTop: 34, color: colors.fg, fontFamily: font.family, fontWeight: font.weightBold, fontSize: 60, lineHeight: 1.08 }}>{label}</div>
      {note && (
        <div style={{ display: "inline-block", marginTop: 22, padding: "8px 28px", borderRadius: 999, background: color, color: colors.bg, fontFamily: font.family, fontWeight: font.weightBold, fontSize: 44 }}>{note}</div>
      )}
    </div>
  );
};

export const Analogy: React.FC<P> = ({ left, right, link, frames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rightAt = Math.round(frames * 0.45);
  const linkAt = Math.round(frames * 0.3);
  const lp = spring({ frame: frame - linkAt, fps, config: { damping: 12 } });
  return (
    <Stage>
      <Backdrop />
      <Card obj={left.object} label={left.label} note={left.note} x={270} at={6} />
      <div style={{ position: "absolute", left: 440, width: 200, top: 620, textAlign: "center", color: colors.fg, fontFamily: font.family, fontWeight: font.weightBold, fontSize: link.length > 2 ? 54 : 120, opacity: lp, scale: String(0.5 + 0.5 * lp) }}>
        {link}
      </div>
      <Card obj={right.object} label={right.label} note={right.note} x={810} at={rightAt} />
      <Sequence from={6}><Audio src={staticFile("_shared/sfx/whoosh.wav")} volume={0.3} /></Sequence>
      <Sequence from={rightAt}><Audio src={staticFile("_shared/sfx/tick.wav")} volume={0.4} /></Sequence>
    </Stage>
  );
};
