import React from "react";
import { Plus } from "lucide-react";
import GlassCard from "./GlassCard";
import { getIcon } from "../data/icons";
import { useExpense } from "../context/ExpenseContext";

export default function CategoriesRow({ onAddCategory }: { onAddCategory: () => void }) {
  const { state } = useExpense();

  return (
    <GlassCard className="p-5">
      <div className="flex justify-between items-center mb-3.5">
        <div className="text-[15px] font-extrabold text-ink">دسته‌بندی‌ها</div>
        <button
          onClick={onAddCategory}
          className="flex items-center gap-1.5 text-xs font-bold text-primary hover:opacity-80"
        >
          <Plus size={14} /> افزودن دسته‌بندی
        </button>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {state.categories.map((c) => {
          const Icon = getIcon(c.icon);
          return (
            <div
              key={c.id}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl"
              style={{ background: `${c.color}18`, border: `1px solid ${c.color}40` }}
            >
              <Icon size={14} style={{ color: c.color }} />
              <span className="text-[13px] text-ink font-semibold">{c.name}</span>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
