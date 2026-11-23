import React from "react";
import { Check } from "lucide-react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, font } from "../theme/tokens";
import { Icon, STROKE } from "./registry";
import { Bell } from "lucide-react";

/** QR gaya-QR: 3 penanda sudut + sel acak deterministik (bukan kode yang bisa dipindai). */
export const QrGlyph: React.FC<{ size: number; color?: string; bg?: string }> = ({
  size, color = "#0F172A", bg = "#F8FAFC",
}) => {
  const n = 13;
  const cell = size / n;
  const finder = (cx: number, cy: number) => (
    <g key={`${cx}${cy}`}>
      <rect x={cx * cell} y={cy * cell} width={cell * 4} height={cell * 4} fill={color} />
      <rect x={(cx + 0.7) * cell} y={(cy + 0.7) * cell} width={cell * 2.6} height={cell * 2.6} fill={bg} />
      <rect x={(cx + 1.3) * cell} y={(cy + 1.3) * cell} width={cell * 1.4} height={cell * 1.4} fill={color} />
    </g>
  );
  const dots: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const inFinder = (i < 5 && j < 5) || (i > n - 6 && j < 5) || (i < 5 && j > n - 6);
      if (inFinder) continue;
      if (((i * 7 + j * 13 + i * j * 5) % 11) % 2 === 0) {
        dots.push(<rect key={`${i}-${j}`} x={i * cell} y={j * cell} width={cell} height={cell} fill={color} />);
      }
    }
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <rect width={size} height={size} fill={bg} />
      {dots}
      {finder(0, 0)}
      {finder(n - 4, 0)}
      {finder(0, n - 4)}
    </svg>
  );
};

/**
 * Warung tahu crispy (hero object Hook): HP pembeli menggeser ke QR, lalu HP abang berbunyi.
 * Semua gerak dari frame; tak ada transisi CSS.
 */
export const Warung: React.FC<{ frames: number }> = ({ frames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sway = Math.sin(frame / 14) * 1.2;

  // HP pembeli masuk dari kiri dan berhenti di depan QR
  const phoneX = interpolate(frame, [0, 22], [-300, 262], {
    easing: Easing.out(Easing.cubic), extrapolateRight: "clamp",
  });
  const scan = interpolate(frame, [22, 52], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scanY = 70 + 190 * Math.abs(Math.sin(Math.min(1, scan) * Math.PI * 1.5));
  const okAt = 56;
  const ok = spring({ frame: frame - okAt, fps, config: { damping: 10, stiffness: 180 } });
  const bellAt = 64;
  const bell = spring({ frame: frame - bellAt, fps, config: { damping: 7, stiffness: 190 } });
  const shake = frame >= bellAt ? Math.sin((frame - bellAt) * 1.7) * 12 * Math.exp(-(frame - bellAt) / 16) : 0;
  const qMark = interpolate(frame, [Math.min(90, frames - 30), Math.min(110, frames - 12)], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", left: 135, top: 450, width: 900, height: 700, transformOrigin: "0 0", scale: "0.9" }}>
      {/* warung */}
      <svg width={900} height={700} viewBox="0 0 900 700" style={{ position: "absolute", inset: 0 }}>
        {/* bayangan lantai */}
        <ellipse cx={450} cy={650} rx={380} ry={26} fill="#000" opacity={0.25} />
        {/* tiang */}
        <rect x={150} y={190} width={16} height={430} fill="#475569" />
        <rect x={734} y={190} width={16} height={430} fill="#475569" />
        {/* meja */}
        <rect x={110} y={430} width={680} height={190} rx={18} fill="#1E293B" stroke={colors.muted} strokeWidth={6} />
        <rect x={110} y={430} width={680} height={36} rx={14} fill="#334155" />
        {/* kopi: papan nama */}
        <text x={450} y={555} textAnchor="middle" fill={colors.fg} fontFamily={font.family} fontWeight={800} fontSize={54} letterSpacing={2}>
          TAHU CRISPY
        </text>
        {/* tenda belang (bergoyang tipis) */}
        <g transform={`rotate(${sway} 450 190)`}>
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={i} x={90 + i * 90} y={96} width={90} height={110} fill={i % 2 === 0 ? colors.user : colors.fg} />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <circle key={`c${i}`} cx={135 + i * 90} cy={206} r={45} fill={i % 2 === 0 ? colors.user : colors.fg} />
          ))}
          <rect x={90} y={86} width={720} height={16} rx={8} fill="#7C2D12" opacity={0.55} />
        </g>
        {/* baki tahu */}
        <rect x={200} y={396} width={230} height={40} rx={10} fill="#64748B" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={214 + i * 42} y={364 + (i % 2) * 6} width={36} height={36} rx={8} fill="#F2C14E" stroke="#B7791F" strokeWidth={4} />
        ))}
      </svg>
      {/* standee QR di meja */}
      <div style={{ position: "absolute", left: 480, top: 262, width: 190, height: 220, background: "#F8FAFC", borderRadius: 14, border: `6px solid ${colors.data}`, padding: 12 }}>
        <QrGlyph size={158} />
        <div style={{ textAlign: "center", fontFamily: font.family, fontWeight: 800, fontSize: 26, color: "#0F172A", marginTop: 4 }}>QRIS</div>
      </div>
      {/* HP abang + bel */}
      <div style={{ position: "absolute", left: 706, top: 330, width: 84, height: 140, borderRadius: 16, background: "#1E293B", border: `6px solid ${colors.user}` }} />
      <div
        style={{
          position: "absolute", left: 706 - 22, top: 330 - 70, width: 100, height: 100, borderRadius: "50%",
          background: colors.data, border: `6px solid ${colors.bg}`, display: "flex", alignItems: "center", justifyContent: "center",
          scale: String(bell), rotate: `${shake}deg`,
        }}
      >
        <Icon icon={Bell} size={54} color={colors.fg} />
      </div>
      {/* HP pembeli */}
      <div
        style={{
          position: "absolute", left: phoneX, top: 170, width: 200, height: 340, borderRadius: 34,
          background: "#1E293B", border: `8px solid ${colors.user}`, overflow: "hidden",
          boxShadow: `0 0 60px ${colors.user}55`,
        }}
      >
        {/* bingkai kamera */}
        {[[16, 16], [124, 16], [16, 254], [124, 254]].map(([cx, cy], i) => (
          <div key={i} style={{ position: "absolute", left: cx, top: cy, width: 44, height: 44,
            borderTop: cy < 100 ? `${STROKE * 2}px solid ${colors.fg}` : undefined,
            borderBottom: cy > 100 ? `${STROKE * 2}px solid ${colors.fg}` : undefined,
            borderLeft: cx < 100 ? `${STROKE * 2}px solid ${colors.fg}` : undefined,
            borderRight: cx > 100 ? `${STROKE * 2}px solid ${colors.fg}` : undefined,
            borderRadius: 8 }} />
        ))}
        {ok < 0.05 && scan > 0 && (
          <div style={{ position: "absolute", left: 20, right: 20, top: scanY, height: 8, borderRadius: 4, background: colors.data, boxShadow: `0 0 24px ${colors.data}` }} />
        )}
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", scale: String(ok), opacity: Math.min(1, ok) }}>
          <div style={{ width: 110, height: 110, borderRadius: "50%", background: colors.data, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon icon={Check} size={64} color={colors.fg} />
          </div>
        </div>
      </div>
      {/* tanda tanya: uangnya lewat mana */}
      <svg width={900} height={700} viewBox="0 0 900 700" style={{ position: "absolute", inset: 0, opacity: qMark }}>
        <path d="M 400 170 C 470 20, 660 20, 746 300" fill="none" stroke={colors.user} strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" />
        <circle cx={585} cy={52} r={50} fill={colors.user} />
        <text x={585} y={74} textAnchor="middle" fontFamily={font.family} fontWeight={800} fontSize={72} fill={colors.bg}>?</text>
      </svg>
    </div>
  );
};
