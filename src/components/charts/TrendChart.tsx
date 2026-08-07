import React, { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import GlassCard from "../GlassCard";
import { COLORS } from "../../theme";
import { useExpense } from "../../context/ExpenseContext";
import { toman, faMonth } from "../../utils/format";

interface TrendDatum {
  key: string;
  label: string;
  income: number;
  expense: number;
}

export default function TrendChart() {
  const { state } = useExpense();

  const data = useMemo<TrendDatum[]>(() => {
    const map: Record<string, TrendDatum> = {};
    state.transactions.forEach((t) => {
      const key = t.date.slice(0, 7);
      if (!map[key]) map[key] = { key, label: faMonth(t.date), income: 0, expense: 0 };
      map[key][t.type] += t.amount;
    });
    return Object.values(map).sort((a, b) => (a.key > b.key ? 1 : -1));
  }, [state]);

  return (
    <GlassCard className="p-5 flex-[2] min-w-[320px]">
      <div className="text-[15px] font-extrabold text-ink mb-1">روند درآمد و هزینه</div>
      <div className="text-xs text-muted mb-2">مقایسه ماهانه</div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ left: -10 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis dataKey="label" tick={{ fill: COLORS.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis
            tick={{ fill: COLORS.textMuted, fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => `${Math.round(v / 1000000)}م`}
          />
          <Tooltip
            contentStyle={{
              background: COLORS.surfaceTooltip,
              border: `1px solid ${COLORS.glassBorder}`,
              borderRadius: 10,
              fontSize: 12,
            }}
            formatter={(v: number) => toman(v)}
          />
          <Legend
            wrapperStyle={{ fontSize: 12, color: COLORS.textMuted }}
            formatter={(v: string) => (v === "income" ? "درآمد" : "هزینه")}
          />
          <Line type="monotone" dataKey="income" stroke={COLORS.income} strokeWidth={2.5} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="expense" stroke={COLORS.expense} strokeWidth={2.5} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </GlassCard>
  );
}
