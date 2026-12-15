import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { font } from "../theme/tokens";

const INK = "#1E293B";
const SKIN = "#D99B72";
const SKIN_SHADOW = "#C27E55";
const SHIRT_ASEP = "#84A972";
const SHIRT_ASEP_DARK = "#6B8E5B";
const PANTS_DARK = "#334155";
const HIJAB_AMBU = "#F5E6C8";
const SHIRT_AMBU = "#D97757";
const SACK_BASE = "#C49A6C";
const SACK_DARK = "#9E7648";
const RICE_WHITE = "#FFFDF7";

type AsepMood = "panic" | "happy" | "sleepy" | "shock" | "tug";
type PhoneMode = "wet" | "off" | "skull" | "dry" | "clogged";

export type KeyframeAnimProps = {
  frame: number;
  dur: number;
  fps: number;
};

/** Karakter Mang Asep (peci hitam, kaos sage, celana gelap) yang dipakai konsisten di semua scene. */
const MangAsep: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  mood?: AsepMood;
  armLift?: number;
}> = ({ x, y, scale = 1, flipX = false, mood = "panic", armLift = 0 }) => {
  const sx = flipX ? -scale : scale;
  const mouthPath =
    mood === "panic" || mood === "shock"
      ? "M -18 14 Q 0 2 18 14 Q 14 34 0 34 Q -14 34 -18 14 Z"
      : mood === "happy" || mood === "tug"
        ? "M -20 14 Q 0 34 20 14 Z"
        : "M -14 18 Q 0 28 14 18";

  const browOffset = mood === "panic" || mood === "shock" ? -8 : mood === "sleepy" ? 4 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`}>
      {/* Badan & kaos sage */}
      <path
        d="M -78 110 C -84 62, -52 44, 0 44 C 52 44, 84 62, 78 110 L 68 250 L -68 250 Z"
        fill={SHIRT_ASEP}
        stroke={INK}
        strokeWidth={7}
        strokeLinejoin="round"
      />
      <path d="M -68 220 L 68 220 L 68 250 L -68 250 Z" fill={SHIRT_ASEP_DARK} opacity={0.45} />
      {/* Celana */}
      <path
        d="M -66 250 L 66 250 L 72 390 L 14 390 L 0 295 L -14 390 L -72 390 Z"
        fill={PANTS_DARK}
        stroke={INK}
        strokeWidth={7}
        strokeLinejoin="round"
      />
      {/* Lengan kiri */}
      <g transform={`rotate(${-18 - armLift * 18}, -66, 78)`}>
        <path
          d="M -72 68 L -138 142 L -114 164 L -56 104 Z"
          fill={SHIRT_ASEP}
          stroke={INK}
          strokeWidth={6}
          strokeLinejoin="round"
        />
        <circle cx={-132} cy={158} r={22} fill={SKIN} stroke={INK} strokeWidth={6} />
      </g>
      {/* Lengan kanan */}
      <g transform={`rotate(${16 + armLift * 18}, 66, 78)`}>
        <path
          d="M 72 68 L 140 138 L 116 160 L 56 104 Z"
          fill={SHIRT_ASEP}
          stroke={INK}
          strokeWidth={6}
          strokeLinejoin="round"
        />
        <circle cx={134} cy={154} r={22} fill={SKIN} stroke={INK} strokeWidth={6} />
      </g>
      {/* Leher */}
      <rect x={-22} y={14} width={44} height={40} rx={14} fill={SKIN_SHADOW} stroke={INK} strokeWidth={6} />
      {/* Kepala */}
      <g transform="translate(0, -44)">
        <circle cx={-64} cy={8} r={16} fill={SKIN} stroke={INK} strokeWidth={6} />
        <circle cx={64} cy={8} r={16} fill={SKIN} stroke={INK} strokeWidth={6} />
        <rect x={-60} y={-68} width={120} height={134} rx={54} fill={SKIN} stroke={INK} strokeWidth={7} />
        {/* Rambut samping */}
        <path d="M -60 -18 C -66 -46, -42 -68, 0 -68 C 42 -68, 66 -46, 60 -18 L 48 -30 L -48 -30 Z" fill={INK} />
        {/* Peci hitam */}
        <path
          d="M -64 -34 C -64 -92, -48 -108, 0 -108 C 48 -108, 64 -92, 64 -34 Z"
          fill="#18181B"
          stroke={INK}
          strokeWidth={7}
        />
        <path d="M -46 -88 Q 0 -98 46 -88" fill="none" stroke="#475569" strokeWidth={5} strokeLinecap="round" />
        {/* Alis */}
        <path
          d={`M -38 ${-24 + browOffset} Q -22 ${-32 + browOffset} -8 ${-22 + browOffset}`}
          fill="none"
          stroke={INK}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <path
          d={`M 8 ${-22 + browOffset} Q 22 ${-32 + browOffset} 38 ${-24 + browOffset}`}
          fill="none"
          stroke={INK}
          strokeWidth={6}
          strokeLinecap="round"
        />
        {/* Mata */}
        {mood === "sleepy" ? (
          <>
            <path d="M -36 -6 Q -22 4 -8 -6" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <path d="M 8 -6 Q 22 4 36 -6" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx={-22} cy={-6} rx={12} ry={mood === "shock" ? 16 : 13} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
            <ellipse cx={22} cy={-6} rx={12} ry={mood === "shock" ? 16 : 13} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
            <circle cx={-20} cy={-5} r={mood === "shock" ? 4.5 : 6} fill={INK} />
            <circle cx={20} cy={-5} r={mood === "shock" ? 4.5 : 6} fill={INK} />
          </>
        )}
        {/* Rona pipi */}
        <ellipse cx={-38} cy={12} rx={11} ry={6} fill="#F97316" opacity={0.28} />
        <ellipse cx={38} cy={12} rx={11} ry={6} fill="#F97316" opacity={0.28} />
        {/* Mulut */}
        <path d={mouthPath} fill={mood === "happy" ? "#FFFFFF" : "#7F1D1D"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      </g>
    </g>
  );
};

/** Karakter Si Ambu (kerudung krem, baju terakota, centong nasi). */
const SiAmbu: React.FC<{ x: number; y: number; scale?: number; tugAngle?: number }> = ({
  x,
  y,
  scale = 1,
  tugAngle = 0,
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${tugAngle}) scale(${scale})`}>
    {/* Badan & rok panjang berdiri di lantai */}
    <path
      d="M -72 104 C -76 58, -46 42, 0 42 C 46 42, 76 58, 72 104 L 84 265 L -84 265 Z"
      fill={SHIRT_AMBU}
      stroke={INK}
      strokeWidth={7}
      strokeLinejoin="round"
    />
    <path
      d="M -78 265 L 78 265 L 88 378 L -88 378 Z"
      fill="#475569"
      stroke={INK}
      strokeWidth={7}
      strokeLinejoin="round"
    />
    {/* Lengan kiri menarik karung */}
    <path
      d="M -68 72 L -150 116 L -142 146 L -54 108 Z"
      fill={SHIRT_AMBU}
      stroke={INK}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    <circle cx={-152} cy={132} r={21} fill={SKIN} stroke={INK} strokeWidth={6} />
    {/* Lengan kanan memegang centong */}
    <path
      d="M 68 74 L 128 110 L 114 138 L 54 108 Z"
      fill={SHIRT_AMBU}
      stroke={INK}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    <g transform="translate(128, 108) rotate(24)">
      <rect x={-7} y={-95} width={14} height={96} rx={7} fill="#F8FAFC" stroke={INK} strokeWidth={5} />
      <ellipse cx={0} cy={-110} rx={26} ry={34} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    </g>
    <circle cx={124} cy={124} r={21} fill={SKIN} stroke={INK} strokeWidth={6} />
    {/* Kerudung */}
    <path
      d="M -68 -108 C -76 -40, -82 32, -56 82 L 56 82 C 82 32, 76 -40, 68 -108 C 44 -138, -44 -138, -68 -108 Z"
      fill={HIJAB_AMBU}
      stroke={INK}
      strokeWidth={7}
      strokeLinejoin="round"
    />
    {/* Wajah */}
    <g transform="translate(0, -44)">
      <ellipse cx={0} cy={0} rx={48} ry={54} fill={SKIN} stroke={INK} strokeWidth={6} />
      <path d="M -30 -18 Q -18 -26 -6 -18" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d="M 6 -18 Q 18 -26 30 -18" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <circle cx={-18} cy={-4} r={6} fill={INK} />
      <circle cx={18} cy={-4} r={6} fill={INK} />
      <path d="M -16 18 Q 0 32 16 18" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    </g>
  </g>
);

/** Karung goni beras cokelat dengan tumpukan butir beras putih di bagian atas. */
const RiceSack: React.FC<{
  x: number;
  y: number;
  scale?: number;
  tilt?: number;
  withPhone?: boolean;
}> = ({ x, y, scale = 1, tilt = 0, withPhone = false }) => (
  <g transform={`translate(${x}, ${y}) rotate(${tilt}) scale(${scale})`}>
    <ellipse cx={0} cy={180} rx={145} ry={28} fill="#0F172A" opacity={0.18} />
    {/* Badan karung */}
    <path
      d="M -112 -92 C -144 10, -148 128, -110 176 L 110 176 C 148 128, 144 10, 112 -92 Z"
      fill={SACK_BASE}
      stroke={INK}
      strokeWidth={8}
      strokeLinejoin="round"
    />
    {/* Tekstur anyaman goni */}
    <path d="M -82 -20 Q 0 0 82 -20" fill="none" stroke={SACK_DARK} strokeWidth={5} opacity={0.55} />
    <path d="M -98 54 Q 0 76 98 54" fill="none" stroke={SACK_DARK} strokeWidth={5} opacity={0.55} />
    <path d="M -90 122 Q 0 140 90 122" fill="none" stroke={SACK_DARK} strokeWidth={5} opacity={0.55} />
    {/* Bibir karung tergulung */}
    <path
      d="M -124 -92 C -90 -122, 90 -122, 124 -92 C 130 -64, 96 -52, 0 -52 C -96 -52, -130 -64, -124 -92 Z"
      fill={SACK_DARK}
      stroke={INK}
      strokeWidth={7}
    />
    {/* Tumpukan beras */}
    <path
      d="M -96 -86 C -52 -136, 52 -136, 96 -86 C 58 -68, -58 -68, -96 -86 Z"
      fill={RICE_WHITE}
      stroke={INK}
      strokeWidth={6}
    />
    {[-52, -26, 4, 34, 58, -34, 18].map((rx, idx) => (
      <ellipse
        key={idx}
        cx={rx}
        cy={-90 - (idx % 3) * 10}
        rx={9}
        ry={4.5}
        transform={`rotate(${(idx % 2 === 0 ? 1 : -1) * 24}, ${rx}, ${-90 - (idx % 3) * 10})`}
        fill="#E2E8F0"
      />
    ))}
    {withPhone && (
      <g transform="translate(8, -126) rotate(14)">
        <rect x={-42} y={-88} width={84} height={154} rx={16} fill="#1E293B" stroke={INK} strokeWidth={7} />
        <rect x={-32} y={-74} width={64} height={124} rx={8} fill="#334155" />
        {/* Tertutup butiran beras di bagian bawah */}
        <path d="M -46 38 Q 0 22 46 38 L 46 72 L -46 72 Z" fill={RICE_WHITE} stroke={INK} strokeWidth={5} />
      </g>
    )}
  </g>
);

/** Prop HP serbaguna dengan ragam status layar. */
const PhoneProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  mode?: PhoneMode;
}> = ({ x, y, scale = 1, rotate = 0, mode = "wet" }) => {
  const screenColor =
    mode === "skull" ? "#450A0A" : mode === "dry" ? "#ECFDF5" : mode === "off" ? "#0F172A" : "#334155";
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <rect x={-64} y={-124} width={128} height={248} rx={24} fill="#0F172A" stroke={INK} strokeWidth={8} />
      <rect x={-52} y={-106} width={104} height={212} rx={14} fill={screenColor} stroke="#475569" strokeWidth={3} />
      <rect x={-18} y={-116} width={36} height={7} rx={4} fill="#64748B" />
      {mode === "wet" && (
        <>
          <path d="M -28 -36 Q 0 -64 28 -36" fill="none" stroke="#38BDF8" strokeWidth={7} strokeLinecap="round" />
          <circle cx={-16} cy={14} r={10} fill="#7DD3FC" />
          <circle cx={20} cy={-8} r={7} fill="#BAE6FD" />
        </>
      )}
      {mode === "skull" && (
        <g transform="translate(0, -6)">
          <circle cx={0} cy={-10} r={28} fill="#EF4444" stroke="#FEE2E2" strokeWidth={4} />
          <rect x={-16} y={10} width={32} height={18} rx={6} fill="#EF4444" />
          <circle cx={-11} cy={-12} r={6} fill="#450A0A" />
          <circle cx={11} cy={-12} r={6} fill="#450A0A" />
          <line x1={-6} y1={14} x2={-6} y2={26} stroke="#450A0A" strokeWidth={4} />
          <line x1={6} y1={14} x2={6} y2={26} stroke="#450A0A" strokeWidth={4} />
        </g>
      )}
      {mode === "dry" && (
        <g>
          <circle cx={0} cy={0} r={30} fill="#22A06B" />
          <path d="M -14 2 L -4 12 L 16 -10" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {mode === "clogged" && (
        <g transform="translate(0, 88)">
          <rect x={-26} y={0} width={52} height={14} rx={7} fill="#FACC15" stroke={INK} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

/** 1. Scene 01a: HP Mang Asep jatuh ke bak mandi keramik + karung beras tampak di dapur belakang. */
const KeyframeBakMandi: React.FC<KeyframeAnimProps> = ({ frame, dur, fps }) => {
  const dropP = spring({ frame, fps, config: { damping: 10, stiffness: 150 } });
  const splashR = interpolate(frame % 45, [0, 44], [0.85, 1.25]);
  const phoneY = interpolate(dropP, [0, 1], [960, 1275]);
  const armWave = Math.sin((frame / Math.max(1, dur)) * Math.PI * 6) * 0.45;

  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {/* Dinding kamar mandi atas & keramik */}
      <rect width={1080} height={1920} fill="#EAE4D3" />
      <rect x={68} y={66} width={380} height={110} rx={12} fill="#CBD5E1" stroke={INK} strokeWidth={6} />
      <line x1={68} y1={121} x2={448} y2={121} stroke={INK} strokeWidth={5} />
      <line x1={258} y1={66} x2={258} y2={176} stroke={INK} strokeWidth={5} />

      {/* Pintu kayu ke dapur belakang + karung beras di kejauhan */}
      <rect x={710} y={240} width={310} height={920} fill="#F5EFE2" stroke={INK} strokeWidth={8} />
      <rect x={690} y={220} width={350} height={36} fill="#92400E" stroke={INK} strokeWidth={6} />
      <rect x={710} y={256} width={110} height={880} fill="#B45309" stroke={INK} strokeWidth={6} />
      <RiceSack x={918} y={975} scale={0.56} />

      {/* Dinding keramik putih-biru */}
      <rect x={0} y={620} width={710} height={640} fill="#F8FAFC" stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((c) => (
        <line key={`vx-${c}`} x1={c * 142} y1={620} x2={c * 142} y2={1260} stroke="#CBD5E1" strokeWidth={4} />
      ))}
      {[0, 1, 2, 3].map((r) => (
        <line key={`hy-${r}`} x1={0} y1={620 + r * 160} x2={710} y2={620 + r * 160} stroke="#CBD5E1" strokeWidth={4} />
      ))}

      {/* Gayung di tepi bak */}
      <g transform="translate(152, 955)">
        <path d="M -56 -24 L 56 -24 L 44 46 L -44 46 Z" fill="#D6D3D1" stroke={INK} strokeWidth={6} />
        <rect x={50} y={-14} width={92} height={18} rx={9} fill="#D6D3D1" stroke={INK} strokeWidth={5} />
      </g>

      {/* Mang Asep panik di belakang bak */}
      <MangAsep x={555} y={760} scale={1.18} mood="panic" armLift={armWave} />

      {/* Bak mandi keramik biru */}
      <path d="M 0 1120 L 620 1005 L 1080 1245 L 1080 1920 L 0 1920 Z" fill="#7DD3FC" stroke={INK} strokeWidth={8} />
      <path d="M 0 1165 L 590 1060 L 945 1255 L 320 1560 L 0 1440 Z" fill="#0284C7" stroke={INK} strokeWidth={7} />
      <ellipse cx={390} cy={1275} rx={300} ry={135} fill="#38BDF8" opacity={0.78} />

      {/* Riak & cipratan air di sekitar HP */}
      <g transform={`translate(370, 1280) scale(${splashR})`}>
        <ellipse cx={0} cy={18} rx={210} ry={66} fill="none" stroke="#E0F2FE" strokeWidth={8} opacity={0.85} />
        <ellipse cx={0} cy={18} rx={138} ry={42} fill="none" stroke="#FFFFFF" strokeWidth={6} />
      </g>
      <PhoneProp x={360} y={phoneY} scale={0.96} rotate={-22} mode="wet" />
      <path
        d="M 215 1235 Q 250 1100 295 1190 Q 325 1060 365 1175 Q 420 1045 455 1195 Q 505 1110 535 1245 Z"
        fill="#E0F2FE"
        stroke="#0284C7"
        strokeWidth={5}
        opacity={0.92}
      />
    </svg>
  );
};

/** 2. Scene 01b: Mang Asep menancapkan HP basah ke dalam karung beras di dapur. */
const KeyframeKuburBeras: React.FC<KeyframeAnimProps> = ({ frame, fps }) => {
  const push = spring({ frame, fps, config: { damping: 11, stiffness: 170 } });
  const handOffset = interpolate(push, [0, 1], [-45, 16]);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <rect width={1080} height={1920} fill="#F3E9D7" />
      {/* Rak dapur belakang */}
      <rect x={70} y={240} width={940} height={26} rx={10} fill="#B45309" stroke={INK} strokeWidth={6} />
      <rect x={140} y={136} width={90} height={104} rx={14} fill="#FDE68A" stroke={INK} strokeWidth={5} />
      <rect x={260} y={156} width={76} height={84} rx={12} fill="#FCA5A5" stroke={INK} strokeWidth={5} />
      <rect x={820} y={142} width={110} height={98} rx={14} fill="#BFDBFE" stroke={INK} strokeWidth={5} />

      {/* Meja lantai kayu hangat */}
      <rect x={0} y={1220} width={1080} height={700} fill="#D6B288" stroke={INK} strokeWidth={7} />

      {/* Mang Asep membungkuk panik di belakang karung */}
      <MangAsep x={530} y={620} scale={1.15} mood="panic" armLift={0.5} />

      {/* Karung goni beras besar di fokus utama */}
      <g transform={`translate(0, ${handOffset * 0.2})`}>
        <RiceSack x={540} y={1080} scale={1.58} withPhone />
      </g>

      {/* Garis aksi komik & tetesan air dari HP */}
      <path d="M 410 730 L 460 805 M 690 730 L 640 805" stroke="#EF4444" strokeWidth={8} strokeLinecap="round" />
      <circle cx={435} cy={870} r={12} fill="#38BDF8" stroke={INK} strokeWidth={4} />
      <circle cx={675} cy={890} r={10} fill="#38BDF8" stroke={INK} strokeWidth={4} />
    </svg>
  );
};

/** 3. Scene 02a: Time-lapse siang bajak sawah dan naik kerbau. */
const KeyframeBajakSawah: React.FC<KeyframeAnimProps> = ({ frame, dur }) => {
  const cloudShift = (frame * 2.2) % 340;
  const clockAngle = (frame / Math.max(1, dur)) * 360 * 3;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1100} fill="url(#skyDay)" />
      <circle cx={860} cy={360} r={88} fill="#FDE047" stroke={INK} strokeWidth={6} />
      {/* Awan bergerak */}
      <g transform={`translate(${cloudShift - 120}, 320)`} fill="#FFFFFF" stroke={INK} strokeWidth={5}>
        <ellipse cx={160} cy={60} rx={95} ry={40} />
        <ellipse cx={225} cy={45} rx={72} ry={34} />
      </g>
      <g transform={`translate(${1080 - cloudShift * 0.8}, 470)`} fill="#FFFFFF" stroke={INK} strokeWidth={5}>
        <ellipse cx={0} cy={0} rx={110} ry={44} />
      </g>

      {/* Pegunungan Sunda */}
      <path d="M -40 940 L 260 660 L 580 920 L 840 690 L 1120 940 Z" fill="#15803D" stroke={INK} strokeWidth={7} />
      {/* Sawah terasering hijau */}
      <path d="M 0 900 Q 540 840 1080 920 L 1080 1240 L 0 1240 Z" fill="#65A30D" stroke={INK} strokeWidth={6} />
      <path d="M 0 1080 Q 540 1020 1080 1100 L 1080 1920 L 0 1920 Z" fill="#84CC16" stroke={INK} strokeWidth={6} />
      <path d="M 0 1260 Q 540 1210 1080 1280 L 1080 1920 L 0 1920 Z" fill="#A16207" opacity={0.42} />

      {/* Kerbau abu-abu + Mang Asep membajak */}
      <g transform="translate(380, 1085)">
        <ellipse cx={0} cy={120} rx={170} ry={34} fill="#0F172A" opacity={0.2} />
        {/* Kaki kerbau */}
        <rect x={-110} y={35} width={32} height={95} rx={12} fill="#475569" stroke={INK} strokeWidth={6} />
        <rect x={-35} y={40} width={32} height={90} rx={12} fill="#64748B" stroke={INK} strokeWidth={6} />
        <rect x={55} y={40} width={32} height={90} rx={12} fill="#475569" stroke={INK} strokeWidth={6} />
        <rect x={112} y={35} width={32} height={95} rx={12} fill="#64748B" stroke={INK} strokeWidth={6} />
        {/* Badan kerbau */}
        <rect x={-135} y={-68} width={290} height={138} rx={62} fill="#64748B" stroke={INK} strokeWidth={8} />
        {/* Kepala & tanduk kerbau */}
        <g transform="translate(-155, -24)">
          <path d="M -25 -52 C -78 -104, -108 -70, -74 -26" fill="none" stroke="#1E293B" strokeWidth={18} strokeLinecap="round" />
          <path d="M 22 -52 C 74 -104, 104 -70, 70 -26" fill="none" stroke="#1E293B" strokeWidth={18} strokeLinecap="round" />
          <rect x={-52} y={-36} width={104} height={96} rx={36} fill="#475569" stroke={INK} strokeWidth={7} />
          <circle cx={-18} cy={-4} r={7} fill="#FFFFFF" />
          <circle cx={18} cy={-4} r={7} fill="#FFFFFF" />
        </g>
      </g>
      <MangAsep x={755} y={960} scale={0.96} flipX mood="happy" />

      {/* Indikator jam time-lapse berputar */}
      <g transform="translate(185, 535)">
        <circle cx={0} cy={0} r={72} fill="#FFFBEB" stroke={INK} strokeWidth={8} />
        <line x1={0} y1={0} x2={0} y2={-42} stroke="#DC2626" strokeWidth={8} strokeLinecap="round" transform={`rotate(${clockAngle})`} />
        <line x1={0} y1={0} x2={28} y2={0} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${clockAngle * 0.2})`} />
        <circle cx={0} cy={0} r={8} fill={INK} />
      </g>
    </svg>
  );
};

/** 4. Scene 02b: Malam di pos ronda bambu sambil menunggu HP di beras. */
const KeyframePosRonda: React.FC<KeyframeAnimProps> = ({ frame }) => {
  const glow = 0.28 + 0.1 * Math.sin(frame * 0.18);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <rect width={1080} height={1920} fill="#0F172A" />
      <rect width={1080} height={1240} fill="#1E1B4B" />
      {/* Bulan sabit & bintang */}
      <circle cx={850} cy={380} r={62} fill="#FEF08A" />
      <circle cx={878} cy={365} r={54} fill="#1E1B4B" />
      {[
        [180, 320],
        [340, 260],
        [520, 340],
        [680, 290],
        [230, 480],
      ].map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r={6} fill="#FEF9C3" opacity={0.75} />
      ))}

      {/* Tanah desa malam */}
      <rect x={0} y={1180} width={1080} height={740} fill="#14532D" stroke={INK} strokeWidth={7} />

      {/* Pos ronda bambu */}
      <g transform="translate(540, 880)">
        {/* Tiang bambu */}
        <rect x={-290} y={-210} width={34} height={540} fill="#A16207" stroke={INK} strokeWidth={7} />
        <rect x={256} y={-210} width={34} height={540} fill="#A16207" stroke={INK} strokeWidth={7} />
        {/* Lantai bale-bale */}
        <rect x={-330} y={170} width={660} height={46} rx={10} fill="#CA8A04" stroke={INK} strokeWidth={7} />
        <rect x={-310} y={216} width={620} height={114} fill="#713F12" stroke={INK} strokeWidth={7} />
        {/* Atap genteng */}
        <path d="M -390 -180 L 0 -360 L 390 -180 Z" fill="#9A3412" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        {/* Bohlam kuning */}
        <line x1={0} y1={-205} x2={0} y2={-130} stroke={INK} strokeWidth={6} />
        <circle cx={0} cy={-110} r={180} fill="#FDE047" opacity={glow} />
        <circle cx={0} cy={-110} r={24} fill="#FEF08A" stroke={INK} strokeWidth={5} />
      </g>

      {/* Mang Asep duduk mengantuk di pos ronda */}
      <MangAsep x={530} y={845} scale={0.95} mood="sleepy" />

      {/* Kentongan bambu */}
      <rect x={800} y={770} width={44} height={150} rx={14} fill="#B45309" stroke={INK} strokeWidth={6} />
    </svg>
  );
};

/** 5. Scene 02c: Pagi hari Mang Asep menyalakan HP, layar kedip lalu muncul ikon mati total. */
const KeyframeMatiTotal: React.FC<KeyframeAnimProps> = ({ frame, dur }) => {
  const p = frame / Math.max(1, dur);
  const mode: PhoneMode = p < 0.44 ? "off" : "skull";
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <rect width={1080} height={1920} fill="#FEF3C7" />
      {/* Jendela kayu + sinar pagi */}
      <rect x={110} y={320} width={330} height={420} fill="#BAE6FD" stroke="#92400E" strokeWidth={14} />
      <line x1={275} y1={320} x2={275} y2={740} stroke="#92400E" strokeWidth={10} />
      <line x1={110} y1={530} x2={440} y2={530} stroke="#92400E" strokeWidth={10} />
      <polygon points="110,740 440,320 960,1260 220,1260" fill="#FDE68A" opacity={0.34} />

      {/* Tikar & karung beras di samping */}
      <rect x={0} y={1180} width={1080} height={740} fill="#D97706" opacity={0.28} />
      <rect x={70} y={1195} width={940} height={240} rx={24} fill="#FCD34D" stroke={INK} strokeWidth={7} />
      <RiceSack x={845} y={1120} scale={0.86} />

      {/* Mang Asep syok melihat HP mati total */}
      <MangAsep x={360} y={840} scale={1.12} mood="shock" />
      <PhoneProp x={575} y={965} scale={1.45} rotate={-8} mode={mode} />

      {mode === "skull" && (
        <g stroke="#EF4444" strokeWidth={8} strokeLinecap="round">
          <line x1={690} y1={820} x2={750} y2={785} />
          <line x1={710} y1={910} x2={780} y2={910} />
          <line x1={690} y1={1000} x2={750} y2={1035} />
        </g>
      )}
    </svg>
  );
};

/** 6. Scene 03: Close-up karung beras + uap lembap merah (ruang tengah bersih untuk stempel MITOS). */
const KeyframeMitosBeras: React.FC<KeyframeAnimProps> = ({ frame }) => {
  const wave = Math.sin(frame * 0.14) * 14;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <rect width={1080} height={1920} fill="#F5EDE0" />
      <circle cx={540} cy={920} r={430} fill="#FECACA" opacity={0.45} />
      <RiceSack x={540} y={1110} scale={1.8} withPhone />
      {/* Uap lembap terperangkap di sekitar karung */}
      {[-150, 0, 150].map((dx, i) => (
        <path
          key={i}
          d={`M ${540 + dx} 760 Q ${505 + dx + wave} 670 ${540 + dx} 580 Q ${575 + dx - wave} 500 ${540 + dx} 420`}
          fill="none"
          stroke="#EF4444"
          strokeWidth={10}
          strokeLinecap="round"
          opacity={0.55}
        />
      ))}
    </svg>
  );
};

/** 7. Scene 04: Latar perbandingan udara terbuka (angin) vs beras lembap (untuk overlay drying-chart). */
const KeyframeTes24Jam: React.FC<KeyframeAnimProps> = ({ frame }) => {
  const breezeX = (frame * 6) % 180;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {/* Split latar kiri hijau segar vs kanan jingga lembap */}
      <rect x={0} y={0} width={540} height={1920} fill="#D1FAE5" />
      <rect x={540} y={0} width={540} height={1920} fill="#FFEDD5" />
      <line x1={540} y1={0} x2={540} y2={1920} stroke={INK} strokeWidth={8} />

      {/* Sisi kiri: HP di meja berangin */}
      <rect x={60} y={1190} width={420} height={120} rx={20} fill="#A7F3D0" stroke={INK} strokeWidth={6} />
      <PhoneProp x={270} y={1080} scale={1.1} rotate={6} mode="dry" />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M ${80 + breezeX * 0.4} ${520 + i * 90} Q ${200 + breezeX * 0.4} ${490 + i * 90} ${340 + breezeX * 0.4} ${520 + i * 90}`}
          fill="none"
          stroke="#059669"
          strokeWidth={9}
          strokeLinecap="round"
        />
      ))}

      {/* Sisi kanan: HP tenggelam di karung beras */}
      <RiceSack x={810} y={1150} scale={1.18} withPhone />
      <circle cx={720} cy={620} r={16} fill="#EA580C" opacity={0.45} />
      <circle cx={880} cy={540} r={22} fill="#EA580C" opacity={0.35} />
    </svg>
  );
};

/** 8. Scene 05: Macro lubang charger penuh debu pati + adonan gorengan + kartu peringatan Apple Support. */
const KeyframeAdonanGorengan: React.FC<KeyframeAnimProps> = ({ frame }) => {
  const drip = Math.sin(frame * 0.16) * 8;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <rect width={1080} height={1920} fill="#FFFBEB" />
      <circle cx={540} cy={780} r={420} fill="#FEF3C7" />

      {/* Bagian bawah HP zoom-in besar menunjukkan port charger */}
      <g transform="translate(540, 690)">
        <rect x={-320} y={-220} width={640} height={310} rx={64} fill="#1E293B" stroke={INK} strokeWidth={12} />
        <rect x={-290} y={-210} width={580} height={190} rx={36} fill="#334155" />
        {/* Lubang speaker kiri kanan */}
        {[-210, -172, -134, 134, 172, 210].map((lx, idx) => (
          <circle key={idx} cx={lx} cy={38} r={11} fill="#0F172A" />
        ))}
        {/* Lubang port charger utama */}
        <rect x={-86} y={14} width={172} height={48} rx={24} fill="#0F172A" stroke="#64748B" strokeWidth={5} />
        {/* Adonan pati + air mengental & menetes */}
        <path
          d={`M -72 28 C -56 12, 48 14, 72 28 C 82 54, 48 92, 26 ${126 + drip} C 12 ${154 + drip}, -12 ${152 + drip}, -22 108 C -46 84, -84 62, -72 28 Z`}
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth={7}
        />
        {/* Butiran tepung pati putih */}
        <circle cx={-38} cy={36} r={9} fill="#FFFFFF" />
        <circle cx={24} cy={46} r={11} fill="#FFFFFF" />
        <circle cx={-8} cy={68} r={7} fill="#FFFFFF" />
      </g>

      {/* Kartu peringatan bergaya Apple Support di zona aman */}
      <g transform="translate(540, 1110)">
        <rect x={-410} y={-135} width={820} height={270} rx={28} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        <rect x={-410} y={-135} width={820} height={64} rx={24} fill="#EF4444" stroke={INK} strokeWidth={8} />
        <text x={0} y={-92} textAnchor="middle" fill="#FFFFFF" fontFamily={font.family} fontWeight={800} fontSize={30}>
          PERINGATAN RESMI APPLE SUPPORT
        </text>
        <text x={0} y={10} textAnchor="middle" fill={INK} fontFamily={font.family} fontWeight={800} fontSize={36}>
          &quot;Don&apos;t put your iPhone in a bag of rice.&quot;
        </text>
        <text x={0} y={66} textAnchor="middle" fill="#B91C1C" fontFamily={font.family} fontWeight={700} fontSize={26}>
          Partikel pati beras bisa merusak komponen port charger.
        </text>
      </g>
    </svg>
  );
};

/** 9. Scene 06: Toples lembap vs mesin PCB berkarat (latar belakang untuk overlay jar-corrosion). */
const KeyframeToplesKarat: React.FC<KeyframeAnimProps> = ({ frame }) => {
  const pulse = 0.8 + 0.2 * Math.sin(frame * 0.15);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <rect width={1080} height={1920} fill="#E0F2FE" />
      <rect x={0} y={960} width={1080} height={960} fill="#FEF2F2" />

      {/* Jalur PCB besar di latar */}
      <g stroke="#15803D" strokeWidth={18} fill="none" opacity={0.38}>
        <path d="M 80 1120 L 320 1120 L 420 1240 L 980 1240" />
        <path d="M 120 1440 L 480 1440 L 580 1320 L 960 1320" />
      </g>
      <circle cx={420} cy={1240} r={54 * pulse} fill="#D97706" opacity={0.35} />
      <circle cx={580} cy={1320} r={42 * pulse} fill="#B45309" opacity={0.38} />
    </svg>
  );
};

/** 10. Scene 07a: Meja kayu + kipas angin biru meniup HP kering (latar bersih untuk overlay safe-steps). */
const KeyframeLangkahAman: React.FC<KeyframeAnimProps> = ({ frame }) => {
  const spin = frame * 26;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <rect width={1080} height={1920} fill="#ECFDF5" />
      <rect x={0} y={1280} width={1080} height={640} fill="#D6B288" stroke={INK} strokeWidth={7} />

      {/* Kipas angin meja biru */}
      <g transform="translate(275, 1120)">
        <rect x={-72} y={120} width={144} height={28} rx={12} fill="#1D4ED8" stroke={INK} strokeWidth={6} />
        <rect x={-16} y={40} width={32} height={84} fill="#60A5FA" stroke={INK} strokeWidth={6} />
        <circle cx={0} cy={0} r={126} fill="#DBEAFE" stroke={INK} strokeWidth={8} />
        <g transform={`rotate(${spin})`}>
          {[0, 120, 240].map((deg) => (
            <ellipse key={deg} cx={0} cy={-54} rx={26} ry={48} transform={`rotate(${deg})`} fill="#2563EB" stroke={INK} strokeWidth={5} />
          ))}
        </g>
        <circle cx={0} cy={0} r={24} fill="#1E40AF" stroke={INK} strokeWidth={5} />
      </g>

      {/* HP kering di atas kain lap bersih */}
      <rect x={540} y={1210} width={340} height={60} rx={16} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      <PhoneProp x={710} y={1145} scale={0.95} rotate={-14} mode="dry" />
    </svg>
  );
};

/** 11. Scene 07b: Larangan pengering rambut karena merusak segel tahan air HP. */
const KeyframeJanganHairdryer: React.FC<KeyframeAnimProps> = ({ frame }) => {
  const heatPulse = Math.sin(frame * 0.3) * 12;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <rect width={1080} height={1920} fill="#FEF2F2" />

      {/* Hair dryer */}
      <g transform="translate(310, 740) rotate(-12)">
        <rect x={-120} y={-55} width={220} height={110} rx={44} fill="#EC4899" stroke={INK} strokeWidth={8} />
        <rect x={92} y={-40} width={78} height={80} rx={12} fill="#F472B6" stroke={INK} strokeWidth={8} />
        <rect x={-55} y={48} width={64} height={160} rx={22} fill="#DB2777" stroke={INK} strokeWidth={8} />
      </g>

      {/* Gelombang panas merah-oranye */}
      {[-45, 0, 45].map((dy, i) => (
        <path
          key={i}
          d={`M 480 ${750 + dy} Q ${560 + heatPulse} ${725 + dy} 640 ${750 + dy}`}
          fill="none"
          stroke="#F97316"
          strokeWidth={12}
          strokeLinecap="round"
        />
      ))}

      {/* HP dengan segel karet memerah */}
      <PhoneProp x={770} y={790} scale={1.25} rotate={12} mode="skull" />

      {/* Tanda larangan merah besar + label aman */}
      <g transform="translate(540, 790)">
        <circle cx={0} cy={0} r={240} fill="none" stroke="#DC2626" strokeWidth={28} opacity={0.86} />
        <line x1={-170} y1={-170} x2={170} y2={170} stroke="#DC2626" strokeWidth={28} strokeLinecap="round" opacity={0.86} />
      </g>
      <rect x={210} y={1120} width={660} height={92} rx={22} fill="#DC2626" stroke={INK} strokeWidth={7} />
      <text x={540} y={1180} textAnchor="middle" fill="#FFFFFF" fontFamily={font.family} fontWeight={900} fontSize={40}>
        PANAS = SEGEL HP RUSAK
      </text>
    </svg>
  );
};

/** 12. Scene 08: Outro komik Mang Asep dan Si Ambu tarik-tarikan karung beras + HP aman di depan kipas. */
const KeyframeRebutanBeras: React.FC<KeyframeAnimProps> = ({ frame }) => {
  const tug = Math.sin(frame * 0.22) * 14;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <rect width={1080} height={1920} fill="#F5EFE2" />
      {/* Dinding dan jendela dapur hangat */}
      <rect x={120} y={300} width={290} height={230} rx={16} fill="#BAE6FD" stroke="#92400E" strokeWidth={10} />
      <line x1={265} y1={300} x2={265} y2={530} stroke="#92400E" strokeWidth={8} />
      <line x1={120} y1={415} x2={410} y2={415} stroke="#92400E" strokeWidth={8} />
      <rect x={0} y={1210} width={1080} height={710} fill="#D6B288" stroke={INK} strokeWidth={7} />

      {/* Mang Asep menarik ke kiri, Si Ambu menarik ke kanan */}
      <MangAsep x={225 + tug} y={840} scale={1.04} mood="tug" armLift={0.3} />
      <SiAmbu x={755 + tug} y={845} scale={1.03} tugAngle={tug * 0.25} />

      {/* Karung beras di tengah ikut bergoyang */}
      <RiceSack x={485 + tug} y={1080} scale={1.08} tilt={tug * 0.4} />

      {/* Meja depan bawah dengan kipas kecil & HP kering aman */}
      <g transform="translate(815, 1345)">
        <rect x={-165} y={40} width={330} height={125} rx={18} fill="#B45309" stroke={INK} strokeWidth={6} />
        <rect x={-94} y={24} width={76} height={18} rx={8} fill="#1D4ED8" stroke={INK} strokeWidth={5} />
        <rect x={-64} y={-2} width={16} height={28} fill="#60A5FA" stroke={INK} strokeWidth={4} />
        <circle cx={-56} cy={-44} r={54} fill="#DBEAFE" stroke={INK} strokeWidth={6} />
        <circle cx={-56} cy={-44} r={16} fill="#2563EB" />
        <PhoneProp x={74} y={-40} scale={0.56} rotate={-10} mode="dry" />
      </g>
    </svg>
  );
};

export const PROCEDURAL_KEYFRAMES = {
  "ep01-bak-mandi": KeyframeBakMandi,
  "ep01-kubur-beras": KeyframeKuburBeras,
  "ep01-bajak-sawah": KeyframeBajakSawah,
  "ep01-pos-ronda": KeyframePosRonda,
  "ep01-mati-total": KeyframeMatiTotal,
  "ep01-mitos-beras": KeyframeMitosBeras,
  "ep01-tes-24-jam": KeyframeTes24Jam,
  "ep01-adonan-gorengan": KeyframeAdonanGorengan,
  "ep01-toples-karat": KeyframeToplesKarat,
  "ep01-langkah-aman": KeyframeLangkahAman,
  "ep01-jangan-hairdryer": KeyframeJanganHairdryer,
  "ep01-rebutan-beras": KeyframeRebutanBeras,
} as const;

export type ProceduralKeyframeId = keyof typeof PROCEDURAL_KEYFRAMES;

export const PROCEDURAL_KEYFRAME_IDS = Object.keys(PROCEDURAL_KEYFRAMES) as ProceduralKeyframeId[];

export const ProceduralKeyframe: React.FC<{
  id: string;
  frame: number;
  dur: number;
  fps: number;
}> = ({ id, frame, dur, fps }) => {
  const Comp = PROCEDURAL_KEYFRAMES[id as ProceduralKeyframeId];
  if (!Comp) {
    return (
      <AbsoluteFill
        style={{
          background: "#F5EFE2",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: font.family,
          fontSize: 36,
          color: INK,
        }}
      >
        Missing procedural keyframe: {id}
      </AbsoluteFill>
    );
  }
  return <Comp frame={frame} dur={dur} fps={fps} />;
};

/** Wrapper `<Still>` untuk merender tiap keyframe sebagai gambar PNG 1080x1920 murni via Remotion. */
export const ProceduralKeyframeStill: React.FC<{ id: ProceduralKeyframeId; previewFrame?: number }> = ({
  id,
  previewFrame = 18,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <ProceduralKeyframe id={id} frame={frame || previewFrame} dur={120} fps={fps} />
    </AbsoluteFill>
  );
};
