import React from "react";
import { Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Backdrop, Stage, VisualFrame } from "../primitives/Stage";
import { Headline } from "../primitives/Headline";
import { AutoVsErrorVisual, OfficeRunnerVisual } from "../primitives/MockupMotion";
import { Icon, resolveObject } from "../primitives/registry";
import { colors, font } from "../theme/tokens";
import { useLayoutProfile } from "../theme/layoutProfiles";
import type { Scene } from "../schema/episode";

// visual selebar zona aman (875 px) tidak bisa diperbesar; hanya digeser ke pusat stage
const FIT = { office: 1, autoError: 1 };

type P = Extract<Scene, { type: "Analogy" }> & { frames: number; hasCustomSfx?: boolean };

const Card: React.FC<{ obj: string; label: string; note?: string; x: number; at: number }> = ({ obj, label, note, x, at }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { zones } = useLayoutProfile();
  const p = spring({ frame: frame - at, fps, config: { damping: 13, stiffness: 150 } });
  const { Icon: I, color } = resolveObject(obj);
  return (
    <div style={{ position: "absolute", left: x - 190, top: zones.stage.centerY - 215, width: 380, opacity: Math.min(1, p * 1.5), scale: String(0.7 + 0.3 * p), textAlign: "center" }}>
      <div style={{ width: 270, height: 270, margin: "0 auto", borderRadius: 64, background: "#1E293B", border: `8px solid ${color}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 70px ${color}55` }}>
        <Icon icon={I} size={148} color={color} />
      </div>
      <div style={{ marginTop: 30, color: colors.fg, fontFamily: font.family, fontWeight: font.weightBold, fontSize: 54, lineHeight: 1.08 }}>{label}</div>
      {note && (
        <div style={{ display: "inline-block", marginTop: 20, padding: "8px 26px", borderRadius: 999, background: color, color: colors.bg, fontFamily: font.family, fontWeight: font.weightBold, fontSize: 40 }}>{note}</div>
      )}
    </div>
  );
};

export const Analogy: React.FC<P> = ({ onScreen, left, right, link, variant, frames, hasCustomSfx }) => {
  if (variant === "office-runner" || variant === "auto-vs-error") {
    return (
      <Stage>
        <Backdrop />
        {onScreen && <Headline text={onScreen} mode="chip" />}
        {variant === "office-runner" && <VisualFrame fit={FIT.office}><OfficeRunnerVisual frames={frames} /></VisualFrame>}
        {variant === "auto-vs-error" && <VisualFrame fit={FIT.autoError}><AutoVsErrorVisual frames={frames} /></VisualFrame>}
      </Stage>
    );
  }
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { zones } = useLayoutProfile();
  const cx = zones.stage.centerX;
  const cy = zones.stage.centerY;
  const rightAt = Math.round(frames * 0.45);
  const linkAt = Math.round(frames * 0.3);
  const lp = spring({ frame: frame - linkAt, fps, config: { damping: 12 } });
  return (
    <Stage>
      <Backdrop />
      {onScreen && <Headline text={onScreen} mode="chip" />}
      <Card obj={left.object} label={left.label} note={left.note} x={cx - 237} at={6} />
      <div style={{ position: "absolute", left: cx - 100, width: 200, top: cy - 120, textAlign: "center", color: colors.fg, fontFamily: font.family, fontWeight: font.weightBold, fontSize: link.length > 2 ? 50 : 112, opacity: lp, scale: String(0.5 + 0.5 * lp) }}>
        {link}
      </div>
      <Card obj={right.object} label={right.label} note={right.note} x={cx + 238} at={rightAt} />
      {!hasCustomSfx && <Sequence from={6}><Audio src={staticFile("_shared/sfx/whoosh.wav")} volume={0.3} /></Sequence>}
      {!hasCustomSfx && <Sequence from={rightAt}><Audio src={staticFile("_shared/sfx/tick.wav")} volume={0.4} /></Sequence>}
    </Stage>
  );
};
