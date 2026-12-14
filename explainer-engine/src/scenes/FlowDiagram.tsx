import React from "react";
import { Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { X } from "lucide-react";
import { Backdrop, Stage, VisualFrame } from "../primitives/Stage";
import { Headline } from "../primitives/Headline";
import { PhoneCardsSwipeVisual, PhoneFreezeVisual, SystemPipeVisual } from "../primitives/MockupMotion";
import { NodeView } from "../primitives/NodeView";
import { Packet } from "../primitives/Packet";
import { Icon, resolveNode } from "../primitives/registry";
import { colors } from "../theme/tokens";
import { useLayoutProfile } from "../theme/layoutProfiles";
import type { Scene } from "../schema/episode";

// fit = min(1.3, 875 / lebar asli visual) agar tetap di x 65-940
const FIT = { cards: 1.2, freeze: 1.2, pipe: 1.0 };

type P = Extract<Scene, { type: "FlowDiagram" }> & { frames: number; hasCustomSfx?: boolean };
type Pt = { x: number; y: number };

/** Posisi node. Diagram berpusat di zones.stage (centerX, centerY) sesuai layoutProfile aktif. */
const layoutPoints = (n: number, layout: P["layout"], cx: number, cy: number): { pts: Pt[]; size: number } => {
  if (layout === "ring") {
    const r = 225;
    return { size: 145, pts: Array.from({ length: n }, (_, i) => {
      const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
      return { x: cx + r * 1.05 * Math.cos(a), y: cy + 10 + r * 0.9 * Math.sin(a) };
    }) };
  }
  if (layout === "hub") {
    const r = 235;
    const k = n - 1;
    return { size: 125, pts: [{ x: cx, y: cy }, ...Array.from({ length: k }, (_, i) => {
      const a = -Math.PI / 2 + (i / k) * Math.PI * 2;
      return { x: cx + r * 1.08 * Math.cos(a), y: cy + r * 0.86 * Math.sin(a) };
    })] };
  }
  if (n <= 3) {
    const gap = n === 2 ? 390 : 320;
    return { size: n === 2 ? 220 : 195, pts: Array.from({ length: n }, (_, i) => ({ x: cx + (i - (n - 1) / 2) * gap, y: cy })) };
  }
  // ular 2 kolom: kiri→kanan, turun, kanan→kiri ...
  const cols = 2;
  return { size: 195, pts: Array.from({ length: n }, (_, i) => {
    const row = Math.floor(i / cols);
    const c = i % cols;
    return { x: row % 2 === 0 ? cx - 202 + c * 404 : cx + 202 - c * 404, y: cy - 190 + row * 270 };
  }) };
};

/** titik tepi kotak node menuju node lain (agar garis tidak menembus kotak) */
const trim = (a: Pt, b: Pt, size: number): [Pt, Pt] => {
  const dx = b.x - a.x, dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const m = size / 2 + 20;
  return [
    { x: a.x + (dx / len) * m, y: a.y + (dy / len) * m },
    { x: b.x - (dx / len) * m, y: b.y - (dy / len) * m },
  ];
};

export const FlowDiagram: React.FC<P> = ({
  nodes, edges, highlight, nodeLabels, onScreen, packet, tone, layout, variant, frames, hasCustomSfx,
}) => {
  if (variant === "phone-cards" || variant === "phone-freeze" || variant === "system-pipe") {
    return (
      <Stage>
        <Backdrop />
        {onScreen && <Headline text={onScreen} />}
        {variant === "phone-cards" && <VisualFrame fit={FIT.cards}><PhoneCardsSwipeVisual frames={frames} /></VisualFrame>}
        {variant === "phone-freeze" && <VisualFrame fit={FIT.freeze}><PhoneFreezeVisual frames={frames} /></VisualFrame>}
        {variant === "system-pipe" && <VisualFrame fit={FIT.pipe}><SystemPipeVisual frames={frames} /></VisualFrame>}
      </Stage>
    );
  }
  const frame = useCurrentFrame();
  const { zones } = useLayoutProfile();
  const CX = zones.stage.centerX;
  const CY = zones.stage.centerY;
  const { pts, size } = layoutPoints(nodes.length, layout, CX, CY);
  const idx = (id: string) => Math.max(0, nodes.indexOf(id));
  const color = tone === "error" ? colors.error : packet === "money" ? colors.user : colors.data;
  const loop = layout === "hub";

  // jadwal tiap edge: tersebar sepanjang scene (money lebih lambat dan lebih lambat mulai)
  const start = packet === "money" ? Math.round(frames * 0.3) : tone === "error" ? 14 : 16;
  const end = Math.round(frames * (tone === "error" ? 0.62 : packet === "money" ? 0.92 : 0.86));
  const E = Math.max(1, edges.length);
  const slot = (end - start) / E;
  const edgeWin = (i: number): [number, number] => {
    const s = start + i * slot;
    return [s, s + slot * (tone === "error" ? 1 : 0.85)];
  };

  // frame tiba untuk tiap node (edge pertama yang menuju node itu)
  const arrive: Record<string, number> = {};
  edges.forEach(([, to], i) => {
    if (arrive[to] === undefined) arrive[to] = edgeWin(i)[1];
  });

  const nodeAppear = (id: string, i: number): number => {
    if (layout === "hub") return i === 0 ? 0 : 4 + i * 2;
    if (layout === "ring") return i * 3;
    return nodes.length <= 3 ? i * 5 : Math.min(i * 5, 20);
  };

  const badgeAt = (id: string): number | null =>
    resolveNode(id, nodeLabels).badge && arrive[id] !== undefined ? Math.round(arrive[id]) : null;

  const sfx: number[] = [];
  edges.forEach((_, i) => sfx.push(Math.round(edgeWin(i)[1])));

  return (
    <Stage>
      <Backdrop />
      {onScreen && <Headline text={onScreen} />}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {edges.map(([from, to], i) => {
          const [a, b] = trim(pts[idx(from)], pts[idx(to)], size);
          const [s, e] = edgeWin(i);
          const t = loop ? 1 : interpolate(frame, [s, e], [0, 1], {
            easing: Easing.inOut(Easing.cubic), extrapolateLeft: "clamp", extrapolateRight: "clamp",
          });
          const len = Math.hypot(b.x - a.x, b.y - a.y);
          return (
            <g key={i}>
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#334155" strokeWidth={6} strokeLinecap="round" strokeDasharray={tone === "error" ? "2 16" : undefined} />
              <line
                x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeWidth={6} strokeLinecap="round"
                strokeDasharray={`${len * t} ${len}`} opacity={tone === "error" ? 0.9 : 1}
              />
            </g>
          );
        })}
      </svg>
      {/* paket berjalan */}
      {edges.map(([from, to], i) => {
        if (tone === "error") return null;
        const [a, b] = trim(pts[idx(from)], pts[idx(to)], size);
        let t: number;
        if (loop) {
          t = ((frame - i * 7 + 400) % 40) / 40;
        } else {
          const [s, e] = edgeWin(i);
          if (frame < s || frame > e + 2) return null;
          t = interpolate(frame, [s, e], [0, 1], { easing: Easing.inOut(Easing.cubic), extrapolateRight: "clamp" });
        }
        return <Packet key={i} kind={packet} size={layout === "hub" ? 72 : 96} x={a.x + (b.x - a.x) * t} y={a.y + (b.y - a.y) * t} />;
      })}
      {nodes.map((id, i) => (
        <NodeView
          key={id}
          id={id}
          x={pts[i].x}
          y={pts[i].y}
          size={size}
          appearAt={nodeAppear(id, i)}
          arriveAt={loop ? null : arrive[id] ?? null}
          highlight={highlight === id}
          badgeAt={badgeAt(id)}
          tone={tone}
          labelOverride={nodeLabels?.[id]}
          labelSize={layout === "ring" ? 38 : 44}
          hideLabel={layout === "hub"}
          labelAbove={layout === "chain" && nodes.length > 3 && Math.floor(i / 2) % 2 === 0}
        />
      ))}
      {tone === "error" && (
        <div
          style={{
            position: "absolute", left: CX - 80, top: CY + 10 - 80, width: 160, height: 160, borderRadius: "50%",
            background: colors.error, border: `8px solid ${colors.bg}`, display: "flex", alignItems: "center", justifyContent: "center",
            scale: String(interpolate(frame, [Math.round(frames * 0.66), Math.round(frames * 0.66) + 8], [0, 1], { easing: Easing.out(Easing.back(2)), extrapolateLeft: "clamp", extrapolateRight: "clamp" })),
          }}
        >
          <Icon icon={X} size={100} color={colors.fg} />
        </div>
      )}
      {!hasCustomSfx && sfx.map((f, i) => (
        <Sequence key={i} from={f}>
          <Audio src={staticFile(tone === "error" ? "_shared/sfx/thud.wav" : "_shared/sfx/tick.wav")} volume={tone === "error" ? 0.25 : 0.35} />
        </Sequence>
      ))}
      {!hasCustomSfx && nodes.map((id) => {
        const b = badgeAt(id);
        return b === null ? null : (
          <Sequence key={`b${id}`} from={b}>
            <Audio src={staticFile("_shared/sfx/ping.wav")} volume={0.6} />
          </Sequence>
        );
      })}
      {!hasCustomSfx && tone === "error" && (
        <Sequence from={Math.round(frames * 0.66)}>
          <Audio src={staticFile("_shared/sfx/thud.wav")} volume={0.6} />
        </Sequence>
      )}
    </Stage>
  );
};
