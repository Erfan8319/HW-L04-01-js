import type { AppState, AppAction } from "../types";
import { addInterval } from "../utils/reminders";

export function expenseReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "ADD_TRANSACTION":
      return { ...state, transactions: [action.payload, ...state.transactions] };

    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };

    case "IMPORT_TRANSACTIONS":
      return { ...state, transactions: [...action.payload, ...state.transactions] };

    case "ADD_CATEGORY":
      return { ...state, categories: [...state.categories, action.payload] };

    case "ADD_WALLET":
      return { ...state, wallets: [...state.wallets, action.payload] };

    case "DELETE_WALLET": {
      const walletId = action.payload;
      return {
        ...state,
        wallets: state.wallets.filter((w) => w.id !== walletId),
        // Transactions/reminders that pointed at the deleted wallet keep
        // existing (nothing is deleted), they just lose the wallet link.
        transactions: state.transactions.map((t) =>
          t.walletId === walletId ? { ...t, walletId: undefined } : t
        ),
        reminders: state.reminders.map((r) =>
          r.walletId === walletId ? { ...r, walletId: undefined } : r
        ),
      };
    }

    case "TRANSFER_FUNDS": {
      const { fromWalletId, toWalletId, amount, date, note } = action.payload;
      const fromWallet = state.wallets.find((w) => w.id === fromWalletId);
      const toWallet = state.wallets.find((w) => w.id === toWalletId);
      const transferId = `xfer${Date.now()}`;

      const outgoing = {
        id: `${transferId}-out`,
        title: note || `انتقال به ${toWallet?.name || "حساب مقصد"}`,
        amount,
        type: "expense" as const,
        date,
        category: "transfer",
        walletId: fromWalletId,
        transferId,
      };
      const incoming = {
        id: `${transferId}-in`,
        title: note || `انتقال از ${fromWallet?.name || "حساب مبدأ"}`,
        amount,
        type: "income" as const,
        date,
        category: "transfer",
        walletId: toWalletId,
        transferId,
      };

      return { ...state, transactions: [incoming, outgoing, ...state.transactions] };
    }

    case "ADD_REMINDER":
      return { ...state, reminders: [...state.reminders, action.payload] };

    case "DELETE_REMINDER":
      return { ...state, reminders: state.reminders.filter((r) => r.id !== action.payload) };

    case "MARK_REMINDER_PAID": {
      const { id, date } = action.payload;
      const reminder = state.reminders.find((r) => r.id === id);
      if (!reminder) return state;

      const transaction = {
        id: `t${Date.now()}`,
        title: reminder.title,
        amount: reminder.amount,
        type: "expense" as const,
        date,
        category: reminder.category,
        walletId: reminder.walletId,
      };

      return {
        ...state,
        transactions: [transaction, ...state.transactions],
        reminders: state.reminders.map((r) =>
          r.id === id ? { ...r, nextDueDate: addInterval(r.nextDueDate, r.frequency) } : r
        ),
      };
    }

    default:
      return state;
  }
}
