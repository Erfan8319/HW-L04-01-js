import React from "react";
import { Plus, ArrowLeftRight, Trash2 } from "lucide-react";
import GlassCard from "./GlassCard";
import { getIcon } from "../data/icons";
import { useExpense } from "../context/ExpenseContext";
import { getWalletBalance } from "../utils/walletBalance";
import { toman } from "../utils/format";

const KIND_ICON: Record<string, string> = {
  bank: "bank",
  cash: "cash",
  credit: "card",
  other: "tag",
};

interface WalletsRowProps {
  onAddWallet: () => void;
  onTransfer: () => void;
}

export default function WalletsRow({ onAddWallet, onTransfer }: WalletsRowProps) {
  const { state, dispatch } = useExpense();

  const handleDelete = (walletId: string, walletName: string) => {
    if (state.wallets.length <= 1) return; // always keep at least one wallet

    const linkedCount = state.transactions.filter((t) => t.walletId === walletId).length;
    const message =
      linkedCount > 0
        ? `حساب «${walletName}» حذف شود؟ ${linkedCount.toLocaleString("fa-IR")} تراکنش به این حساب متصل است و حذف نمی‌شود، فقط ارتباطش با این حساب برداشته می‌شود.`
        : `حساب «${walletName}» حذف شود؟`;

    if (window.confirm(message)) {
      dispatch({ type: "DELETE_WALLET", payload: walletId });
    }
  };

  return (
    <GlassCard className="p-5">
      <div className="flex justify-between items-center mb-3.5 flex-wrap gap-2.5">
        <div className="text-[15px] font-extrabold text-ink">حساب‌ها و کیف پول‌ها</div>
        <div className="flex gap-2">
          <button
            onClick={onTransfer}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-xs font-bold text-muted hover:text-ink transition-colors"
          >
            <ArrowLeftRight size={13} /> انتقال وجه
          </button>
          <button
            onClick={onAddWallet}
            className="flex items-center gap-1.5 text-xs font-bold text-primary hover:opacity-80"
          >
            <Plus size={14} /> افزودن حساب
          </button>
        </div>
      </div>

      <div className="flex gap-3 flex-wrap">
        {state.wallets.map((w) => {
          const Icon = getIcon(KIND_ICON[w.kind]);
          const balance = getWalletBalance(w, state.transactions);
          const canDelete = state.wallets.length > 1;
          return (
            <div
              key={w.id}
              className="group relative flex-1 min-w-[180px] rounded-2xl p-4 border"
              style={{ background: `${w.color}12`, borderColor: `${w.color}35` }}
            >
              {canDelete && (
                <button
                  onClick={() => handleDelete(w.id, w.name)}
                  title="حذف حساب"
                  className="absolute top-2.5 left-2.5 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-white/10"
                >
                  <Trash2 size={13} className="text-muted hover:text-expense" />
                </button>
              )}
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${w.color}25` }}
                >
                  <Icon size={15} style={{ color: w.color }} />
                </div>
                <div className="text-[13px] font-bold text-ink">{w.name}</div>
              </div>
              <div className="text-base font-extrabold text-ink">{toman(balance)}</div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}

