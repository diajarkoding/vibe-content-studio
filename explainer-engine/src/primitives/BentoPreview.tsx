import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import type { Caption } from "@remotion/captions";
import { ArrowRight, X } from "lucide-react";
import { LAYOUT_PROFILES, LayoutContext } from "../theme/layoutProfiles";
import { colors, font } from "../theme/tokens";
import { Captions } from "./Captions";
import { Headline } from "./Headline";
import { SafeZoneOverlay } from "./SafeZoneOverlay";
import { Stage } from "./Stage";
import { SundaBackdrop } from "./SundaBackdrop";
import { TalkingHead } from "./TalkingHead";

export type BentoPreviewProps = {
  variant: "koreksi-data" | "bento-risiko";
  showSafeZone?: boolean;
};

const CARD_STYLE: React.CSSProperties = {
  background: colors.surface,
  border: `4px solid ${colors.fg}`,
  boxShadow: `6px 6px 0 ${colors.fg}`,
  borderRadius: 22,
};

const CAPTIONS_KOREKSI: Caption[] = [
  { text: "Angin", startMs: 800, endMs: 1200, timestampMs: 1000, confidence: 1 },
  { text: " lebih", startMs: 1200, endMs: 1850, timestampMs: 1500, confidence: 1 },
  { text: " cepat", startMs: 1850, endMs: 2400, timestampMs: 2100, confidence: 1 },
];

const CAPTIONS_RISIKO: Caption[] = [
  { text: "Lengket", startMs: 800, endMs: 1200, timestampMs: 1000, confidence: 1 },
  { text: " kayak", startMs: 1200, endMs: 1450, timestampMs: 1320, confidence: 1 },
  { text: " adonan", startMs: 1450, endMs: 2100, timestampMs: 1750, confidence: 1 },
];

const BentoHeaderRow: React.FC<{
  leftText: string;
  leftBg: string;
  centerText: string;
  rightText: string;
  rightBg: string;
  rightColor: string;
  rightBorder: string;
}> = ({ leftText, leftBg, centerText, rightText, rightBg, rightColor, rightBorder }) => (
  <div
    style={{
      height: 50,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
    }}
  >
    <div
      style={{
        padding: "8px 18px",
        borderRadius: 999,
        background: leftBg,
        color: "#FFFFFF",
        border: `3px solid ${colors.fg}`,
        boxShadow: `4px 4px 0 ${colors.fg}`,
        fontFamily: font.mono,
        fontWeight: 700,
        fontSize: 22,
        letterSpacing: "0.03em",
        whiteSpace: "nowrap",
      }}
    >
      {leftText}
    </div>
    <div
      style={{
        fontFamily: font.family,
        fontWeight: font.weightBold,
        fontSize: 26,
        color: colors.fg,
        letterSpacing: "0.02em",
        whiteSpace: "nowrap",
      }}
    >
      {centerText}
    </div>
    <div
      style={{
        padding: "8px 18px",
        borderRadius: 999,
        background: rightBg,
        color: rightColor,
        border: `3px solid ${rightBorder}`,
        fontFamily: font.mono,
        fontWeight: 700,
        fontSize: 22,
        letterSpacing: "0.02em",
        whiteSpace: "nowrap",
      }}
    >
      {rightText}
    </div>
  </div>
);

const KoreksiDataStage: React.FC = () => {
  const bars = [
    {
      label: "Udara Terbuka",
      tag: "2X LEBIH CEPAT",
      tagBg: colors.accent,
      tagColor: colors.fg,
      value: "7,6 ml",
      valColor: "#166534",
      pct: 100,
      fill: colors.good,
      height: 30,
      dimmed: false,
    },
    {
      label: "Silika Gel",
      tag: null,
      tagBg: "",
      tagColor: "",
      value: "6,1 ml",
      valColor: "#1D4ED8",
      pct: (6.1 / 7.6) * 100,
      fill: colors.brand,
      height: 26,
      dimmed: false,
    },
    {
      label: "Beras Putih Mentah",
      tag: "PALING LAMBAT",
      tagBg: "#FEF2F2",
      tagColor: "#B91C1C",
      value: "4,0 ml",
      valColor: "#B91C1C",
      pct: (4.0 / 7.6) * 100,
      fill: "#D9480F",
      height: 26,
      dimmed: true,
    },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 440,
        width: 960,
        height: 670,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      <BentoHeaderRow
        leftText="FAKTA · UJI 24 JAM"
        leftBg="#1D4ED8"
        centerText="MITOS VS DATA"
        rightText="✓ GAZELLE 2014"
        rightBg="#ECFDF5"
        rightColor={colors.fg}
        rightBorder={colors.good}
      />

      {/* Row 2: Bukti Artikel Asli (kiri) + Ilustrasi Objek & Stamp MITOS (kanan) */}
      <div
        style={{
          height: 278,
          display: "grid",
          gridTemplateColumns: "1.24fr 0.76fr",
          gap: 16,
        }}
      >
        {/* Left: Real iFixit Evidence Screenshot */}
        <div
          style={{
            ...CARD_STYLE,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              height: 40,
              background: "#F1F5F9",
              borderBottom: `3px solid ${colors.fg}`,
              padding: "0 14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
            }}
          >
            <span
              style={{
                fontFamily: font.mono,
                fontWeight: 700,
                fontSize: 18,
                color: "#1D4ED8",
                whiteSpace: "nowrap",
              }}
            >
              ifixit.com · Wiki Rice Myth
            </span>
            <span
              style={{
                padding: "2px 10px",
                borderRadius: 8,
                background: colors.accent,
                border: `2px solid ${colors.fg}`,
                fontFamily: font.mono,
                fontWeight: 700,
                fontSize: 18,
                color: colors.fg,
                whiteSpace: "nowrap",
              }}
            >
              BUKTI ASLI
            </span>
          </div>
          <div
            style={{
              flex: 1,
              background: "#FFFFFF",
              padding: "10px 14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <Img
              src={staticFile("ep01-mitos-beras/media/evidence-ifixit-gazelle.png")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
              }}
            />
          </div>
        </div>

        {/* Right: Editorial Illustration + MITOS Stamp + Correction Pill */}
        <div
          style={{
            ...CARD_STYLE,
            overflow: "hidden",
            background: "#FAF8F2",
            display: "flex",
            flexDirection: "column",
            position: "relative",
          }}
        >
          <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
            <Img
              src={staticFile("_shared/hero/hero-phone-rice-bowl.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 45%",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                transform: "rotate(6deg)",
                background: "#FEF2F2",
                border: `3px solid ${colors.error}`,
                boxShadow: `3px 3px 0 ${colors.fg}`,
                borderRadius: 10,
                padding: "4px 14px",
                color: "#B91C1C",
                fontFamily: font.family,
                fontWeight: font.weightBold,
                fontSize: 22,
                whiteSpace: "nowrap",
              }}
            >
              ✗ MITOS
            </div>
          </div>
          <div
            style={{
              height: 44,
              background: colors.fg,
              borderTop: `3px solid ${colors.fg}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              fontFamily: font.mono,
              fontWeight: 700,
              fontSize: 20,
              color: "#FFFFFF",
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ color: "#FCA5A5", textDecoration: "line-through" }}>BERAS</span>
            <ArrowRight size={20} color={colors.accent} strokeWidth={3} />
            <span style={{ color: "#86EFAC" }}>✓ ANGIN</span>
          </div>
        </div>
      </div>

      {/* Row 3: Grafik batang jujur mulai 0 ml */}
      <div
        style={{
          ...CARD_STYLE,
          borderRadius: 22,
          padding: "16px 24px",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              fontFamily: font.family,
              fontWeight: font.weightBold,
              fontSize: 27,
              color: colors.fg,
              letterSpacing: "-0.01em",
            }}
          >
            Penguapan Air 24 Jam
          </div>
          <div
            style={{
              transform: "rotate(-3deg)",
              border: `3px solid ${colors.good}`,
              background: "#ECFDF5",
              color: "#166534",
              borderRadius: 10,
              padding: "3px 14px",
              fontFamily: font.family,
              fontWeight: font.weightBold,
              fontSize: 22,
              whiteSpace: "nowrap",
            }}
          >
            ✓ FAKTA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {bars.map((b) => (
            <div key={b.label} style={{ opacity: b.dimmed ? 0.92 : 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 4,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span
                    style={{
                      fontFamily: font.family,
                      fontWeight: font.weightSemi,
                      fontSize: 23,
                      color: colors.fg,
                    }}
                  >
                    {b.label}
                  </span>
                  {b.tag && (
                    <span
                      style={{
                        padding: "2px 10px",
                        borderRadius: 8,
                        background: b.tagBg,
                        color: b.tagColor,
                        border: `2px solid ${colors.fg}`,
                        fontFamily: font.mono,
                        fontWeight: 700,
                        fontSize: 19,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {b.tag}
                    </span>
                  )}
                </div>
                <span
                  style={{
                    fontFamily: font.mono,
                    fontWeight: 700,
                    fontSize: 25,
                    color: b.valColor,
                    whiteSpace: "nowrap",
                  }}
                >
                  {b.value}
                </span>
              </div>
              <div
                style={{
                  height: b.height,
                  width: "100%",
                  background: "#E5E7EB",
                  borderRadius: 10,
                  border: `3px solid ${colors.fg}`,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${b.pct}%`,
                    height: "100%",
                    background: b.fill,
                    opacity: b.dimmed ? 0.85 : 1,
                    borderRight: b.pct < 100 ? `3px solid ${colors.fg}` : "none",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: "2px dashed #CBD5E1",
            paddingTop: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: font.mono,
            fontWeight: 700,
            fontSize: 21,
            color: "#475569",
          }}
        >
          <span>SUMBU MULAI 0 ML</span>
          <span>Gazelle Sponge Test (2014) · iFixit</span>
        </div>
      </div>
    </div>
  );
};

const BentoRisikoStage: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: 60,
      top: 440,
      width: 960,
      height: 670,
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      gap: 14,
    }}
  >
    <BentoHeaderRow
      leftText="RISIKO BERAS"
      leftBg="#B91C1C"
      centerText="BAHAYA NYATA"
      rightText="✗ DILARANG APPLE"
      rightBg="#FEF2F2"
      rightColor="#B91C1C"
      rightBorder={colors.error}
    />

    {/* Bento Grid: 2 Ilustrasi Makro di Atas + 1 Bukti Resmi Apple Full-Width di Bawah */}
    <div
      style={{
        flex: 1,
        minHeight: 0,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gridTemplateRows: "282px 250px",
        gap: 14,
      }}
    >
      {/* Top-Left: Ilustrasi USB-C Tersumbat Pati */}
      <div
        style={{
          ...CARD_STYLE,
          minHeight: 0,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          background: "#FAF8F2",
        }}
      >
        <div style={{ flex: 1, minHeight: 0, position: "relative", overflow: "hidden" }}>
          <Img
            src={staticFile("_shared/hero/hero-usbc-rice-paste.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 55%",
            }}
          />
          <span
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              padding: "4px 12px",
              borderRadius: 10,
              background: "#FFF7ED",
              color: "#9A3412",
              border: `2px solid #D9480F`,
              boxShadow: `3px 3px 0 ${colors.fg}`,
              fontFamily: font.mono,
              fontWeight: 700,
              fontSize: 20,
            }}
          >
            01 · RESIDU PATI
          </span>
        </div>
        <div
          style={{
            padding: "10px 16px",
            background: colors.surface,
            borderTop: `3px solid ${colors.fg}`,
            fontFamily: font.family,
            fontWeight: font.weightBold,
            fontSize: 23,
            color: colors.fg,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
            whiteSpace: "nowrap",
          }}
        >
          <span>Lengket kayak</span>
          <span
            style={{
              background: colors.accent,
              color: colors.fg,
              border: `2px solid ${colors.fg}`,
              borderRadius: 8,
              padding: "1px 10px",
              fontSize: 22,
            }}
          >
            adonan gorengan
          </span>
        </div>
      </div>

      {/* Top-Right: Ilustrasi PCB Berkarat */}
      <div
        style={{
          ...CARD_STYLE,
          minHeight: 0,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          background: "#FAF8F2",
        }}
      >
        <div style={{ flex: 1, minHeight: 0, position: "relative", overflow: "hidden" }}>
          <Img
            src={staticFile("_shared/hero/hero-pcb-corrosion.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
          <span
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              padding: "4px 12px",
              borderRadius: 10,
              background: "#FEF2F2",
              color: "#B91C1C",
              border: `2px solid ${colors.error}`,
              boxShadow: `3px 3px 0 ${colors.fg}`,
              fontFamily: font.mono,
              fontWeight: 700,
              fontSize: 20,
            }}
          >
            02 · KOROSI PCB
          </span>
        </div>
        <div
          style={{
            padding: "10px 16px",
            background: colors.surface,
            borderTop: `3px solid ${colors.fg}`,
            fontFamily: font.family,
            fontWeight: font.weightBold,
            fontSize: 23,
            color: colors.fg,
            whiteSpace: "nowrap",
          }}
        >
          Sisa air bikin mesin cepat karatan
        </div>
      </div>

      {/* Bottom Full-Width: Real Apple Support Screenshot */}
      <div
        style={{
          ...CARD_STYLE,
          gridColumn: "1 / -1",
          minHeight: 0,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          background: "#FFFFFF",
        }}
      >
        <div
          style={{
            height: 44,
            background: "#F8FAFC",
            borderBottom: `3px solid ${colors.fg}`,
            padding: "0 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                padding: "3px 10px",
                borderRadius: 8,
                background: colors.fg,
                color: "#FFFFFF",
                fontFamily: font.mono,
                fontWeight: 700,
                fontSize: 19,
              }}
            >
              03 · BUKTI RESMI
            </span>
            <span
              style={{
                fontFamily: font.mono,
                fontWeight: 700,
                fontSize: 21,
                color: "#1D4ED8",
              }}
            >
              support.apple.com/en-us/102643
            </span>
          </div>
          <span
            style={{
              padding: "3px 12px",
              borderRadius: 8,
              background: "#FEF2F2",
              color: "#B91C1C",
              border: `2px solid ${colors.error}`,
              fontFamily: font.mono,
              fontWeight: 700,
              fontSize: 19,
            }}
          >
            ✗ DILARANG APPLE
          </span>
        </div>
        <div
          style={{
            flex: 1,
            minHeight: 0,
            padding: "8px 18px",
            background: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <Img
            src={staticFile("ep01-mitos-beras/media/evidence-apple-support-rice.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>
      </div>
    </div>

    {/* Strip status bawah */}
    <div
      style={{
        height: 44,
        borderRadius: 14,
        background: colors.fg,
        color: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        fontFamily: font.mono,
        fontWeight: 700,
        fontSize: 21,
        letterSpacing: "0.03em",
        whiteSpace: "nowrap",
      }}
    >
      <span>SUMBER RESMI: APPLE SUPPORT & IFIXIT</span>
      <span style={{ color: colors.accent }}>|</span>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
        BERAS <X size={20} color={colors.error} strokeWidth={3.2} /> SOLUSI
      </span>
    </div>
  </div>
);

/** Preview isolasi 2 frame visual Bento Editorial untuk ep01-mitos-beras dengan bukti asli & ilustrasi objek. */
export const BentoPreview: React.FC<BentoPreviewProps> = ({
  variant,
  showSafeZone = false,
}) => {
  const isKoreksi = variant === "koreksi-data";
  const headline = isKoreksi
    ? "Angin biasa 2x lebih cepat"
    : "Pati beras nyangkut di charger";
  const captions = isKoreksi ? CAPTIONS_KOREKSI : CAPTIONS_RISIKO;

  return (
    <LayoutContext.Provider value={LAYOUT_PROFILES.multi}>
      <AbsoluteFill style={{ backgroundColor: colors.bg }}>
        <Stage fadeIn={1}>
          <SundaBackdrop variant="ornamen-wireframe" />
          <Headline text={headline} mode="chip" />
          {isKoreksi ? <KoreksiDataStage /> : <BentoRisikoStage />}
          {isKoreksi ? (
            <TalkingHead
              iket="simpul"
              position="right"
              angle="front"
              mood="curious"
              eyes="front"
              expression="talk"
              size={164}
              y={1350}
              sceneFrame={45}
              sceneDurationFrames={90}
              framed={false}
              shadow={true}
            />
          ) : (
            <TalkingHead
              iket="simpul"
              position="center"
              angle="front"
              mood="funny"
              eyes="front"
              expression="smile"
              bubble="Gorengan?!"
              bubbleWindow={[0.1, 0.95]}
              size={164}
              y={1350}
              sceneFrame={45}
              sceneDurationFrames={90}
              framed={false}
              shadow={true}
            />
          )}
        </Stage>
        <Captions captions={captions} />
        {showSafeZone && <SafeZoneOverlay />}
      </AbsoluteFill>
    </LayoutContext.Provider>
  );
};
