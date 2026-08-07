import React, { useState } from "react";
import { X } from "lucide-react";
import GlassCard from "../GlassCard";
import FieldLabel from "../FieldLabel";
import { inputClass } from "../inputStyle";
import { PALETTE } from "../../theme";
import { useExpense } from "../../context/ExpenseContext";
import type { WalletKind } from "../../types";

const KIND_OPTIONS: { k: WalletKind; l: string }[] = [
  { k: "bank", l: "حساب بانکی" },
  { k: "cash", l: "نقدی" },
  { k: "credit", l: "کارت اعتباری" },
  { k: "other", l: "سایر" },
];

export default function AddWalletModal({ onClose }: { onClose: () => void }) {
  const { dispatch } = useExpense();
  const [name, setName] = useState("");
  const [kind, setKind] = useState<WalletKind>("bank");
  const [startingBalance, setStartingBalance] = useState("");
  const [color, setColor] = useState(PALETTE[4]);

  const submit = () => {
    if (!name.trim()) return;
    dispatch({
      type: "ADD_WALLET",
      payload: {
        id: `w${Date.now()}`,
        name: name.trim(),
        kind,
        color,
        startingBalance: Number(startingBalance) || 0,
      },
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[400px]">
        <GlassCard className="p-6 bg-surface-card">
          <div className="flex justify-between items-center mb-4.5">
            <div className="text-[17px] font-extrabold text-ink">افزودن حساب جدید</div>
            <button onClick={onClose}>
              <X size={20} className="text-muted" />
            </button>
          </div>

          <FieldLabel text="نام حساب" />
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="مثلا: حساب پس‌انداز"
            className={inputClass}
          />

          <FieldLabel text="نوع حساب" />
          <div className="flex flex-wrap gap-2 mb-3.5">
            {KIND_OPTIONS.map((opt) => (
              <button
                key={opt.k}
                onClick={() => setKind(opt.k)}
                className={`px-3 py-1.5 rounded-[10px] text-[13px] font-semibold border ${
                  kind === opt.k ? "border-primary bg-primary/20 text-primary" : "border-white/10 text-muted"
                }`}
              >
                {opt.l}
              </button>
            ))}
          </div>

          <FieldLabel text="موجودی اولیه (تومان)" />
          <input
            type="number"
            value={startingBalance}
            onChange={(e) => setStartingBalance(e.target.value)}
            placeholder="0"
            className={inputClass}
          />

          <FieldLabel text="رنگ" />
          <div className="flex flex-wrap gap-2.5 mb-5">
            {PALETTE.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className="w-7 h-7 rounded-full"
                style={{ background: c, border: color === c ? "2px solid #fff" : "2px solid transparent" }}
              />
            ))}
          </div>

          <button
            onClick={submit}
            className="w-full py-3.5 rounded-2xl bg-primary-gradient text-white font-bold text-[15px] hover:opacity-90 transition-opacity"
          >
            افزودن حساب
          </button>
        </GlassCard>
      </div>
    </div>
  );
}
