import type { Wallet } from "../types";

export const SEED_WALLETS: Wallet[] = [
  { id: "w-bank", name: "حساب بانکی", kind: "bank", color: "#63B3ED", startingBalance: 18000000 },
  { id: "w-cash", name: "کیف نقدی", kind: "cash", color: "#05CD99", startingBalance: 1500000 },
  { id: "w-credit", name: "کارت اعتباری", kind: "credit", color: "#B794F4", startingBalance: 0 },
];
