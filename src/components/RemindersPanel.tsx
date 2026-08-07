import React from "react";
import { Plus, Bell, Trash2, Check } from "lucide-react";
import GlassCard from "./GlassCard";
import { useExpense } from "../context/ExpenseContext";
import { toman, faDate, todayISO } from "../utils/format";
import { isDue } from "../utils/reminders";

export default function RemindersPanel({ onAddReminder }: { onAddReminder: () => void }) {
  const { state, dispatch } = useExpense();
  const today = todayISO();

  return (
    <GlassCard className="p-5">
      <div className="flex justify-between items-center mb-3.5">
        <div className="flex items-center gap-2 text-[15px] font-extrabold text-ink">
          <Bell size={16} className="text-primary" /> یادآوری هزینه‌های دوره‌ای
        </div>
        <button
          onClick={onAddReminder}
          className="flex items-center gap-1.5 text-xs font-bold text-primary hover:opacity-80"
        >
          <Plus size={14} /> افزودن یادآوری
        </button>
      </div>

      {state.reminders.length === 0 && (
        <div className="text-[13px] text-muted py-4 text-center">هنوز یادآوری‌ای ثبت نشده است.</div>
      )}

      <div className="flex flex-col gap-2">
        {state.reminders.map((r) => {
          const due = isDue(r, today);
          return (
            <div
              key={r.id}
              className={`flex items-center justify-between rounded-xl px-3.5 py-3 border ${
                due ? "border-expense/40 bg-expense/10" : "border-white/10 bg-white/[0.02]"
              }`}
            >
              <div>
                <div className="text-sm font-bold text-ink flex items-center gap-2">
                  {r.title}
                  {due && (
                    <span className="text-[10px] font-bold text-expense bg-expense/20 px-2 py-0.5 rounded-full">
                      سررسید شده
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-muted mt-1">
                  {toman(r.amount)} · {r.frequency === "monthly" ? "ماهانه" : "هفتگی"} · سررسید بعدی: {faDate(r.nextDueDate)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => dispatch({ type: "MARK_REMINDER_PAID", payload: { id: r.id, date: today } })}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-income/20 text-income text-[11px] font-bold"
                >
                  <Check size={12} /> ثبت پرداخت
                </button>
                <button
                  onClick={() => dispatch({ type: "DELETE_REMINDER", payload: r.id })}
                  className="opacity-60 hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={14} className="text-muted" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
