import React, { useState } from "react";
import { X } from "lucide-react";
import GlassCard from "../GlassCard";
import FieldLabel from "../FieldLabel";
import { inputClass } from "../inputStyle";
import { PALETTE } from "../../theme";
import { useExpense } from "../../context/ExpenseContext";

export default function AddCategoryModal({ onClose }: { onClose: () => void }) {
  const { dispatch } = useExpense();
  const [name, setName] = useState("");
  const [color, setColor] = useState(PALETTE[0]);

  const submit = () => {
    if (!name.trim()) return;
    dispatch({
      type: "ADD_CATEGORY",
      payload: { id: `c${Date.now()}`, name: name.trim(), color, icon: "tag" },
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[380px]">
        <GlassCard className="p-6 bg-surface-card">
          <div className="flex justify-between items-center mb-4.5">
            <div className="text-[17px] font-extrabold text-ink">دسته‌بندی سفارشی</div>
            <button onClick={onClose}>
              <X size={20} className="text-muted" />
            </button>
          </div>

          <FieldLabel text="نام دسته‌بندی" />
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="مثلا: آموزش"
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
            افزودن دسته‌بندی
          </button>
        </GlassCard>
      </div>
    </div>
  );
}
