import React from "react";
import { Search, RotateCcw } from "lucide-react";
import { inputClassCompact } from "./inputStyle";
import { DEFAULT_FILTERS } from "../utils/filterTransactions";
import { useExpense } from "../context/ExpenseContext";
import type { Filters } from "../types";

function TypePill({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  const classes = active ? "border-primary bg-primary/20 text-primary" : "border-white/10 text-muted";
  return (
    <button onClick={onClick} className={`px-3.5 py-1.5 rounded-[10px] text-xs font-bold border ${classes}`}>
      {label}
    </button>
  );
}

interface TransactionFiltersProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

export default function TransactionFilters({ filters, onChange }: TransactionFiltersProps) {
  const { state } = useExpense();
  const set = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });
  const isDirty =
    filters.type !== DEFAULT_FILTERS.type ||
    filters.category !== DEFAULT_FILTERS.category ||
    filters.walletId !== DEFAULT_FILTERS.walletId ||
    Boolean(filters.startDate) ||
    Boolean(filters.endDate) ||
    Boolean(filters.search);

  return (
    <div className="flex flex-col gap-3 mb-4">
      {/* Search */}
      <div className="relative">
        <Search size={16} className="text-muted absolute top-1/2 right-3.5 -translate-y-1/2" />
        <input
          value={filters.search}
          onChange={(e) => set({ search: e.target.value })}
          placeholder="جستجو بر اساس عنوان یا مبلغ..."
          className={`${inputClassCompact} pr-9`}
        />
      </div>

      {/* Category + wallet + date range + reset */}
      <div className="flex gap-2.5 flex-wrap items-center">
        <select
          value={filters.category}
          onChange={(e) => set({ category: e.target.value })}
          className={`${inputClassCompact} flex-1 basis-[140px] cursor-pointer`}
        >
          <option value="all">همه دسته‌بندی‌ها</option>
          {state.categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={filters.walletId}
          onChange={(e) => set({ walletId: e.target.value })}
          className={`${inputClassCompact} flex-1 basis-[140px] cursor-pointer`}
        >
          <option value="all">همه حساب‌ها</option>
          {state.wallets.map((w) => (
            <option key={w.id} value={w.id}>
              {w.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={filters.startDate}
          onChange={(e) => set({ startDate: e.target.value })}
          className={`${inputClassCompact} flex-1 basis-[140px]`}
          aria-label="از تاریخ"
        />
        <span className="text-muted text-xs">تا</span>
        <input
          type="date"
          value={filters.endDate}
          onChange={(e) => set({ endDate: e.target.value })}
          className={`${inputClassCompact} flex-1 basis-[140px]`}
          aria-label="تا تاریخ"
        />

        {isDirty && (
          <button
            onClick={() => onChange(DEFAULT_FILTERS)}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-white/10 text-muted text-xs font-bold whitespace-nowrap hover:text-ink transition-colors"
          >
            <RotateCcw size={13} /> پاک کردن فیلترها
          </button>
        )}
      </div>

      {/* Type pills */}
      <div className="flex gap-1.5">
        <TypePill active={filters.type === "all"} onClick={() => set({ type: "all" })} label="همه" />
        <TypePill active={filters.type === "income"} onClick={() => set({ type: "income" })} label="درآمد" />
        <TypePill active={filters.type === "expense"} onClick={() => set({ type: "expense" })} label="هزینه" />
      </div>
    </div>
  );
}
