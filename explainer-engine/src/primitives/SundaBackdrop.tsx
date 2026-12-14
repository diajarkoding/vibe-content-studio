import React, { createContext, useContext } from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, video } from "../theme/tokens";
import { useLayoutProfile } from "../theme/layoutProfiles";

export type BackdropId =
  | "dots"
  | "batik-circuit"
  | "wayang-cyber"
  | "pegunungan-signal"
  | "kujang-bambu"
  | "ornamen-wireframe";

export type SundaBackdropId = Exclude<BackdropId, "dots">;

const BG_FILES: Record<SundaBackdropId, string> = {
  "batik-circuit": "_shared/backgrounds/sunda-tech/bg-01-batik-circuit.png",
  "wayang-cyber": "_shared/backgrounds/sunda-tech/bg-02-wayang-cyber.png",
  "pegunungan-signal": "_shared/backgrounds/sunda-tech/bg-03-pegunungan-signal.png",
  "kujang-bambu": "_shared/backgrounds/sunda-tech/bg-04-kujang-bambu.png",
  "ornamen-wireframe": "_shared/backgrounds/sunda-tech/bg-05-ornamen-wireframe.png",
};

/** Context opsional agar episode.json / scene.background otomatis dipakai semua <Backdrop />. */
export const BackdropContext = createContext<BackdropId>("dots");
export const useBackdropVariant = (): BackdropId => useContext(BackdropContext);

/**
 * Background Sunda-Tech 9:16 yang motion-friendly (Ken Burns halus, drift organik,
 * sapuan cahaya lembut, + gradien ambient bawah untuk UI platform).
 */
export const SundaBackdrop: React.FC<{ variant: SundaBackdropId }> = ({ variant }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const { zones } = useLayoutProfile();
  const progress = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateRight: "clamp",
  });
  const wave = Math.sin(frame * 0.025);
  const pulse = (Math.sin(frame * 0.05) + 1) * 0.5;

  // Gerak kamera lembut per tema (selalu overscan >= 1.05 agar tepi tak pernah terbuka)
  let scale = 1.05;
  let tx = 0;
  let ty = 0;
  switch (variant) {
    case "batik-circuit":
      scale = 1.05 + progress * 0.045;
      tx = -progress * 18;
      ty = -progress * 14;
      break;
    case "wayang-cyber":
      scale = 1.05 + (wave * 0.5 + 0.5) * 0.03;
      tx = wave * 10;
      ty = -progress * 16;
      break;
    case "pegunungan-signal":
      scale = 1.06 + progress * 0.05;
      tx = wave * 8;
      ty = -progress * 28;
      break;
    case "kujang-bambu":
      scale = 1.05 + (wave * 0.5 + 0.5) * 0.035;
      tx = -wave * 8;
      ty = wave * 6;
      break;
    case "ornamen-wireframe":
      scale = 1.05 + progress * 0.04;
      tx = wave * 10;
      ty = -progress * 12;
      break;
  }

  const isOrnamen = variant === "ornamen-wireframe";

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg, overflow: "hidden" }}>
      {/* Untuk ornamen-wireframe: dot-grid berada DI BELAKANG ornamen & wireframe */}
      {isOrnamen && (
        <AbsoluteFill
          style={{
            backgroundImage: `radial-gradient(${colors.dot} 3.2px, transparent 3.6px)`,
            backgroundSize: "56px 56px",
            backgroundPosition: `${(frame * 0.35) % 56}px ${(frame * 0.2) % 56}px`,
            opacity: 0.72,
          }}
        />
      )}

      <Img
        src={staticFile(BG_FILES[variant])}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: isOrnamen ? 0.92 : 1,
          transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
          transformOrigin: "50% 50%",
        }}
      />

      {/* Sapuan cahaya hangat lembut agar latar terasa hidup tanpa mengganggu diagram */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(840px 680px at ${48 + wave * 8}% ${34 + Math.cos(frame * 0.02) * 5}%, rgba(255,255,255,${0.32 + pulse * 0.14}), transparent 72%)`,
        }}
      />

      {/* Aksen denyut halus untuk tema sinyal/sirkuit */}
      {(variant === "batik-circuit" || variant === "pegunungan-signal") && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(420px 420px at ${variant === "batik-circuit" ? "84% 48%" : "82% 18%"}, rgba(61,123,255,${0.03 + pulse * 0.045}), transparent 70%)`,
          }}
        />
      )}

      {/* Zona ambient bawah: gradien gelap halus untuk teks putih UI TikTok/Reels */}
      {zones.ambient.gradientMaxAlpha > 0 && (
        <AbsoluteFill
          style={{
            background: `linear-gradient(to bottom, transparent ${zones.ambient.gradientFrom}px, rgba(14,18,32,${zones.ambient.gradientMaxAlpha}) ${video.portrait.height}px)`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
