import React, { useState } from "react";
import { X } from "lucide-react";
import GlassCard from "../GlassCard";
import FieldLabel from "../FieldLabel";
import { inputClass } from "../inputStyle";
import { useExpense } from "../../context/ExpenseContext";
import { todayISO } from "../../utils/format";

export default function TransferModal({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useExpense();
  const [fromWalletId, setFromWalletId] = useState(state.wallets[0]?.id || "");
  const [toWalletId, setToWalletId] = useState(state.wallets[1]?.id || state.wallets[0]?.id || "");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(todayISO());
  const [error, setError] = useState("");

  const submit = () => {
    if (!amount || Number(amount) <= 0) {
      setError("مبلغ را وارد کنید.");
      return;
    }
    if (fromWalletId === toWalletId) {
      setError("حساب مبدأ و مقصد باید متفاوت باشند.");
      return;
    }
    dispatch({
      type: "TRANSFER_FUNDS",
      payload: { fromWalletId, toWalletId, amount: Number(amount), date },
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[400px]">
        <GlassCard className="p-6 bg-surface-card">
          <div className="flex justify-between items-center mb-4.5">
            <div className="text-[17px] font-extrabold text-ink">انتقال بین حساب‌ها</div>
            <button onClick={onClose}>
              <X size={20} className="text-muted" />
            </button>
          </div>

          <FieldLabel text="از حساب" />
          <select
            value={fromWalletId}
            onChange={(e) => setFromWalletId(e.target.value)}
            className={inputClass}
          >
            {state.wallets.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>

          <FieldLabel text="به حساب" />
          <select value={toWalletId} onChange={(e) => setToWalletId(e.target.value)} className={inputClass}>
            {state.wallets.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>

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

          {error && <div className="text-xs text-expense mb-3.5">{error}</div>}

          <button
            onClick={submit}
            className="w-full py-3.5 rounded-2xl bg-primary-gradient text-white font-bold text-[15px] hover:opacity-90 transition-opacity"
          >
            انجام انتقال
          </button>
        </GlassCard>
      </div>
    </div>
  );
}
