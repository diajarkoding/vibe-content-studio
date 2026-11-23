import React from "react";
import {
  Bell,
  Building2,
  Coins,
  Landmark,
  Mail,
  Mailbox,
  Network,
  Smartphone,
  Wallet,
  QrCode,
  Box,
  type LucideIcon,
} from "lucide-react";
import { colors } from "../theme/tokens";

/** Satu pustaka ikon (lucide), satu ketebalan garis. */
export const STROKE = 2.5;

export type NodeSpec = { Icon: LucideIcon; label: string; color: string; badge?: LucideIcon };

const phoneBadge: Record<string, LucideIcon> = { "phone-b": Bell };

/** id node (dari episode.json) → ikon, label, warna. Warna = makna. */
export const resolveNode = (id: string): NodeSpec => {
  const fixed: Record<string, NodeSpec> = {
    "phone-a": { Icon: Smartphone, label: "HP-mu", color: colors.user },
    "phone-b": { Icon: Smartphone, label: "HP abang", color: colors.user, badge: phoneBadge["phone-b"] },
    switch: { Icon: Network, label: "Switching", color: colors.data },
    provider: { Icon: Building2, label: "Penyedia abang", color: colors.data },
    wallet: { Icon: Wallet, label: "Dompetmu", color: colors.user },
    account: { Icon: Landmark, label: "Rekening abang", color: colors.user },
  };
  if (fixed[id]) return fixed[id];
  const app = /^app-([a-z])$/.exec(id);
  if (app) return { Icon: Smartphone, label: `Aplikasi ${app[1].toUpperCase()}`, color: colors.data };
  if (/^phone-\d+$/.test(id)) return { Icon: Smartphone, label: "", color: colors.user };
  return { Icon: Box, label: id, color: colors.data };
};

/** Benda untuk scene Analogy. */
export const resolveObject = (obj: string): { Icon: LucideIcon; color: string } => {
  const map: Record<string, { Icon: LucideIcon; color: string }> = {
    switch: { Icon: Network, color: colors.data },
    postoffice: { Icon: Mailbox, color: colors.user },
    bell: { Icon: Bell, color: colors.data },
    coins: { Icon: Coins, color: colors.user },
    phone: { Icon: Smartphone, color: colors.user },
    server: { Icon: Building2, color: colors.data },
    qr: { Icon: QrCode, color: colors.fg },
    letter: { Icon: Mail, color: colors.data },
  };
  return map[obj] ?? { Icon: Box, color: colors.data };
};

export const Icon: React.FC<{ icon: LucideIcon; size: number; color: string }> = ({ icon: I, size, color }) => (
  <I size={size} color={color} strokeWidth={STROKE} />
);
