import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CheckCircle2, Fan, PowerOff, Smartphone } from "lucide-react";
import { colors, font } from "../theme/tokens";
import { useLayoutProfile } from "../theme/layoutProfiles";
import { Headline } from "./Headline";
import { ProceduralKeyframe } from "./ProceduralKeyframes";
import { Stage } from "./Stage";
import type { Scene } from "../schema/episode";

type StorySlide = NonNullable<Scene["storySlides"]>[number];
type SlideOverlayKind = StorySlide["overlay"];

export const resolveEpisodeMedia = (dir: string, file: string): string =>
  file.startsWith("_shared/") ? staticFile(file) : staticFile(`${dir}/${file}`);

/** Scrim kontras atas/bawah + Headline + CTA OutroLoop di atas konten full-bleed (2.5D maupun video). */
export const FullBleedChrome: React.FC<{ scene: Scene }> = ({ scene }) => {
  const { safeZone, zones } = useLayoutProfile();
  return (
    <>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to bottom, rgba(15, 23, 42, 0.62) 0%, transparent 22%), linear-gradient(to top, rgba(15, 23, 42, 0.78) 0%, rgba(15, 23, 42, 0.28) 30%, transparent 56%)",
          pointerEvents: "none",
        }}
      />
      {scene.onScreen && (
        <Headline text={scene.onScreen} mode="chip" />
      )}
      {scene.type === "OutroLoop" && (
        <div
          style={{
            position: "absolute",
            left: safeZone.left,
            width: safeZone.width,
            top: zones.stage.centerY + 260,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              padding: "18px 38px",
              borderRadius: 40,
              background: colors.user,
              color: colors.bg,
              fontFamily: font.family,
              fontWeight: font.weightBold,
              fontSize: 42,
              lineHeight: 1.15,
              textAlign: "center",
              boxShadow: "0 10px 28px rgba(0,0,0,0.28)",
            }}
          >
            {scene.cta}
          </div>
        </div>
      )}
    </>
  );
};

const cardStyle: React.CSSProperties = {
  width: 880,
  background: "#FAF8F2",
  border: `6px solid ${colors.fg}`,
  borderRadius: 34,
  boxShadow: `10px 10px 0 ${colors.fg}`,
  padding: "42px 44px",
  fontFamily: font.family,
  color: colors.fg,
};

const ComicOverlay: React.FC<{ kind: SlideOverlayKind; frame: number; dur: number }> = ({ kind, frame, dur }) => {
  const { fps } = useVideoConfig();
  const { zones } = useLayoutProfile();
  if (!kind || kind === "none") return null;

  const pop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 12, stiffness: 170 } });

  if (kind === "mitos-stamp") {
    const slamAt = Math.round(dur * 0.42);
    const stampP = spring({ frame: Math.max(0, frame - slamAt), fps, config: { damping: 10, stiffness: 220 } });
    if (frame < slamAt) return null;
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          top: zones.stage.centerY - 360,
          height: 720,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            transform: `rotate(-11deg) scale(${1.5 - 0.5 * stampP})`,
            opacity: Math.min(1, stampP * 1.4),
            border: "12px solid #E5484D",
            borderRadius: 24,
            padding: "18px 54px",
            background: "rgba(250, 248, 242, 0.94)",
            boxShadow: "0 14px 36px rgba(229, 72, 77, 0.38)",
            color: "#E5484D",
            fontFamily: font.family,
            fontWeight: 900,
            fontSize: 96,
            letterSpacing: 6,
          }}
        >
          ✗ MITOS
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: zones.stage.centerY,
        transform: `translateY(-50%) scale(${0.9 + 0.1 * pop})`,
        opacity: Math.min(1, pop * 1.5),
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      {kind === "drying-chart" && (() => {
        const barP = interpolate(frame, [18, Math.max(36, dur * 0.55)], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const stampP = spring({ frame: Math.max(0, frame - Math.round(dur * 0.48)), fps, config: { damping: 11, stiffness: 200 } });
        return (
          <div style={cardStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
              <div style={{ fontSize: 34, fontWeight: font.weightBold }}>Uji Pengeringan 24 Jam</div>
              <div
                style={{
                  transform: `rotate(-6deg) scale(${stampP})`,
                  border: "5px solid #22A06B",
                  borderRadius: 12,
                  padding: "6px 18px",
                  color: "#22A06B",
                  fontWeight: 900,
                  fontSize: 30,
                }}
              >
                ✓ FAKTA
              </div>
            </div>
            <div style={{ marginBottom: 26 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, fontWeight: font.weightBold, marginBottom: 10 }}>
                <span>Angin Biasa (Udara Terbuka)</span>
                <span style={{ color: "#22A06B" }}>7,6 ml</span>
              </div>
              <div style={{ height: 48, background: "#E5E7EB", borderRadius: 14, border: `4px solid ${colors.fg}`, overflow: "hidden" }}>
                <div style={{ width: `${100 * barP}%`, height: "100%", background: "#22A06B" }} />
              </div>
            </div>
            <div style={{ marginBottom: 26 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, fontWeight: font.weightBold, marginBottom: 10 }}>
                <span>Beras Putih Mentah</span>
                <span style={{ color: "#D9480F" }}>4,0 ml</span>
              </div>
              <div style={{ height: 48, background: "#E5E7EB", borderRadius: 14, border: `4px solid ${colors.fg}`, overflow: "hidden" }}>
                <div style={{ width: `${(4.0 / 7.6) * 100 * barP}%`, height: "100%", background: "#D9480F" }} />
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#475569", fontWeight: 600 }}>
              <span>Sumbu mulai dari 0 ml</span>
              <span>Sumber: Gazelle Sponge Test (2014) · iFixit</span>
            </div>
          </div>
        );
      })()}

      {kind === "jar-corrosion" && (
        <div style={{ ...cardStyle, display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 28, background: "#EFF6FF", borderRadius: 22, border: `4px solid ${colors.fg}`, padding: "22px 26px" }}>
            <svg width="130" height="145" viewBox="0 0 130 145">
              <rect x="28" y="10" width="74" height="18" rx="6" fill="#64748B" stroke="#0F172A" strokeWidth="4" />
              <rect x="20" y="28" width="90" height="106" rx="18" fill="#DBEAFE" stroke="#0F172A" strokeWidth="4" />
              <path d="M32 68 Q65 52 98 72 L98 120 Q65 128 32 118 Z" fill="#F59E0B" opacity="0.88" stroke="#0F172A" strokeWidth="3" />
              <path d="M36 88 Q65 76 92 94 L92 120 L36 120 Z" fill="#3B82F6" opacity="0.85" stroke="#0F172A" strokeWidth="3" />
              <circle cx="44" cy="48" r="5" fill="#0284C7" />
              <circle cx="84" cy="54" r="6" fill="#0284C7" />
              <circle cx="62" cy="44" r="4" fill="#0284C7" />
            </svg>
            <div>
              <div style={{ fontSize: 34, fontWeight: font.weightBold }}>Cucian Basah di Toples</div>
              <div style={{ fontSize: 26, color: "#1E40AF", fontWeight: 600, marginTop: 6 }}>Uap air nggak ke mana-mana, terjebak di dalam.</div>
            </div>
          </div>
          <div style={{ textAlign: "center", fontSize: 44, fontWeight: 900, lineHeight: 0.9 }}>=</div>
          <div style={{ display: "flex", alignItems: "center", gap: 28, background: "#FEF2F2", borderRadius: 22, border: `4px solid ${colors.fg}`, padding: "22px 26px" }}>
            <svg width="130" height="145" viewBox="0 0 130 145">
              <rect x="26" y="12" width="78" height="122" rx="14" fill="#166534" stroke="#0F172A" strokeWidth="4" />
              <rect x="44" y="34" width="42" height="38" rx="6" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
              <path d="M34 90 L58 90 L58 112" fill="none" stroke="#FBBF24" strokeWidth="4" />
              <path d="M96 52 L86 52 M96 102 L76 102" fill="none" stroke="#FBBF24" strokeWidth="4" />
              <circle cx="52" cy="96" r="14" fill="#B45309" opacity="0.88" />
              <circle cx="78" cy="84" r="10" fill="#D97706" opacity="0.85" />
              <circle cx="72" cy="108" r="7" fill="#38BDF8" />
            </svg>
            <div>
              <div style={{ fontSize: 34, fontWeight: font.weightBold }}>Mesin HP di Beras</div>
              <div style={{ fontSize: 26, color: "#B91C1C", fontWeight: 600, marginTop: 6 }}>Sisa air terjebak & bikin jalur mesin karatan.</div>
            </div>
          </div>
        </div>
      )}

      {kind === "safe-steps" && (() => {
        const steps = [
          { Icon: PowerOff, title: "1. Matikan HP Segera", sub: "Putus arus baterai sebelum korosi jalan" },
          { Icon: Smartphone, title: "2. Tepuk Port ke Bawah", sub: "Bantu tetesan air keluar dari lubang charger" },
          { Icon: Fan, title: "3. Anginkan 30 Menit – 24 Jam", sub: "Taruh di tempat kering & berangin" },
        ];
        return (
          <div style={cardStyle}>
            <div style={{ fontSize: 34, fontWeight: font.weightBold, marginBottom: 24 }}>Langkah Aman Resmi</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {steps.map((s, idx) => {
                const sp = spring({ frame: Math.max(0, frame - idx * 24), fps, config: { damping: 13, stiffness: 160 } });
                const I = s.Icon;
                return (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 20,
                      padding: "18px 22px",
                      borderRadius: 20,
                      background: "#ECFDF5",
                      border: `4px solid ${colors.fg}`,
                      opacity: Math.min(1, sp * 1.4),
                      transform: `translateY(${(1 - sp) * 16}px)`,
                    }}
                  >
                    <div style={{ width: 64, height: 64, borderRadius: 16, background: "#22A06B", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <I size={34} color="#FFFFFF" strokeWidth={2.6} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 30, fontWeight: font.weightBold }}>{s.title}</div>
                      <div style={{ fontSize: 23, color: "#334155", marginTop: 4 }}>{s.sub}</div>
                    </div>
                    <CheckCircle2 size={36} color="#22A06B" strokeWidth={2.8} />
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 20, fontSize: 22, color: "#475569", fontWeight: 600, textAlign: "right" }}>
              Panduan Resmi Apple Support (support.apple.com/en-us/102643)
            </div>
          </div>
        );
      })()}
    </div>
  );
};

const AtmosphereOverlay: React.FC<{ kind: StorySlide["atmosphere"]; frame: number; dur: number }> = ({
  kind,
  frame,
  dur,
}) => {
  if (kind === "none") return null;

  if (kind === "splash") {
    const drops = Array.from({ length: 10 }, (_, i) => {
      const t = Math.min(1, frame / Math.max(18, dur * 0.55));
      const angle = -Math.PI * 0.85 + (i / 9) * Math.PI * 0.7;
      const dist = (60 + (i % 3) * 45) * Math.sin(t * Math.PI * 0.85);
      const x = 540 + Math.cos(angle) * dist * 1.4;
      const y = 1180 + Math.sin(angle) * dist * 1.3 + t * t * 140;
      const op = Math.max(0, 1 - t) * 0.85;
      return { x, y, r: 6 + (i % 3) * 3, op };
    });
    return (
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {drops.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#BAE6FD" opacity={d.op} />
        ))}
      </svg>
    );
  }

  if (kind === "sunlight") {
    const shift = Math.sin(frame * 0.05) * 35;
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(620px 620px at ${780 + shift}px 220px, rgba(254, 240, 138, 0.28), transparent 70%)`,
          pointerEvents: "none",
        }}
      />
    );
  }

  if (kind === "fireflies") {
    const flies = Array.from({ length: 14 }, (_, i) => {
      const bx = 110 + ((i * 197) % 860);
      const by = 420 + ((i * 263) % 980);
      const x = bx + Math.sin(frame * 0.04 + i) * 28;
      const y = by + Math.cos(frame * 0.035 + i * 1.4) * 24;
      const op = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(frame * 0.12 + i * 1.7));
      return { x, y, r: 4 + (i % 3) * 2.5, op };
    });
    return (
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {flies.map((f, i) => (
          <g key={i} opacity={f.op}>
            <circle cx={f.x} cy={f.y} r={f.r * 2.6} fill="#FDE047" opacity={0.28} />
            <circle cx={f.x} cy={f.y} r={f.r} fill="#FEF08A" />
          </g>
        ))}
      </svg>
    );
  }

  if (kind === "danger") {
    const pulse = 0.18 + 0.16 * (0.5 + 0.5 * Math.sin(frame * 0.28));
    return (
      <AbsoluteFill
        style={{
          boxShadow: `inset 0 0 180px rgba(229, 72, 77, ${pulse})`,
          pointerEvents: "none",
        }}
      />
    );
  }

  const offset = (frame * 8) % 260;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }} opacity={0.45}>
      {[0, 1, 2].map((i) => {
        const y = 1320 + i * 42;
        const x = 180 + offset + i * 30;
        return (
          <path
            key={i}
            d={`M ${x} ${y} Q ${x + 90} ${y - 18}, ${x + 180} ${y} T ${x + 320} ${y}`}
            fill="none"
            stroke="#E0F2FE"
            strokeWidth={5}
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
};

const SlideLayer: React.FC<{ dir: string; slide: StorySlide; dur: number; isFirst: boolean }> = ({
  dir,
  slide,
  dur,
  isFirst,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fade = isFirst ? 1 : interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p = interpolate(frame, [0, Math.max(1, dur)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  let scale = 1.04;
  let tx = 0;
  let ty = 0;

  switch (slide.motion) {
    case "zoom-in":
      scale = 1.0 + 0.09 * p;
      break;
    case "zoom-out":
      scale = 1.09 - 0.08 * p;
      break;
    case "pan-left":
      scale = 1.08;
      tx = 26 - 52 * p;
      break;
    case "pan-right":
      scale = 1.08;
      tx = -26 + 52 * p;
      break;
    case "shake-zoom": {
      scale = 1.03 + 0.06 * p;
      const amp = Math.exp(-frame / 11);
      tx = Math.sin(frame * 1.9) * 14 * amp;
      ty = Math.cos(frame * 2.3) * 10 * amp;
      break;
    }
    case "flash-punch": {
      const punch = p > 0.45 ? 0.06 * Math.min(1, (p - 0.45) / 0.15) : 0;
      scale = 1.01 + 0.04 * p + punch;
      if (p > 0.48 && p < 0.62) {
        const amp = Math.exp(-((p - 0.48) * dur) / 8);
        tx = Math.sin(frame * 2.4) * 10 * amp;
      }
      break;
    }
  }

  const flashWhite =
    slide.motion === "flash-punch"
      ? interpolate(p, [0.42, 0.46, 0.50], [0, 0.92, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : 0;
  const flashBlack =
    slide.motion === "flash-punch"
      ? interpolate(p, [0.50, 0.54, 0.60], [0, 0.72, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : 0;

  const hasCardOverlay = Boolean(slide.overlay && slide.overlay !== "none" && slide.overlay !== "mitos-stamp");

  return (
    <AbsoluteFill style={{ opacity: fade, overflow: "hidden" }}>
      {slide.procedural ? (
        <div
          style={{
            width: "100%",
            height: "100%",
            transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
            filter: hasCardOverlay ? "brightness(0.45) blur(3px)" : undefined,
          }}
        >
          <ProceduralKeyframe id={slide.procedural} frame={frame} dur={dur} fps={fps} />
        </div>
      ) : slide.file ? (
        <Img
          src={resolveEpisodeMedia(dir, slide.file)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
            filter: hasCardOverlay ? "brightness(0.45) blur(3px)" : undefined,
          }}
        />
      ) : null}
      <AtmosphereOverlay kind={slide.atmosphere} frame={frame} dur={dur} />
      <ComicOverlay kind={slide.overlay} frame={frame} dur={dur} />
      {flashWhite > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(255,255,255,${flashWhite})` }} />}
      {flashBlack > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(10,12,20,${flashBlack})` }} />}
    </AbsoluteFill>
  );
};

/** Komponen animasi 2.5D prosedural: multi-beat ilustrasi + Ken Burns + partikel + kartu komik + scrim teks. */
export const Story25DScene: React.FC<{ dir: string; scene: Scene; frames: number }> = ({
  dir,
  scene,
  frames,
}) => {
  const slides = scene.storySlides ?? [];
  const totalW = slides.reduce((s, x) => s + x.weight, 0) || 1;
  let cursor = 0;
  const spans = slides.map((slide, i) => {
    const from = cursor;
    const dur = i === slides.length - 1 ? frames - from : Math.round((slide.weight / totalW) * frames);
    cursor += dur;
    const overlap = i === 0 ? 0 : 12;
    return { slide, from: Math.max(0, from - overlap), dur: dur + overlap, isFirst: i === 0 };
  });

  return (
    <Stage>
      {spans.map((sp, i) => (
        <Sequence key={i} from={sp.from} durationInFrames={sp.dur}>
          <SlideLayer dir={dir} slide={sp.slide} dur={sp.dur} isFirst={sp.isFirst} />
        </Sequence>
      ))}
      <FullBleedChrome scene={scene} />
    </Stage>
  );
};
