import React from "react";
import { Repeat } from "lucide-react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Backdrop, Stage, VisualFrame } from "../primitives/Stage";
import { Headline } from "../primitives/Headline";
import { PhonePollOutroVisual } from "../primitives/MockupMotion";
import { Icon } from "../primitives/registry";
import { colors, font } from "../theme/tokens";
import { useLayoutProfile } from "../theme/layoutProfiles";
import type { Scene } from "../schema/episode";

const FIT = { poll: 1.1 };

type P = Extract<Scene, { type: "OutroLoop" }> & { title: string; frames: number };

/** Penutup: ulang pertanyaan pembuka (loop) + ajakan komentar. Mematuhi safe zone ketat. */
export const OutroLoop: React.FC<P> = ({ onScreen, cta, title, variant, frames }) => {
  const heading = onScreen ?? title;
  if (variant === "phone-poll") {
    return (
      <Stage>
        <Backdrop />
        <Headline text={heading} mode="hero" heroSize={66} />
        <VisualFrame fit={FIT.poll}><PhonePollOutroVisual frames={frames} cta={cta} /></VisualFrame>
      </Stage>
    );
  }
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { safeZone, zones } = useLayoutProfile();
  const p = spring({ frame: frame - 14, fps, config: { damping: 14, stiffness: 140 } });
  return (
    <Stage>
      <Backdrop />
      <Headline text={heading} mode="hero" />
      <div style={{ position: "absolute", left: zones.stage.centerX - 120, top: zones.stage.centerY - 205, width: 240, height: 240, borderRadius: "50%", border: `8px solid ${colors.data}`, background: "#1E293B", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 80px ${colors.data}55` }}>
        <div style={{ rotate: `${-frame * 4}deg` }}>
          <Icon icon={Repeat} size={120} color={colors.data} />
        </div>
      </div>
      <div style={{ position: "absolute", left: safeZone.left, width: safeZone.width, top: zones.stage.centerY + 85, display: "flex", justifyContent: "center", opacity: p, scale: String(0.9 + 0.1 * p) }}>
        <div style={{ padding: "20px 40px", borderRadius: 40, background: colors.user, color: colors.bg, fontFamily: font.family, fontWeight: font.weightBold, fontSize: 44, lineHeight: 1.15, textAlign: "center" }}>
          {cta}
        </div>
      </div>
    </Stage>
  );
};
