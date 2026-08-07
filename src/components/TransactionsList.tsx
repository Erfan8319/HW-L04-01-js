import React, { useMemo, useState } from "react";
import { Trash2 } from "lucide-react";
import GlassCard from "./GlassCard";
import TransactionFilters from "./TransactionFilters";
import { getIcon } from "../data/icons";
import { useExpense } from "../context/ExpenseContext";
import { toman, faDate } from "../utils/format";
import { DEFAULT_FILTERS, filterTransactions } from "../utils/filterTransactions";

export default function TransactionsList() {
  const { state, dispatch } = useExpense();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const rows = useMemo(() => {
    const filtered = filterTransactions(state.transactions, filters);
    return [...filtered].sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [state.transactions, filters]);

  return (
    <GlassCard className="p-5">
      <div className="flex justify-between items-center mb-3.5 flex-wrap gap-2.5">
        <div className="text-[15px] font-extrabold text-ink">تراکنش‌های اخیر</div>
        <div className="text-xs text-muted font-semibold">{rows.length.toLocaleString("fa-IR")} تراکنش</div>
      </div>

      <TransactionFilters filters={filters} onChange={setFilters} />

      <div className="flex flex-col gap-1 max-h-[360px] overflow-y-auto scrollbar-thin">
        {rows.length === 0 && (
          <div className="py-8 text-center text-muted text-[13px]">
            تراکنشی مطابق با فیلترهای انتخاب‌شده پیدا نشد.
          </div>
        )}
        {rows.map((t) => {
          const cat = state.categories.find((c) => c.id === t.category);
          const wallet = state.wallets.find((w) => w.id === t.walletId);
          const Icon = getIcon(cat?.icon);
          const isIncome = t.type === "income";
          return (
            <div key={t.id} className="flex items-center justify-between py-3 px-2 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div
                  className="w-[38px] h-[38px] rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${cat?.color || "#A0AEC0"}22` }}
                >
                  <Icon size={17} style={{ color: cat?.color || "#A0AEC0" }} />
                </div>
                <div>
                  <div className="text-sm font-bold text-ink">{t.title}</div>
                  <div className="text-[11px] text-muted mt-0.5">
                    {cat?.name || "متفرقه"} · {faDate(t.date)}
                    {wallet && ` · ${wallet.name}`}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3.5">
                <div className={`text-sm font-extrabold ${isIncome ? "text-income" : "text-expense"}`}>
                  {isIncome ? "+" : "−"} {toman(t.amount)}
                </div>
                <button
                  onClick={() => dispatch({ type: "DELETE_TRANSACTION", payload: t.id })}
                  className="opacity-60 hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={15} className="text-muted" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
