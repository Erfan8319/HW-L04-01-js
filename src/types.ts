export type TransactionType = "income" | "expense";

// Matches the contract requested for the project, plus an optional
// walletId (multi-wallet support) and transferId (links the two legs of
// an inter-wallet transfer so they can be recognized/undone together).
export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  date: string; // ISO yyyy-mm-dd
  category: string; // Category.id
  walletId?: string;
  transferId?: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string; // key into src/data/icons.ts registry
}

export type WalletKind = "bank" | "cash" | "credit" | "other";

export interface Wallet {
  id: string;
  name: string;
  kind: WalletKind;
  color: string;
  startingBalance: number;
}

export type ReminderFrequency = "weekly" | "monthly";

export interface Reminder {
  id: string;
  title: string;
  amount: number;
  category: string; // Category.id
  walletId?: string;
  frequency: ReminderFrequency;
  nextDueDate: string; // ISO date
  active: boolean;
}

export interface Filters {
  type: "all" | TransactionType;
  category: string; // 'all' or Category.id
  walletId: string; // 'all' or Wallet.id
  startDate: string;
  endDate: string;
  search: string;
}

export interface AppState {
  transactions: Transaction[];
  categories: Category[];
  wallets: Wallet[];
  reminders: Reminder[];
}

export interface TransferPayload {
  fromWalletId: string;
  toWalletId: string;
  amount: number;
  date: string;
  note?: string;
}

export interface MarkReminderPaidPayload {
  id: string;
  date: string;
}

export type AppAction =
  | { type: "ADD_TRANSACTION"; payload: Transaction }
  | { type: "DELETE_TRANSACTION"; payload: string }
  | { type: "IMPORT_TRANSACTIONS"; payload: Transaction[] }
  | { type: "ADD_CATEGORY"; payload: Category }
  | { type: "ADD_WALLET"; payload: Wallet }
  | { type: "DELETE_WALLET"; payload: string }
  | { type: "TRANSFER_FUNDS"; payload: TransferPayload }
  | { type: "ADD_REMINDER"; payload: Reminder }
  | { type: "DELETE_REMINDER"; payload: string }
  | { type: "MARK_REMINDER_PAID"; payload: MarkReminderPaidPayload };
