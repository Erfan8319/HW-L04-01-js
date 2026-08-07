import React from "react";
import type { LucideIcon } from "lucide-react";
import GlassCard from "./GlassCard";
import { toman } from "../utils/format";

type AccentKey = "primary" | "income" | "expense";

// Literal class strings (not built via template interpolation) so
// Tailwind's content scanner can always find them.
const ACCENT: Record<AccentKey, { icon: string; chip: string; sub: string }> = {
  primary: { icon: "text-primary", chip: "bg-primary/20", sub: "text-primary" },
  income: { icon: "text-income", chip: "bg-income/20", sub: "text-income" },
  expense: { icon: "text-expense", chip: "bg-expense/20", sub: "text-expense" },
};

interface SummaryCardProps {
  label: string;
  value: number;
  Icon: LucideIcon;
  accent: AccentKey;
  sub?: string;
}

export default function SummaryCard({ label, value, Icon, accent, sub }: SummaryCardProps) {
  const a = ACCENT[accent];

  return (
    <GlassCard className="p-5 flex-1 min-w-[200px]">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs text-muted font-semibold mb-2">{label}</div>
          <div className="text-xl font-extrabold text-ink">{toman(value)}</div>
          {sub && <div className={`text-xs mt-1.5 font-semibold ${a.sub}`}>{sub}</div>}
        </div>
        <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${a.chip}`}>
          <Icon size={20} className={a.icon} />
        </div>
      </div>
    </GlassCard>
  );
}
