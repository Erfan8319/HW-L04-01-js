import React, { useState } from "react";
import { X } from "lucide-react";
import GlassCard from "../GlassCard";
import FieldLabel from "../FieldLabel";
import { inputClass } from "../inputStyle";
import { useExpense } from "../../context/ExpenseContext";
import { todayISO } from "../../utils/format";
import type { ReminderFrequency } from "../../types";

export default function AddReminderModal({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useExpense();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(state.categories[0]?.id || "other");
  const [walletId, setWalletId] = useState(state.wallets[0]?.id || "");
  const [frequency, setFrequency] = useState<ReminderFrequency>("monthly");
  const [nextDueDate, setNextDueDate] = useState(todayISO());

  const submit = () => {
    if (!title.trim() || !amount || Number(amount) <= 0) return;
    dispatch({
      type: "ADD_REMINDER",
      payload: {
        id: `r${Date.now()}`,
        title: title.trim(),
        amount: Number(amount),
        category,
        walletId,
        frequency,
        nextDueDate,
        active: true,
      },
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[400px]">
        <GlassCard className="p-6 bg-surface-card">
          <div className="flex justify-between items-center mb-4.5">
            <div className="text-[17px] font-extrabold text-ink">یادآوری جدید</div>
            <button onClick={onClose}>
              <X size={20} className="text-muted" />
            </button>
          </div>

          <FieldLabel text="عنوان" />
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="مثلا: اجاره خانه"
            className={inputClass}
          />

          <FieldLabel text="مبلغ (تومان)" />
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            className={inputClass}
          />

          <FieldLabel text="دسته‌بندی" />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
            {state.categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <FieldLabel text="حساب پرداخت" />
          <select value={walletId} onChange={(e) => setWalletId(e.target.value)} className={inputClass}>
            {state.wallets.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>

          <FieldLabel text="تکرار" />
          <div className="flex gap-2 mb-3.5">
            <button
              onClick={() => setFrequency("weekly")}
              className={`flex-1 py-2 rounded-xl text-sm font-bold border ${
                frequency === "weekly" ? "border-primary bg-primary/20 text-primary" : "border-white/10 text-muted"
              }`}
            >
              هفتگی
            </button>
            <button
              onClick={() => setFrequency("monthly")}
              className={`flex-1 py-2 rounded-xl text-sm font-bold border ${
                frequency === "monthly" ? "border-primary bg-primary/20 text-primary" : "border-white/10 text-muted"
              }`}
            >
              ماهانه
            </button>
          </div>

          <FieldLabel text="اولین سررسید" />
          <input
            type="date"
            value={nextDueDate}
            onChange={(e) => setNextDueDate(e.target.value)}
            className={inputClass}
          />

          <button
            onClick={submit}
            className="w-full py-3.5 rounded-2xl bg-primary-gradient text-white font-bold text-[15px] hover:opacity-90 transition-opacity"
          >
            ثبت یادآوری
          </button>
        </GlassCard>
      </div>
    </div>
  );
}
