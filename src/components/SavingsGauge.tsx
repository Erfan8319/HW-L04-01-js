import React from "react";
import { PiggyBank } from "lucide-react";
import GlassCard from "./GlassCard";

export default function SavingsGauge({ rate }: { rate: number }) {
  const clamped = Math.max(0, Math.min(100, rate));
  const angle = clamped * 3.6;

  return (
    <GlassCard className="p-6 flex flex-col items-center justify-center gap-2.5">
      <div className="text-xs text-muted font-semibold self-start">نرخ پس‌انداز</div>

      <div
        className="w-[140px] h-[140px] rounded-full flex items-center justify-center relative"
        style={{ background: `conic-gradient(#7C5CFC ${angle}deg, rgba(255,255,255,0.06) ${angle}deg)` }}
      >
        <div className="w-[110px] h-[110px] rounded-full bg-[#14173a] flex flex-col items-center justify-center shadow-[inset_0_0_20px_rgba(0,0,0,0.4)]">
          <PiggyBank size={20} className="text-primary mb-1" />
          <div className="text-2xl font-extrabold text-ink">
            {clamped.toLocaleString("fa-IR", { maximumFractionDigits: 0 })}٪
          </div>
        </div>
      </div>
      <div className="text-xs text-muted text-center">نسبت پس‌انداز به درآمد کل</div>
    </GlassCard>
  );
}
