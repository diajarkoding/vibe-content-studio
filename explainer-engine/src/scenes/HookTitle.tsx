import React from "react";
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Backdrop, Stage, VisualFrame } from "../primitives/Stage";
import { Headline } from "../primitives/Headline";
import { PhoneSwipeHookVisual } from "../primitives/MockupMotion";
import { Icon, resolveObject } from "../primitives/registry";
import { colors, font } from "../theme/tokens";
import { useLayoutProfile } from "../theme/layoutProfiles";
import type { Scene } from "../schema/episode";

const FIT = { hook: 1.2 };

type P = Extract<Scene, { type: "HookTitle" }> & { frames: number; hasCustomSfx?: boolean };

const HookObjectCard: React.FC<{ object: string; state?: string; frames: number }> = ({
  object,
  state,
  frames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { zones } = useLayoutProfile();
  const enter = spring({ frame, fps, config: { damping: 12, stiffness: 140 } });
  const drift = interpolate(frame, [0, frames], [1, 1.06], { extrapolateRight: "clamp" });
  const bob = Math.sin(frame / 10) * 6;
  const { Icon: ObjIcon, color } = resolveObject(object);

  return (
    <div
      style={{
        position: "absolute",
        left: zones.stage.centerX - 180,
        top: zones.stage.centerY - 175 + bob,
        width: 360,
        textAlign: "center",
        opacity: Math.min(1, enter * 1.5),
        scale: String((0.75 + 0.25 * enter) * drift),
      }}
    >
      <div
        style={{
          width: 320,
          height: 320,
          margin: "0 auto",
          borderRadius: 72,
          background: "#1E293B",
          border: `8px solid ${color}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 0 80px ${color}55`,
        }}
      >
        <Icon icon={ObjIcon} size={172} color={color} />
      </div>
      {state && (
        <div
          style={{
            display: "inline-block",
            marginTop: 26,
            padding: "10px 30px",
            borderRadius: 999,
            background: color,
            color: colors.bg,
            fontFamily: font.family,
            fontWeight: font.weightBold,
            fontSize: 40,
            textTransform: "uppercase",
            letterSpacing: 1,
          }}
        >
          {state}
        </div>
      )}
    </div>
  );
};

/** Frame pertama sudah bergerak: benda akrab di tengah + teks hook besar (terbaca tanpa suara). */
export const HookTitle: React.FC<P> = ({ onScreen, visual, variant, frames, hasCustomSfx }) => (
  <Stage fadeIn={1}>
    <Backdrop />
    <Headline text={onScreen} mode="hero" heroSize={64} />
    {variant === "phone-swipe-hook" ? (
      <VisualFrame fit={FIT.hook}><PhoneSwipeHookVisual frames={frames} /></VisualFrame>
    ) : (
      <HookObjectCard object={visual.object} state={visual.state} frames={frames} />
    )}
    {!hasCustomSfx && (
      <Sequence from={Math.min(64, Math.max(8, Math.round(frames * 0.55)))}>
        <Audio src={staticFile("_shared/sfx/ping.wav")} volume={0.55} />
      </Sequence>
    )}
  </Stage>
);
