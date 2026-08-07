import type { Transaction, Wallet } from "../types";

// Balance is always derived from startingBalance + transactions, rather
// than stored as a mutable field, so it can never drift out of sync.
export function getWalletBalance(wallet: Wallet, transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.walletId === wallet.id)
    .reduce((sum, t) => sum + (t.type === "income" ? t.amount : -t.amount), wallet.startingBalance);
}
