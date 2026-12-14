import React from "react";
import {
  AlertTriangle,
  BatteryCharging,
  Bell,
  Box,
  Building2,
  CheckCircle2,
  Clock,
  Cloud,
  Coins,
  Cpu,
  Database,
  Droplets,
  Flame,
  Landmark,
  Lock,
  Mail,
  Mailbox,
  Network,
  PowerOff,
  QrCode,
  Shield,
  ShieldCheck,
  Skull,
  Smartphone,
  Wallet,
  Wifi,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { colors } from "../theme/tokens";

/** Satu pustaka ikon (lucide), satu ketebalan garis. */
export const STROKE = 2.5;

export type NodeSpec = { Icon: LucideIcon; label: string; color: string; badge?: LucideIcon };

const phoneBadge: Record<string, LucideIcon> = { "phone-b": Bell };

/**
 * id node (dari episode.json) → ikon, label default generik, warna.
 * Label spesifik episode dikirim via `nodeLabels` di episode.json agar registry tetap reusable.
 */
export const resolveNode = (id: string, nodeLabels?: Record<string, string>): NodeSpec => {
  const fixed: Record<string, NodeSpec> = {
    "phone-a": { Icon: Smartphone, label: "HP-mu", color: colors.user },
    "phone-b": { Icon: Smartphone, label: "HP penerima", color: colors.user, badge: phoneBadge["phone-b"] },
    phone: { Icon: Smartphone, label: "HP", color: colors.user },
    server: { Icon: Building2, label: "Server", color: colors.data },
    switch: { Icon: Network, label: "Switching", color: colors.data },
    provider: { Icon: Building2, label: "Penyedia", color: colors.data },
    wallet: { Icon: Wallet, label: "Dompetmu", color: colors.user },
    account: { Icon: Landmark, label: "Rekening", color: colors.user },
    guard: { Icon: Shield, label: "Satpam", color: colors.data },
    cloud: { Icon: Cloud, label: "Cloud", color: colors.data },
    database: { Icon: Database, label: "Database", color: colors.data },
    lock: { Icon: Lock, label: "Kunci", color: colors.data },
    shield: { Icon: ShieldCheck, label: "Pelindung", color: colors.good },
    wifi: { Icon: Wifi, label: "Sinyal", color: colors.data },
    battery: { Icon: BatteryCharging, label: "Baterai", color: colors.good },
    cpu: { Icon: Cpu, label: "Chip", color: colors.data },
    droplet: { Icon: Droplets, label: "Cairan", color: colors.data },
    wind: { Icon: Wind, label: "Udara", color: colors.good },
    flame: { Icon: Flame, label: "Panas", color: colors.error },
    clock: { Icon: Clock, label: "Waktu", color: colors.data },
    skull: { Icon: Skull, label: "Bahaya", color: colors.error },
    power: { Icon: PowerOff, label: "Matikan", color: colors.good },
    alert: { Icon: AlertTriangle, label: "Peringatan", color: colors.error },
    check: { Icon: CheckCircle2, label: "Aman", color: colors.good },
  };
  let spec: NodeSpec;
  if (fixed[id]) {
    spec = fixed[id];
  } else {
    const app = /^app-([a-z])$/.exec(id);
    if (app) spec = { Icon: Smartphone, label: `Aplikasi ${app[1].toUpperCase()}`, color: colors.data };
    else if (/^phone-\d+$/.test(id)) spec = { Icon: Smartphone, label: "", color: colors.user };
    else spec = { Icon: Box, label: id, color: colors.data };
  }
  const override = nodeLabels?.[id];
  return override !== undefined ? { ...spec, label: override } : spec;
};

/** Benda untuk scene Analogy & HookTitle. */
export const resolveObject = (obj: string): { Icon: LucideIcon; color: string } => {
  const map: Record<string, { Icon: LucideIcon; color: string }> = {
    switch: { Icon: Network, color: colors.data },
    postoffice: { Icon: Mailbox, color: colors.user },
    bell: { Icon: Bell, color: colors.data },
    coins: { Icon: Coins, color: colors.user },
    phone: { Icon: Smartphone, color: colors.user },
    "phone-a": { Icon: Smartphone, color: colors.user },
    "phone-b": { Icon: Smartphone, color: colors.user },
    server: { Icon: Building2, color: colors.data },
    qr: { Icon: QrCode, color: colors.fg },
    letter: { Icon: Mail, color: colors.data },
    wallet: { Icon: Wallet, color: colors.user },
    account: { Icon: Landmark, color: colors.user },
    guard: { Icon: Shield, color: colors.data },
    shield: { Icon: ShieldCheck, color: colors.good },
    lock: { Icon: Lock, color: colors.data },
    database: { Icon: Database, color: colors.data },
    cloud: { Icon: Cloud, color: colors.data },
    wifi: { Icon: Wifi, color: colors.data },
    battery: { Icon: BatteryCharging, color: colors.good },
    cpu: { Icon: Cpu, color: colors.data },
    alert: { Icon: AlertTriangle, color: colors.error },
    check: { Icon: CheckCircle2, color: colors.good },
    droplet: { Icon: Droplets, color: colors.data },
    wind: { Icon: Wind, color: colors.good },
    flame: { Icon: Flame, color: colors.error },
    clock: { Icon: Clock, color: colors.data },
    skull: { Icon: Skull, color: colors.error },
    power: { Icon: PowerOff, color: colors.good },
  };
  return map[obj] ?? { Icon: Box, color: colors.data };
};

export const Icon: React.FC<{ icon: LucideIcon; size: number; color: string }> = ({ icon: I, size, color }) => (
  <I size={size} color={color} strokeWidth={STROKE} />
);
