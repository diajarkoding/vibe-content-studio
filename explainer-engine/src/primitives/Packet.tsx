import React from "react";
import { Coins, Mail } from "lucide-react";
import { colors } from "../theme/tokens";
import { Icon } from "./registry";

/** Paket berjalan: surat/notifikasi (biru = data) atau uang (oranye = pengguna). */
export const Packet: React.FC<{ x: number; y: number; kind: "data" | "money"; size?: number }> = ({
  x, y, kind, size = 96,
}) => {
  const color = kind === "money" ? colors.user : colors.data;
  return (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        border: `6px solid ${colors.bg}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: `0 0 40px ${color}99`,
      }}
    >
      <Icon icon={kind === "money" ? Coins : Mail} size={size * 0.5} color={colors.bg} />
    </div>
  );
};
