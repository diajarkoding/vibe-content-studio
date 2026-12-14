import React, { useMemo } from "react";
import type { Caption } from "@remotion/captions";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { NarratorAngle, NarratorMood, NarratorPosition } from "../schema/episode";
import { colors, font, springs } from "../theme/tokens";
import { LAYOUT_PROFILES, type LayoutProfile, useLayoutProfile } from "../theme/layoutProfiles";

export type IketStyle = "samping" | "simpul" | "lilit";
export type MouthExpression = "idle" | "talk" | "smile";
export type EyeGaze = "front" | "side";

const BASE = "_shared/hero/talking-head-sunda/parts";
const PART_FILES = {
  headBase: `${BASE}/head-base.png`,
  iket: {
    samping: `${BASE}/iket-samping.png`,
    simpul: `${BASE}/iket-simpul.png`,
    lilit: `${BASE}/iket-lilit.png`,
  } satisfies Record<IketStyle, string>,
  mouth: {
    idle: `${BASE}/mouth-idle.png`,
    talk: `${BASE}/mouth-talk.png`,
    smile: `${BASE}/mouth-smile.png`,
  } satisfies Record<MouthExpression, string>,
  eyes: {
    front: `${BASE}/eyes-front.png`,
    side: `${BASE}/eyes-side.png`,
  } satisfies Record<EyeGaze, string>,
};

/** Hitung koordinat X simetris & aman sesuai layoutProfile aktif (jauh dari rel UI kanan). */
export const resolveNarratorX = (
  pos: NarratorPosition,
  size: number,
  profile: LayoutProfile = LAYOUT_PROFILES.multi,
): number => {
  switch (pos) {
    case "left":
      return profile.narrator.leftX;
    case "center":
      return Math.round(profile.zones.stage.centerX - size / 2);
    case "right":
      return Math.min(profile.narrator.rightMaxX, profile.safeZone.railRight - size - 20);
  }
};

/**
 * Fisika pendamping tenang (redam ~70% dari versi lama agar tidak mencuri fokus dari diagram & caption).
 */
const MOOD_PHYSICS: Record<
  NarratorMood,
  { bobAmp: number; tiltAmp: number; speed: number; warmPause: boolean }
> = {
  curious: { bobAmp: 2.6, tiltAmp: 1.8, speed: 0.14, warmPause: false },
  relatable: { bobAmp: 2.4, tiltAmp: 1.6, speed: 0.13, warmPause: true },
  calm: { bobAmp: 1.8, tiltAmp: 1.1, speed: 0.11, warmPause: true },
  funny: { bobAmp: 3.4, tiltAmp: 2.2, speed: 0.16, warmPause: true },
  serious: { bobAmp: 1.8, tiltAmp: 1.0, speed: 0.12, warmPause: false },
  helpful: { bobAmp: 2.2, tiltAmp: 1.4, speed: 0.13, warmPause: true },
  playful: { bobAmp: 3.0, tiltAmp: 2.0, speed: 0.15, warmPause: true },
};

const ANGLE_BASE: Record<NarratorAngle, { deg: number; scale: number }> = {
  front: { deg: 0, scale: 1.0 },
  "tilt-left": { deg: -3.5, scale: 1.01 },
  "tilt-right": { deg: 3.5, scale: 1.01 },
  "peek-left": { deg: -2.5, scale: 1.02 },
  "peek-right": { deg: 2.5, scale: 1.02 },
};

/**
 * State machine deterministik untuk lip-sync berbasis energi RMS audio asli.
 * - Hysteresis (buka >= 0.24, tutup < 0.14) + minimum hold 6 frame (200 ms) menghilangkan flicker/strobo.
 * - Saat jeda pendek antar kata -> mulut menutup tenang ke "idle" (tanpa kedip gigi putih).
 * - Saat jeda panjang (>= 12 frame / 400 ms) -> baru beralih lembut ke "smile" bila mood hangat.
 */
const computeMouthTimeline = (amplitudes: number[]): Array<"talk" | "idle" | "pause"> => {
  const states: Array<"talk" | "idle" | "pause"> = new Array(amplitudes.length);
  let open = false;
  let hold = 6;
  let silentStreak = 0;

  for (let f = 0; f < amplitudes.length; f++) {
    const amp = amplitudes[f] ?? 0;
    hold++;
    if (!open && amp >= 0.38 && hold >= 6) {
      open = true;
      hold = 0;
    } else if (open && amp < 0.24 && hold >= 6) {
      open = false;
      hold = 0;
    }

    if (open) {
      silentStreak = 0;
      states[f] = "talk";
    } else {
      silentStreak++;
      states[f] = silentStreak >= 12 ? "pause" : "idle";
    }
  }
  return states;
};

export type TalkingHeadProps = {
  iket?: IketStyle;
  expression?: MouthExpression;
  restExpression?: "idle" | "smile";
  eyes?: EyeGaze;
  glanceWindow?: [number, number];
  position?: NarratorPosition;
  prevPosition?: NarratorPosition;
  moveTo?: { position: NarratorPosition; atRatio: number };
  sceneFrame?: number;
  sceneDurationFrames?: number;
  angle?: NarratorAngle;
  mood?: NarratorMood;
  autoLipSync?: boolean;
  size?: number;
  x?: number;
  y?: number;
  captions?: Caption[];
  /** Envelope RMS audio 30 fps ternormalisasi (0..1) dari vo/amplitude.json. */
  amplitudes?: number[];
  speaking?: boolean;
  framed?: boolean;
  shadow?: boolean;
  frameBg?: string;
  bubble?: string;
  bubbleWindow?: [number, number];
  enterAt?: number;
};

const LAYER_STYLE: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "contain",
};

/**
 * Rig modular narator / talking head aksen Sunda yang tenang & akurat terhadap audio asli.
 * - Lip-sync memakai RMS envelope nyata (vo/amplitude.json) dengan hysteresis + minimum hold 200 ms.
 * - Eye contact dominan front, lirikan side hanya sesaat via glanceWindow, kedip kelopak kulit bersih.
 * - Gerak kepala diredam ~70% agar perhatian utama penonton tetap pada visual & subtitle.
 */
export const TalkingHead: React.FC<TalkingHeadProps> = ({
  iket = "simpul",
  expression,
  restExpression,
  eyes,
  glanceWindow,
  position = "center",
  prevPosition,
  moveTo,
  sceneFrame = 999,
  sceneDurationFrames = 180,
  angle = "front",
  mood = "curious",
  autoLipSync = true,
  size = 164,
  x,
  y,
  captions,
  amplitudes,
  speaking,
  framed = false,
  shadow = true,
  frameBg = colors.accent,
  bubble,
  bubbleWindow,
  enterAt = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const profile = useLayoutProfile();
  const resolvedY = y ?? profile.narrator.y;
  const ms = (frame / fps) * 1000;

  const enter = spring({ frame: frame - enterAt, fps, config: springs.snappy });
  const phys = MOOD_PHYSICS[mood];
  const ang = ANGLE_BASE[angle];
  const pauseMouth: "idle" | "smile" = restExpression ?? (phys.warmPause ? "smile" : "idle");

  // Pre-compute mouth state timeline sekali per render dari amplitudes.json
  const mouthTimeline = useMemo(
    () => (amplitudes && amplitudes.length > 0 ? computeMouthTimeline(amplitudes) : null),
    [amplitudes],
  );

  // Transisi posisi horizontal smooth ease-in-out (antar-scene + gerak kontekstual tengah-scene)
  const fromPos = prevPosition ?? position;
  const fromX = x ?? resolveNarratorX(fromPos, size, profile);
  const baseX = x ?? resolveNarratorX(position, size, profile);
  const entryDx = baseX - fromX;
  const entryDur = Math.abs(entryDx) > 260 ? 30 : 24;
  const entryDelay = 3;
  const entryP =
    entryDx === 0
      ? 1
      : interpolate(sceneFrame, [entryDelay, entryDelay + entryDur], [0, 1], {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  let currentX = interpolate(entryP, [0, 1], [fromX, baseX]);
  let activeTransit = entryDx === 0 ? 0 : Math.sin(entryP * Math.PI);
  let activeDir = Math.sign(entryDx);
  let effectivePosition: NarratorPosition = position;

  if (moveTo && moveTo.position !== position) {
    const moveTargetX = x ?? resolveNarratorX(moveTo.position, size, profile);
    const moveDx = moveTargetX - baseX;
    const moveDur = Math.abs(moveDx) > 260 ? 30 : 24;
    const moveStart = Math.round(moveTo.atRatio * sceneDurationFrames);
    if (sceneFrame >= moveStart) {
      const moveP = interpolate(sceneFrame, [moveStart, moveStart + moveDur], [0, 1], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      currentX = interpolate(moveP, [0, 1], [baseX, moveTargetX]);
      activeTransit = Math.sin(moveP * Math.PI);
      activeDir = Math.sign(moveDx);
      if (moveP >= 0.5) effectivePosition = moveTo.position;
    }
  }

  // Kemiringan mikro & angkatan halus hanya selama meluncur agar terasa organik
  const bankDeg = activeDir * activeTransit * 3.2;
  const glideArcY = -activeTransit * 6;

  // Energi suara aktual pada frame ini (0..1)
  const amp = amplitudes && amplitudes.length > 0 ? (amplitudes[Math.min(frame, amplitudes.length - 1)] ?? 0) : 0;
  const activeToken = captions?.find((c) => ms >= c.startMs && ms <= c.endMs);
  const isSpeaking = speaking ?? (mouthTimeline ? mouthTimeline[Math.min(frame, mouthTimeline.length - 1)] === "talk" : Boolean(activeToken));

  // Tentukan mulut aktif (berbasis RMS audio asli, bukan timer modulo!)
  let activeMouth: MouthExpression;
  if (expression) {
    activeMouth = expression;
  } else if (autoLipSync && mouthTimeline) {
    const st = mouthTimeline[Math.min(frame, mouthTimeline.length - 1)];
    if (st === "talk") activeMouth = "talk";
    else if (st === "pause") activeMouth = phys.warmPause ? pauseMouth : "idle";
    else activeMouth = "idle"; // Jeda antar kata: bibir tertutup tenang, nol strobo gigi!
  } else if (autoLipSync && isSpeaking) {
    activeMouth = "talk";
  } else {
    activeMouth = pauseMouth;
  }

  // Rasio progres scene (0..1) untuk jendela lirikan mata & bubble punchline
  const sceneRatio = Math.max(0, Math.min(1, sceneFrame / Math.max(1, sceneDurationFrames)));

  // Eye contact dominan front; lirikan side hanya pada jendela singkat glanceWindow
  const inGlance = Boolean(
    glanceWindow && sceneRatio >= glanceWindow[0] && sceneRatio <= glanceWindow[1],
  );
  const activeEyes: EyeGaze = inGlance ? "side" : (eyes ?? "front");

  // Kedip kelopak kulit bersih setiap ~4,8 detik (144 frame), durasi 3 frame — nol distorsi PNG
  const blinkCycle = frame % 144;
  const isBlinking = blinkCycle >= 139 && blinkCycle <= 141;

  // Gerak kepala tenang & organik (dikendalikan energi suara + ayunan pelan 0,4 Hz)
  const calmSway = Math.sin(frame * phys.speed * 0.55);
  const voiceLift = mouthTimeline ? amp : isSpeaking ? 0.55 : 0;
  const scaleY = 1 + voiceLift * 0.018;
  const scaleX = 1 - voiceLift * 0.01;
  const totalTilt = ang.deg + calmSway * phys.tiltAmp + bankDeg;
  const bobY = -voiceLift * phys.bobAmp + Math.sin(frame * 0.06) * 1.4 + glideArcY;

  // Fisika bayangan lantai oval di bawah dagu
  const liftNorm = Math.max(0, -bobY);
  const shadowScaleX = Math.max(0.84, 1 - liftNorm * 0.015);
  const shadowOpacity = Math.max(0.55, 0.9 - liftNorm * 0.025);

  // Balon reaksi tampil singkat hanya di dalam bubbleWindow (default 0.45..0.92), lalu fade out halus
  const [bStart, bEnd] = bubbleWindow ?? [0.45, 0.92];
  const bStartFrame = Math.round(bStart * sceneDurationFrames);
  const bEndFrame = Math.round(bEnd * sceneDurationFrames);
  const bubbleIn = bubble ? spring({ frame: sceneFrame - bStartFrame, fps, config: springs.snappy }) : 0;
  const bubbleOut = bubble
    ? interpolate(sceneFrame, [bEndFrame - 8, bEndFrame], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;
  const bubbleVis = sceneFrame >= bStartFrame && sceneFrame <= bEndFrame ? bubbleIn * bubbleOut : 0;
  const bubbleOnLeft = effectivePosition === "right";

  // Tetes keringat di mood funny hanya muncul saat punchline (sceneRatio >= 0.62)
  const showSweat = mood === "funny" && sceneRatio >= 0.62 && sceneRatio <= 0.96;

  const rigSize = framed ? size * 0.92 : size;

  return (
    <div
      style={{
        position: "absolute",
        left: currentX,
        top: resolvedY,
        width: size,
        height: size + 24,
        opacity: Math.min(1, enter * 1.5),
        transform: `scale(${0.88 + 0.12 * enter})`,
      }}
    >
      {/* Efek bayangan lantai oval di bawah dagu talking head */}
      {shadow && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: size - 10,
            width: Math.round(size * 0.72),
            height: 24,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at center, rgba(20,23,31,0.32) 0%, rgba(20,23,31,0.12) 52%, transparent 76%)",
            transform: `translateX(-50%) scaleX(${shadowScaleX})`,
            opacity: shadowOpacity,
          }}
        />
      )}

      {/* Container kepala */}
      <div
        style={
          framed
            ? {
                width: size,
                height: size,
                borderRadius: "50%",
                background: frameBg,
                border: `5px solid ${colors.fg}`,
                boxShadow: `5px 5px 0 ${colors.fg}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }
            : {
                width: size,
                height: size,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }
        }
      >
        {/* 4-Layer Modular Puppet Rig (bersih tanpa alis ganda) */}
        <div
          style={{
            position: "relative",
            width: rigSize,
            height: rigSize,
            transformOrigin: "50% 86%",
            transform: `translateY(${bobY}px) rotate(${totalTilt}deg) scaleX(${scaleX * ang.scale}) scaleY(${scaleY * ang.scale})`,
            filter: framed ? "none" : "drop-shadow(0 5px 8px rgba(20,23,31,0.18))",
          }}
        >
          <Img src={staticFile(PART_FILES.headBase)} style={LAYER_STYLE} />
          <Img src={staticFile(PART_FILES.eyes[activeEyes])} style={LAYER_STYLE} />
          <Img src={staticFile(PART_FILES.mouth[activeMouth])} style={LAYER_STYLE} />
          <svg viewBox="0 0 512 512" style={{ ...LAYER_STYLE, pointerEvents: "none" }}>
            {/* Kedip kelopak kulit halus hanya pada bola mata (tanpa mendistorsi kulit sekitar) */}
            {isBlinking && (
              <>
                <ellipse cx="188" cy="298" rx="44" ry="22" fill="#B67437" />
                <path d="M 148 302 Q 188 312 228 300" fill="none" stroke={colors.fg} strokeWidth="9" strokeLinecap="round" />
                <ellipse cx="324" cy="298" rx="44" ry="22" fill="#B67437" />
                <path d="M 284 300 Q 324 312 364 302" fill="none" stroke={colors.fg} strokeWidth="9" strokeLinecap="round" />
              </>
            )}
            {/* Tetes keringat komedi hanya muncul pada beat punchline Scene 04 */}
            {showSweat && (
              <g transform={`translate(0, ${(frame % 24) * 0.9})`}>
                <path
                  d="M 412 224 C 412 224 430 254 430 266 A 18 18 0 1 1 394 266 C 394 254 412 224 412 224 Z"
                  fill={colors.freeze}
                  stroke={colors.fg}
                  strokeWidth="6"
                />
              </g>
            )}
          </svg>
          <Img src={staticFile(PART_FILES.iket[iket])} style={LAYER_STYLE} />
        </div>
      </div>

      {/* Balon reaksi singkat hanya pada jendela punchline */}
      {bubble && bubbleVis > 0.02 && (
        <div
          style={{
            position: "absolute",
            top: 12,
            left: bubbleOnLeft ? undefined : size - 6,
            right: bubbleOnLeft ? size - 6 : undefined,
            padding: "8px 22px",
            borderRadius: 999,
            background: colors.surface,
            border: `4px solid ${colors.fg}`,
            boxShadow: `5px 5px 0 ${colors.fg}`,
            fontFamily: font.family,
            fontWeight: font.weightBold,
            fontSize: 34,
            color: colors.fg,
            whiteSpace: "nowrap",
            opacity: bubbleVis,
            transform: `scale(${0.85 + 0.15 * bubbleVis})`,
            transformOrigin: bubbleOnLeft ? "right center" : "left center",
          }}
        >
          {bubble}
        </div>
      )}
    </div>
  );
};
