import type { AppState } from "../types";
import { DEFAULT_CATEGORIES } from "../data/categories";
import { SEED_TRANSACTIONS } from "../data/seedTransactions";
import { SEED_WALLETS } from "../data/seedWallets";

const STORAGE_KEY = "expense-tracker-state-v2";

function defaultState(): AppState {
  return {
    transactions: SEED_TRANSACTIONS,
    categories: DEFAULT_CATEGORIES,
    wallets: SEED_WALLETS,
    reminders: [],
  };
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      transactions: parsed.transactions ?? SEED_TRANSACTIONS,
      categories: parsed.categories ?? DEFAULT_CATEGORIES,
      wallets: parsed.wallets ?? SEED_WALLETS,
      reminders: parsed.reminders ?? [],
    };
  } catch {
    return defaultState();
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can fail (private browsing, quota, etc.) — app still works
    // in-memory for the current session even if persistence fails.
  }
}
