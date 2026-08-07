import React, { useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import GlassCard from "../GlassCard";
import { COLORS } from "../../theme";
import { useExpense } from "../../context/ExpenseContext";
import { toman } from "../../utils/format";

interface PieDatum {
  name: string;
  value: number;
  color: string;
}

export default function ExpenseByCategoryChart() {
  const { state } = useExpense();

  const data = useMemo<PieDatum[]>(() => {
    const map: Record<string, number> = {};
    state.transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });
    return Object.entries(map).map(([categoryId, value]) => {
      const cat = state.categories.find((c) => c.id === categoryId);
      return { name: cat?.name || categoryId, value, color: cat?.color || "#A0AEC0" };
    });
  }, [state]);

  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <GlassCard className="p-5 flex-1 min-w-[280px]">
      <div className="text-[15px] font-extrabold text-ink mb-1">هزینه بر اساس دسته‌بندی</div>
      <div className="text-xs text-muted mb-2">تحلیل نسبت هزینه‌ها</div>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
            {data.map((d, i) => (
              <Cell key={i} fill={d.color} stroke="none" />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: COLORS.surfaceTooltip,
              border: `1px solid ${COLORS.glassBorder}`,
              borderRadius: 10,
              fontSize: 12,
            }}
            formatter={(v: number, n: string) => [toman(v), n]}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-wrap gap-2.5 mt-2 justify-center">
        {data.map((d, i) => (
          <div key={i} className="flex items-center gap-1.5 text-xs text-muted">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: d.color }} />
            {d.name} · {total ? Math.round((d.value / total) * 100) : 0}٪
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
