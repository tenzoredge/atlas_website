import React from "react";
import {
  Archive,
  BarChart3,
  PackageCheck,
  RefreshCw,
  UserCheck,
  Boxes,
  Building2,
  Clock,
  FileText,
  IndianRupee,
  KeyRound,
  LayoutGrid,
  LifeBuoy,
  Mail,
  QrCode,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  boxes: Boxes,
  "qr-code": QrCode,
  "life-buoy": LifeBuoy,
  wrench: Wrench,
  "file-text": FileText,
  "bar-chart-3": BarChart3,
  clock: Clock,
  "indian-rupee": IndianRupee,
  smartphone: Smartphone,
  "building-2": Building2,
  "shopping-cart": ShoppingCart,
  "layout-grid": LayoutGrid,
  "shield-check": ShieldCheck,
  users: Users,
  mail: Mail,
  "key-round": KeyRound,
  archive: Archive,
  "package-check": PackageCheck,
  refresh: RefreshCw,
  "user-check": UserCheck,
};

interface FeatureIconProps {
  name: string;
  className?: string;
}

export function FeatureIcon({ name, className }: FeatureIconProps) {
  const Icon = ICON_MAP[name] ?? Boxes;
  return <Icon className={className} strokeWidth={1.85} aria-hidden="true" />;
}
