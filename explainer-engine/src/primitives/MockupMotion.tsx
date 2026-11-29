import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AlertTriangle,
  ArrowUp,
  Ban,
  CheckCircle2,
  Cog,
  Hand,
  Heart,
  MessageCircle,
  Snowflake,
  Sparkles,
  StickyNote,
  Timer,
  X,
} from "lucide-react";
import { colors, font, springs } from "../theme/tokens";

const BORDER = `6px solid ${colors.fg}`;
const SHADOW = `8px 8px 0 ${colors.fg}`;
const SHADOW_SM = `5px 5px 0 ${colors.fg}`;

/** Reusable editorial smartphone bezel. */
export const PhoneFrame: React.FC<{
  width?: number;
  height?: number;
  tiltDeg?: number;
  children: React.ReactNode;
}> = ({ width = 380, height = 520, tiltDeg = 0, children }) => (
  <div
    style={{
      width,
      height,
      borderRadius: 44,
      background: colors.fg,
      padding: 14,
      boxShadow: `10px 10px 0 ${colors.fg}28`,
      transform: `rotate(${tiltDeg}deg)`,
      position: "relative",
    }}
  >
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: 32,
        background: colors.surface,
        border: `4px solid ${colors.fg}`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Dynamic island / speaker notch */}
      <div
        style={{
          position: "absolute",
          top: 14,
          left: "50%",
          transform: "translateX(-50%)",
          width: 96,
          height: 14,
          borderRadius: 99,
          background: colors.fg,
          zIndex: 10,
        }}
      />
      {children}
    </div>
  </div>
);

/** Monospace editorial status pill. */
export const MonoBadge: React.FC<{
  text: string;
  bg: string;
  color?: string;
  size?: number;
}> = ({ text, bg, color = "#FFFFFF", size = 24 }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "8px 20px",
      borderRadius: 999,
      background: bg,
      color,
      border: `4px solid ${colors.fg}`,
      boxShadow: SHADOW_SM,
      fontFamily: font.mono,
      fontWeight: 700,
      fontSize: size,
      letterSpacing: "0.04em",
      textTransform: "uppercase",
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);

/** Scene 01 (HookTitle variant="phone-swipe-hook"): Instant swipe + immediate red battery contrast from 0.3s. */
export const PhoneSwipeHookVisual: React.FC<{ frames: number }> = ({ frames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: springs.snappy });
  // Swipe dimulai segera di detik ke-0 agar hook 0-1,5 dtk langsung dinamis
  const swipe = interpolate(frame, [2, 36], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Pop-up baterai merah langsung hadir di 0.3s (frame 9), bar langsung merah dan drop tajam ke 22%
  const bubbleAt = 9;
  const dropAt = Math.round(frames * 0.42);
  const bubblePop = spring({ frame: frame - bubbleAt, fps, config: springs.bouncy });
  const drain = interpolate(frame, [bubbleAt, dropAt, dropAt + 26], [46, 38, 22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shake =
    (frame >= bubbleAt && frame < bubbleAt + 14) || (frame >= dropAt && frame < dropAt + 18)
      ? Math.sin(frame * 2.1) * 6
      : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: 65,
        top: 430,
        width: 875,
        height: 560,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: Math.min(1, enter * 1.4),
        transform: `scale(${0.88 + 0.12 * enter})`,
      }}
    >
      <div style={{ transform: "translateX(-65px)" }}>
        <PhoneFrame width={350} height={490} tiltDeg={-5}>
          {/* Background recent card */}
          <div
            style={{
              position: "absolute",
              left: 26,
              top: 105,
              width: 120,
              height: 220,
              borderRadius: 20,
              background: colors.surfaceAlt,
              border: `4px solid ${colors.fg}`,
            }}
          />
          {/* Hero orange recent card swiped up */}
          <div
            style={{
              position: "absolute",
              left: 96,
              top: 110 - swipe * 135,
              width: 190,
              height: 255,
              borderRadius: 24,
              background: colors.ram,
              border: `5px solid ${colors.fg}`,
              boxShadow: SHADOW_SM,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 88,
                height: 88,
                borderRadius: "50%",
                background: colors.good,
                border: `4px solid ${colors.fg}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ArrowUp size={52} color="#FFFFFF" strokeWidth={3} />
            </div>
          </div>
          {/* Animated swipe thumb cue */}
          <div
            style={{
              position: "absolute",
              left: 168,
              top: 310 - swipe * 120,
              width: 78,
              height: 78,
              borderRadius: "50%",
              background: "#F5CFA8",
              border: `5px solid ${colors.fg}`,
              boxShadow: SHADOW_SM,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Hand size={42} color={colors.fg} strokeWidth={2.5} />
          </div>
        </PhoneFrame>
      </div>

      {/* Speech bubble with draining red battery + BOROS! */}
      {bubblePop > 0.01 && (
        <div
          style={{
            position: "absolute",
            right: 45,
            top: 48,
            width: 310,
            padding: "24px 22px",
            borderRadius: 32,
            background: colors.surface,
            border: BORDER,
            boxShadow: SHADOW,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            transform: `scale(${bubblePop}) translateX(${shake}px)`,
          }}
        >
          {/* Battery graphic */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 170,
                height: 74,
                borderRadius: 16,
                border: `5px solid ${colors.fg}`,
                background: colors.surfaceAlt,
                padding: 6,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${drain}%`,
                  height: "100%",
                  borderRadius: 8,
                  background: drain < 50 ? colors.error : colors.good,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: font.mono,
                  fontWeight: 800,
                  fontSize: 28,
                  color: colors.fg,
                }}
              >
                {Math.round(drain)}%
              </div>
            </div>
            <div
              style={{
                width: 14,
                height: 32,
                borderRadius: "0 6px 6px 0",
                background: colors.fg,
              }}
            />
          </div>
          <MonoBadge text="BOROS!" bg={colors.error} size={26} />
        </div>
      )}
    </div>
  );
};

/** Scene 02 (FlowDiagram variant="phone-cards"): 3 app cards flying out -> 0 Recent Apps + Rasa lega semu. */
export const PhoneCardsSwipeVisual: React.FC<{ frames: number }> = ({ frames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cards = [
    { label: "Chat", bg: colors.ram, Icon: MessageCircle, at: Math.round(frames * 0.32), x: -165, rot: -10 },
    { label: "Sosmed", bg: colors.cpu, Icon: Heart, at: Math.round(frames * 0.44), x: 0, rot: 2 },
    { label: "Catatan", bg: colors.good, Icon: StickyNote, at: Math.round(frames * 0.56), x: 165, rot: 11 },
  ];
  const emptyAt = Math.round(frames * 0.66);
  const emptyPop = spring({ frame: frame - emptyAt, fps, config: springs.bouncy });

  return (
    <div
      style={{
        position: "absolute",
        left: 65,
        top: 430,
        width: 875,
        height: 550,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Phone base tilted slightly at bottom */}
      <div style={{ position: "absolute", bottom: 18 }}>
        <PhoneFrame width={540} height={300} tiltDeg={-2}>
          {/* Empty dashed slot */}
          <div
            style={{
              position: "absolute",
              inset: "46px 36px 26px 36px",
              borderRadius: 22,
              border: `4px dashed ${colors.muted}`,
              background: colors.surfaceAlt,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              opacity: Math.max(0.25, emptyPop),
            }}
          >
            <div style={{ fontFamily: font.mono, fontWeight: 700, fontSize: 30, color: colors.fg }}>
              0 RECENT APPS
            </div>
            {emptyPop > 0.3 && (
              <MonoBadge text="Rasa lega semu" bg={colors.accent} color={colors.fg} size={26} />
            )}
          </div>
        </PhoneFrame>
      </div>

      {/* 3 colorful app cards flying COMPLETELY OFF-SCREEN & fading to 0 so screen genuinely empties */}
      {cards.map((c, idx) => {
        const enter = spring({ frame: frame - idx * 4, fps, config: springs.snappy });
        const fly = interpolate(frame, [c.at, c.at + 22], [0, 1], {
          easing: Easing.in(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const y = 215 - fly * 680;
        const opacity = interpolate(frame, [c.at + 6, c.at + 20], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        if (opacity <= 0.01) return null;
        const CIcon = c.Icon;
        return (
          <div
            key={c.label}
            style={{
              position: "absolute",
              top: y,
              left: 437 - 92 + c.x,
              width: 184,
              height: 224,
              borderRadius: 26,
              background: c.bg,
              border: BORDER,
              boxShadow: SHADOW,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              transform: `rotate(${c.rot * (0.4 + 0.6 * fly)}deg) scale(${0.8 + 0.2 * enter})`,
              opacity: Math.min(1, enter * 1.4) * opacity,
            }}
          >
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: 20,
                background: "rgba(255,255,255,0.22)",
                border: `4px solid ${colors.fg}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CIcon size={46} color="#FFFFFF" strokeWidth={2.5} />
            </div>
            <div style={{ fontFamily: font.family, fontWeight: 800, fontSize: 32, color: "#FFFFFF" }}>
              {c.label}
            </div>
          </div>
        );
      })}

      {/* Sparkles when empty */}
      {emptyPop > 0.2 && (
        <>
          <div style={{ position: "absolute", top: 64, left: 105, opacity: emptyPop }}>
            <Sparkles size={48} color={colors.ram} strokeWidth={2.5} />
          </div>
          <div style={{ position: "absolute", top: 92, right: 110, opacity: emptyPop }}>
            <Sparkles size={44} color={colors.good} strokeWidth={2.5} />
          </div>
        </>
      )}
    </div>
  );
};

/** Scene 03 (FlowDiagram variant="phone-freeze"): Progressive 1-by-1 freeze + live CPU 18%->0% countdown + Android/iOS highlight. */
export const PhoneFreezeVisual: React.FC<{ frames: number }> = ({ frames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zzzBob = Math.sin(frame / 9) * 11;
  const androidAt = Math.round(frames * 0.48);
  const iosAt = Math.round(frames * 0.62);
  const androidLit = frame >= androidAt;
  const iosLit = frame >= iosAt;

  // CPU turun bertahap 18% -> 0% seiring 3 kartu membeku satu per satu
  const cpuPct = Math.round(
    interpolate(frame, [Math.round(frames * 0.08), Math.round(frames * 0.48)], [18, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const items = [
    { name: "Chat", warmBg: colors.ram, freezeAt: Math.round(frames * 0.1) },
    { name: "Sosmed", warmBg: colors.cpu, freezeAt: Math.round(frames * 0.24) },
    { name: "Catatan", warmBg: colors.good, freezeAt: Math.round(frames * 0.38) },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: 65,
        top: 430,
        width: 875,
        height: 550,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Android / iPhone pills menyala berurutan saat disebut VO */}
      <div style={{ display: "flex", gap: 18, marginBottom: 18 }}>
        <div style={{ transform: `scale(${androidLit ? 1.07 : 0.96})` }}>
          <MonoBadge
            text="Android"
            bg={androidLit ? colors.good : colors.surface}
            color={androidLit ? "#FFFFFF" : colors.fg}
            size={24}
          />
        </div>
        <div style={{ transform: `scale(${iosLit ? 1.07 : 0.96})` }}>
          <MonoBadge
            text="iPhone / iOS"
            bg={iosLit ? colors.freeze : colors.surface}
            color={iosLit ? "#FFFFFF" : colors.fg}
            size={24}
          />
        </div>
      </div>

      <div style={{ position: "relative" }}>
        <PhoneFrame width={540} height={390}>
          <div
            style={{
              position: "absolute",
              inset: "44px 20px 84px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
            }}
          >
            {items.map((item, i) => {
              const rot = (i - 1) * 5;
              const frozen = frame >= item.freezeAt;
              const fPop = spring({ frame: frame - item.freezeAt, fps, config: springs.bouncy });
              const flakeScale = frozen ? 0.5 + 0.5 * fPop : 0.2;
              const flakeSpin = frozen ? (1 - fPop) * 90 + Math.sin(frame * 0.08 + i) * 8 : 0;
              return (
                <div
                  key={item.name}
                  style={{
                    width: 146,
                    height: 215,
                    borderRadius: 22,
                    background: frozen
                      ? "linear-gradient(160deg, #E0F2FE 0%, #BAE6FD 55%, #7DD3FC 100%)"
                      : item.warmBg,
                    border: `5px solid ${frozen ? colors.freeze : colors.fg}`,
                    boxShadow: `5px 5px 0 ${colors.fg}`,
                    transform: `rotate(${rot}deg) scale(${frozen ? 0.95 + 0.07 * fPop : 0.94})`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 12,
                  }}
                >
                  <div style={{ transform: `scale(${flakeScale}) rotate(${flakeSpin}deg)` }}>
                    <Snowflake
                      size={58}
                      color={frozen ? colors.freeze : "rgba(255,255,255,0.65)"}
                      strokeWidth={2.5}
                    />
                  </div>
                  <div
                    style={{
                      fontFamily: font.family,
                      fontWeight: 800,
                      fontSize: 28,
                      color: frozen ? colors.fg : "#FFFFFF",
                    }}
                  >
                    {item.name}
                  </div>
                </div>
              );
            })}
          </div>
          {/* Bottom live CPU countdown -> FROZEN · 0% CPU */}
          <div
            style={{
              position: "absolute",
              bottom: 18,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <MonoBadge
              text={cpuPct === 0 ? "FROZEN · 0% CPU" : `MEMBEKUKAN · ${cpuPct}% CPU`}
              bg={cpuPct === 0 ? colors.freeze : colors.cpu}
              size={25}
            />
          </div>
        </PhoneFrame>

        {/* Floating Zzz bubble muncul begitu semua kartu membeku */}
        {cpuPct === 0 && (
          <div
            style={{
              position: "absolute",
              top: -18,
              right: -34,
              padding: "12px 22px",
              borderRadius: 28,
              background: colors.surface,
              border: BORDER,
              boxShadow: SHADOW_SM,
              fontFamily: font.mono,
              fontWeight: 800,
              fontSize: 34,
              color: colors.freeze,
              transform: `translateY(${zzzBob}px)`,
            }}
          >
            Zzz
          </div>
        )}
      </div>
    </div>
  );
};

/** Scene 04 (Analogy variant="office-runner"): Meja Kerja (RAM) <-> Gudang Arsip + animated runner + 2 MENIT. */
export const OfficeRunnerVisual: React.FC<{ frames: number }> = ({ frames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: springs.snappy });
  const runToStorage = interpolate(frame, [Math.round(frames * 0.35), Math.round(frames * 0.62)], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const runBack = interpolate(frame, [Math.round(frames * 0.72), Math.round(frames * 0.94)], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const runnerX = 165 + (runToStorage - runBack) * 430;
  const facingLeft = frame >= Math.round(frames * 0.72);
  const isRunning =
    (frame >= Math.round(frames * 0.35) && frame <= Math.round(frames * 0.62)) ||
    (frame >= Math.round(frames * 0.72) && frame <= Math.round(frames * 0.94));
  const bounce = isRunning ? Math.abs(Math.sin(frame * 0.7)) * 14 : 0;
  const shoutAt = Math.round(frames * 0.7);
  const shoutPop = spring({ frame: frame - shoutAt, fps, config: springs.bouncy });

  return (
    <div
      style={{
        position: "absolute",
        left: 65,
        top: 390,
        width: 875,
        height: 580,
        borderRadius: 34,
        border: BORDER,
        boxShadow: SHADOW,
        overflow: "hidden",
        display: "flex",
        opacity: Math.min(1, enter * 1.4),
        transform: `scale(${0.92 + 0.08 * enter})`,
      }}
    >
      {/* Left half: MEJA KERJA (istilah RAM baru muncul di Scene 05) */}
      <div
        style={{
          flex: 1,
          background: colors.ram,
          borderRight: BORDER,
          position: "relative",
          padding: 28,
        }}
      >
        <div style={{ fontFamily: font.family, fontWeight: 800, fontSize: 34, color: colors.fg, textAlign: "center" }}>
          MEJA KERJA
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
          <MonoBadge text="Siap ambil" bg={colors.surface} color={colors.fg} size={24} />
        </div>
        {/* Desk illustration */}
        <div
          style={{
            position: "absolute",
            bottom: 42,
            left: 36,
            right: 36,
            height: 92,
            borderRadius: 16,
            background: "#C96A2B",
            border: `5px solid ${colors.fg}`,
          }}
        />
      </div>

      {/* Right half: GUDANG ARSIP */}
      <div
        style={{
          flex: 1,
          background: colors.surfaceAlt,
          position: "relative",
          padding: 28,
        }}
      >
        <div style={{ fontFamily: font.family, fontWeight: 800, fontSize: 34, color: colors.fg, textAlign: "center" }}>
          GUDANG ARSIP
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
          <MonoBadge text="Bolak-balik!" bg={colors.fg} color="#FFFFFF" size={24} />
        </div>
        {/* Archive shelves */}
        <div
          style={{
            position: "absolute",
            bottom: 42,
            right: 34,
            width: 160,
            height: 240,
            borderRadius: 14,
            background: "#D6D3C9",
            border: `5px solid ${colors.fg}`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-evenly",
            padding: 12,
          }}
        >
          {[0, 1, 2].map((r) => (
            <div key={r} style={{ height: 42, borderRadius: 8, background: colors.surface, border: `3px solid ${colors.fg}` }} />
          ))}
        </div>
      </div>

      {/* Center 2 MENIT stopwatch pill */}
      <div
        style={{
          position: "absolute",
          top: 142,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 22px",
          borderRadius: 999,
          background: colors.surface,
          border: `5px solid ${colors.fg}`,
          boxShadow: SHADOW_SM,
        }}
      >
        <Timer size={28} color={colors.fg} strokeWidth={2.5} />
        <span style={{ fontFamily: font.mono, fontWeight: 800, fontSize: 24, color: colors.fg }}>
          2 MENIT
        </span>
      </div>

      {/* Shout bubble on return */}
      {shoutPop > 0.02 && (
        <div
          style={{
            position: "absolute",
            top: 222,
            left: 48,
            transform: `scale(${shoutPop})`,
          }}
        >
          <MonoBadge text="AMBIL LAGI!" bg={colors.error} size={26} />
        </div>
      )}

      {/* Animated mini employee carrying stacked folders */}
      <div
        style={{
          position: "absolute",
          bottom: 58 + bounce,
          left: runnerX,
          transform: `scaleX(${facingLeft ? -1 : 1})`,
          width: 140,
          height: 190,
        }}
      >
        <svg viewBox="0 0 140 190" width="140" height="190">
          {/* Legs */}
          <line x1="56" y1="136" x2={isRunning ? 32 : 48} y2="180" stroke={colors.fg} strokeWidth="9" strokeLinecap="round" />
          <line x1="74" y1="136" x2={isRunning ? 98 : 82} y2="180" stroke={colors.fg} strokeWidth="9" strokeLinecap="round" />
          {/* Body */}
          <rect x="44" y="74" width="42" height="66" rx="14" fill="#FFFFFF" stroke={colors.fg} strokeWidth="6" />
          <line x1="65" y1="80" x2="65" y2="122" stroke={colors.error} strokeWidth="6" strokeLinecap="round" />
          {/* Head */}
          <circle cx="65" cy="46" r="24" fill="#F5CFA8" stroke={colors.fg} strokeWidth="6" />
          <circle cx="74" cy="44" r="3.5" fill={colors.fg} />
          {/* Stacked folders in arms */}
          <rect x="80" y="66" width="50" height="16" rx="4" fill={colors.surface} stroke={colors.fg} strokeWidth="4" />
          <rect x="78" y="82" width="52" height="16" rx="4" fill={colors.accent} stroke={colors.fg} strokeWidth="4" />
          <rect x="82" y="98" width="48" height="16" rx="4" fill={colors.surface} stroke={colors.fg} strokeWidth="4" />
          {/* Sweat drops when running back */}
          {facingLeft && (
            <>
              <circle cx="32" cy="34" r="5" fill={colors.freeze} />
              <circle cx="24" cy="48" r="4" fill={colors.freeze} />
            </>
          )}
        </svg>
      </div>
    </div>
  );
};

/** Scene 05 (FlowDiagram variant="system-pipe"): 2-row tall hardware pipe: RAM Kosong -> CPU 95% (MUAT DARI NOL) -> Baterai Drop. */
export const SystemPipeVisual: React.FC<{ frames: number }> = ({ frames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cpuAt = Math.round(frames * 0.34);
  const batAt = Math.round(frames * 0.7);
  const cpuPop = spring({ frame: frame - cpuAt, fps, config: springs.bouncy });
  const batPop = spring({ frame: frame - batAt, fps, config: springs.snappy });
  const cpuShake = frame >= cpuAt ? Math.sin(frame * 1.8) * 3.5 : 0;
  const cpuLoad = Math.round(
    interpolate(frame, [cpuAt, cpuAt + 24], [12, 95], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  );
  const batLevel = Math.round(
    interpolate(frame, [batAt, batAt + 28], [76, 28], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 65,
        top: 410,
        width: 875,
        height: 580,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "8px 14px",
      }}
    >
      {/* Top Row: RAM / Memori -> X -> CPU Kerja Keras */}
      <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        {/* 1. RAM / Memori */}
        <div
          style={{
            flex: 1,
            height: 290,
            borderRadius: 28,
            background: colors.surface,
            border: `7px solid ${colors.ram}`,
            outline: `4px solid ${colors.fg}`,
            boxShadow: SHADOW,
            padding: 20,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
          }}
        >
          <div style={{ fontFamily: font.family, fontWeight: 800, fontSize: 32, color: colors.fg }}>
            RAM / Memori
          </div>
          <div
            style={{
              padding: "6px 26px",
              borderRadius: 16,
              background: colors.ram,
              border: `4px solid ${colors.fg}`,
              fontFamily: font.mono,
              fontWeight: 800,
              fontSize: 38,
              color: colors.fg,
            }}
          >
            RAM
          </div>
          <MonoBadge
            text={frame >= cpuAt ? "Kosong" : "Siap"}
            bg={frame >= cpuAt ? colors.surfaceAlt : colors.good}
            color={frame >= cpuAt ? colors.fg : "#FFFFFF"}
            size={24}
          />
        </div>

        {/* Red X connector */}
        <div
          style={{
            width: 66,
            height: 66,
            borderRadius: "50%",
            background: colors.error,
            border: `4px solid ${colors.fg}`,
            boxShadow: SHADOW_SM,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            transform: `scale(${0.65 + 0.35 * cpuPop})`,
          }}
        >
          <X size={38} color="#FFFFFF" strokeWidth={3.5} />
        </div>

        {/* 2. CPU Kerja Keras */}
        <div
          style={{
            flex: 1.15,
            height: 290,
            borderRadius: 28,
            background: colors.cpu,
            border: BORDER,
            boxShadow: SHADOW,
            padding: 20,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            transform: `scale(${0.94 + 0.08 * cpuPop}) translateX(${cpuShake}px)`,
          }}
        >
          <div style={{ fontFamily: font.family, fontWeight: 800, fontSize: 30, color: "#FFFFFF" }}>
            CPU Kerja Keras
          </div>
          <div style={{ fontFamily: font.mono, fontWeight: 800, fontSize: 46, color: "#FFFFFF" }}>
            CPU {cpuLoad}%
          </div>
          <div style={{ width: "86%", height: 18, borderRadius: 99, background: "rgba(255,255,255,0.28)", overflow: "hidden" }}>
            <div style={{ width: `${cpuLoad}%`, height: "100%", background: colors.accent }} />
          </div>
          <MonoBadge text="MUAT DARI NOL" bg={colors.accent} color={colors.fg} size={22} />
        </div>
      </div>

      {/* Downward arrow */}
      <div style={{ fontFamily: font.family, fontWeight: 900, fontSize: 42, color: colors.fg, lineHeight: 1 }}>↓</div>

      {/* Bottom Row: Wide Baterai Card — sinkron status Normal (hijau) -> Drop (merah) saat daya turun */}
      <div
        style={{
          width: "100%",
          height: 200,
          borderRadius: 28,
          background: colors.surface,
          border: `6px solid ${batLevel < 45 ? colors.error : colors.fg}`,
          boxShadow: SHADOW,
          padding: "20px 30px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
          transform: `scale(${0.94 + 0.06 * batPop})`,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ fontFamily: font.family, fontWeight: 800, fontSize: 34, color: colors.fg }}>
            {batLevel < 45 ? "Baterai Drop" : "Baterai Normal"}
          </div>
          <MonoBadge
            text={batLevel < 45 ? "BOROS DAYA!" : "DAYA AMAN"}
            bg={batLevel < 45 ? colors.error : colors.good}
            size={24}
          />
        </div>

        {/* Wide horizontal draining battery */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, maxWidth: 420 }}>
          <div
            style={{
              flex: 1,
              height: 92,
              borderRadius: 20,
              border: `5px solid ${colors.fg}`,
              background: colors.surfaceAlt,
              padding: 8,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${batLevel}%`,
                height: "100%",
                borderRadius: 12,
                background: batLevel < 45 ? colors.error : colors.good,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: font.mono,
                fontWeight: 800,
                fontSize: 36,
                color: colors.fg,
              }}
            >
              {batLevel}%
            </div>
          </div>
          <div style={{ width: 16, height: 42, borderRadius: "0 8px 8px 0", background: colors.fg }} />
        </div>
      </div>
    </div>
  );
};

/** Scene 06 (Analogy variant="auto-vs-error"): Hierarki jelas — Biarkan otomatis (utama) vs Baru di-swipe (pengecualian). */
export const AutoVsErrorVisual: React.FC<{ frames: number }> = ({ frames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rightAt = Math.round(frames * 0.48);
  const leftPop = spring({ frame: frame - 4, fps, config: springs.snappy });
  const rightPop = spring({ frame: frame - rightAt, fps, config: springs.bouncy });
  const rightActive = frame >= rightAt;
  const glitch = rightActive ? Math.sin(frame * 2.4) * 3 : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: 65,
        top: 410,
        width: 875,
        height: 550,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
      }}
    >
      {/* Left: Primary Rule — Biarkan otomatis (dominan & tetap terang) */}
      <div
        style={{
          flex: 1.3,
          height: 510,
          borderRadius: 32,
          background: colors.surface,
          border: `8px solid ${colors.good}`,
          outline: `4px solid ${colors.fg}`,
          boxShadow: SHADOW,
          padding: 28,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 18,
          opacity: rightActive ? 0.92 : Math.min(1, leftPop * 1.4),
          transform: `scale(${0.94 + 0.06 * leftPop})`,
        }}
      >
        <MonoBadge text="ATURAN UTAMA" bg={colors.good} size={24} />
        <div
          style={{
            width: 142,
            height: 142,
            borderRadius: "50%",
            background: colors.good,
            border: BORDER,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CheckCircle2 size={82} color="#FFFFFF" strokeWidth={2.5} />
        </div>
        <div style={{ fontFamily: font.family, fontWeight: 800, fontSize: 42, color: colors.fg, textAlign: "center", lineHeight: 1.12 }}>
          Biarkan otomatis
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ transform: `rotate(${frame * 3}deg)`, display: "flex" }}>
            <Cog size={32} color={colors.good} strokeWidth={2.5} />
          </div>
          <MonoBadge text="AUTO MEMORY" bg={colors.surfaceAlt} color={colors.fg} size={24} />
        </div>
      </div>

      {/* Right: Secondary Exception — Baru di-swipe (lebih ringkas) */}
      <div
        style={{
          flex: 0.9,
          height: 415,
          borderRadius: 28,
          background: colors.surface,
          border: `6px solid ${colors.error}`,
          outline: `4px solid ${colors.fg}`,
          boxShadow: SHADOW_SM,
          padding: 22,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          opacity: rightActive ? 1 : 0.4,
          transform: `scale(${rightActive ? 0.94 + 0.06 * rightPop : 0.92}) translateX(${glitch}px)`,
        }}
      >
        <MonoBadge text="PENGECUALIAN" bg={colors.surfaceAlt} color={colors.fg} size={22} />
        <div
          style={{
            width: 108,
            height: 108,
            borderRadius: "50%",
            background: colors.error,
            border: BORDER,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AlertTriangle size={60} color="#FFFFFF" strokeWidth={2.5} />
        </div>
        <div style={{ fontFamily: font.family, fontWeight: 800, fontSize: 34, color: colors.fg, textAlign: "center", lineHeight: 1.12 }}>
          Baru di-swipe
        </div>
        <MonoBadge text="MACET / ERROR" bg={colors.error} size={22} />
      </div>
    </div>
  );
};

/** Scene 07 (OutroLoop variant="phone-poll"): Phone with 2 poll buttons + TAHAN! stop hand. */
export const PhonePollOutroVisual: React.FC<{ frames: number; cta: string }> = ({ frames, cta }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: springs.snappy });
  const stopAt = Math.round(frames * 0.32);
  const stopPop = spring({ frame: frame - stopAt, fps, config: springs.bouncy });
  const poll1Pulse = frame >= Math.round(frames * 0.52) && frame < Math.round(frames * 0.74) ? 1.07 : 1;
  const poll2Pulse = frame >= Math.round(frames * 0.74) ? 1.07 : 1;

  return (
    <div
      style={{
        position: "absolute",
        left: 65,
        top: 410,
        width: 875,
        height: 580,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 22,
        opacity: Math.min(1, enter * 1.4),
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38 }}>
        <PhoneFrame width={370} height={430} tiltDeg={-4}>
          <div
            style={{
              position: "absolute",
              inset: "58px 24px 24px 24px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                width: "100%",
                padding: "20px 18px",
                borderRadius: 22,
                background: colors.ram,
                border: `5px solid ${colors.fg}`,
                boxShadow: SHADOW_SM,
                fontFamily: font.family,
                fontWeight: 800,
                fontSize: 30,
                color: colors.fg,
                textAlign: "center",
                transform: `scale(${poll1Pulse})`,
              }}
            >
              TIM SWIPE BERSIH
            </div>
            <div
              style={{
                width: "100%",
                padding: "20px 18px",
                borderRadius: 22,
                background: colors.cpu,
                border: `5px solid ${colors.fg}`,
                boxShadow: SHADOW_SM,
                fontFamily: font.family,
                fontWeight: 800,
                fontSize: 30,
                color: "#FFFFFF",
                textAlign: "center",
                transform: `scale(${poll2Pulse})`,
              }}
            >
              TIM BIARIN NUMPUK
            </div>
          </div>
        </PhoneFrame>

        {/* Stop hand + TAHAN! badge */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            transform: `scale(${0.7 + 0.3 * stopPop})`,
          }}
        >
          <MonoBadge text="TAHAN!" bg={colors.error} size={30} />
          <div
            style={{
              width: 170,
              height: 170,
              borderRadius: "50%",
              background: "#F5CFA8",
              border: BORDER,
              boxShadow: SHADOW,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <Hand size={92} color={colors.fg} strokeWidth={2.5} />
            <div
              style={{
                position: "absolute",
                top: -12,
                left: -12,
                width: 58,
                height: 58,
                borderRadius: "50%",
                background: colors.error,
                border: `4px solid ${colors.fg}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ban size={34} color="#FFFFFF" strokeWidth={3} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA pill */}
      <div
        style={{
          padding: "14px 32px",
          borderRadius: 999,
          background: colors.accent,
          border: `5px solid ${colors.fg}`,
          boxShadow: SHADOW_SM,
          fontFamily: font.family,
          fontWeight: 800,
          fontSize: 32,
          color: colors.fg,
          textAlign: "center",
        }}
      >
        {cta}
      </div>
    </div>
  );
};
