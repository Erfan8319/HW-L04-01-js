import React, { useState } from "react";
import { X } from "lucide-react";
import GlassCard from "../GlassCard";
import FieldLabel from "../FieldLabel";
import { inputClass } from "../inputStyle";
import { useExpense } from "../../context/ExpenseContext";
import { todayISO } from "../../utils/format";
import type { TransactionType } from "../../types";

export default function AddTransactionModal({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useExpense();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(todayISO());
  const [category, setCategory] = useState(state.categories[0]?.id || "other");
  const [walletId, setWalletId] = useState(state.wallets[0]?.id || "");
  const [type, setType] = useState<TransactionType>("expense");

  const submit = () => {
    if (!title.trim() || !amount || Number(amount) <= 0) return;
    dispatch({
      type: "ADD_TRANSACTION",
      payload: {
        id: `t${Date.now()}`,
        title: title.trim(),
        amount: Number(amount),
        date,
        category,
        walletId,
        type,
      },
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[420px]">
        <GlassCard className="p-6 bg-surface-card">
          <div className="flex justify-between items-center mb-4.5">
            <div className="text-[17px] font-extrabold text-ink">افزودن تراکنش</div>
            <button onClick={onClose}>
              <X size={20} className="text-muted" />
            </button>
          </div>

          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setType("expense")}
              className={`flex-1 py-2.5 rounded-xl font-bold text-sm border ${
                type === "expense" ? "border-expense bg-expense/20 text-expense" : "border-white/10 text-muted"
              }`}
            >
              هزینه
            </button>
            <button
              onClick={() => setType("income")}
              className={`flex-1 py-2.5 rounded-xl font-bold text-sm border ${
                type === "income" ? "border-income bg-income/20 text-income" : "border-white/10 text-muted"
              }`}
            >
              درآمد
            </button>
          </div>

          <FieldLabel text="عنوان" />
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="مثلا: خرید بلیط"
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

          <FieldLabel text="تاریخ" />
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />

          <FieldLabel text="حساب" />
          <select value={walletId} onChange={(e) => setWalletId(e.target.value)} className={inputClass}>
            {state.wallets.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>

          <FieldLabel text="دسته‌بندی" />
          <div className="flex flex-wrap gap-2 mb-5">
            {state.categories.map((c) => {
              const active = category === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setCategory(c.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-[13px] font-semibold border text-muted"
                  style={{
                    borderColor: active ? c.color : "rgba(255,255,255,0.09)",
                    background: active ? `${c.color}22` : "transparent",
                    color: active ? c.color : undefined,
                  }}
                >
                  <span className="w-2 h-2 rounded-full inline-block" style={{ background: c.color }} />
                  {c.name}
                </button>
              );
            })}
          </div>

          <button
            onClick={submit}
            className="w-full py-3.5 rounded-2xl bg-primary-gradient text-white font-bold text-[15px] hover:opacity-90 transition-opacity"
          >
            ثبت تراکنش
          </button>
        </GlassCard>
      </div>
    </div>
  );
}
