import type { LucideIcon } from "lucide-react";
import {
  UtensilsCrossed,
  Bus,
  Receipt,
  Clapperboard,
  ShoppingBag,
  HeartPulse,
  Briefcase,
  MoreHorizontal,
  Tag,
  Wallet as WalletIcon,
  CreditCard,
  Banknote,
  ArrowLeftRight,
} from "lucide-react";

// Categories/wallets store an icon *name* (string) instead of a component
// reference so they stay plain, JSON-serializable data (needed for
// localStorage persistence). Components resolve the name through here.
export const ICONS: Record<string, LucideIcon> = {
  food: UtensilsCrossed,
  transport: Bus,
  bills: Receipt,
  fun: Clapperboard,
  shopping: ShoppingBag,
  health: HeartPulse,
  salary: Briefcase,
  other: MoreHorizontal,
  transfer: ArrowLeftRight,
  tag: Tag,
  bank: WalletIcon,
  card: CreditCard,
  cash: Banknote,
};

export function getIcon(name?: string): LucideIcon {
  return (name && ICONS[name]) || Tag;
}
