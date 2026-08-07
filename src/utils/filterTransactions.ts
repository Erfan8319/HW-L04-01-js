import type { Filters, Transaction } from "../types";
import { toLatinDigits } from "./normalizeDigits";

export const DEFAULT_FILTERS: Filters = {
  type: "all",
  category: "all",
  walletId: "all",
  startDate: "",
  endDate: "",
  search: "",
};

// Pure function: (transactions, filters) -> filtered transactions.
// No React, no state — easy to unit test and reuse.
export function filterTransactions(transactions: Transaction[], filters: Filters): Transaction[] {
  const query = toLatinDigits(filters.search || "").trim().toLowerCase();

  return transactions.filter((t) => {
    if (filters.type !== "all" && t.type !== filters.type) return false;
    if (filters.category !== "all" && t.category !== filters.category) return false;
    if (filters.walletId !== "all" && t.walletId !== filters.walletId) return false;
    if (filters.startDate && t.date < filters.startDate) return false;
    if (filters.endDate && t.date > filters.endDate) return false;

    if (query) {
      const titleMatch = t.title.toLowerCase().includes(query);
      const amountMatch = toLatinDigits(t.amount).includes(query.replace(/[^\d]/g, ""));
      const hasDigits = /\d/.test(query);
      if (!titleMatch && !(hasDigits && amountMatch)) return false;
    }

    return true;
  });
}
