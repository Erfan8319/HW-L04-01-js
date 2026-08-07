import React from "react";
import { Plus } from "lucide-react";

export default function Header({ onAddTransaction }: { onAddTransaction: () => void }) {
  return (
    <div className="flex justify-between items-center mb-6 flex-wrap gap-3.5">
      <div>
        <div className="text-xl font-extrabold text-ink">مدیریت هزینه‌ها</div>
        <div className="text-sm text-muted mt-1">خوش برگشتی! این خلاصه وضعیت مالی توست.</div>
      </div>
      <button
        onClick={onAddTransaction}
        className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-primary-gradient text-white font-bold text-sm shadow-primary hover:opacity-90 transition-opacity"
      >
        <Plus size={17} /> افزودن تراکنش
      </button>
    </div>
  );
}
