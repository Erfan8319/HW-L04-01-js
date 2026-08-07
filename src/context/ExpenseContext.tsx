import React, { createContext, useContext, useReducer, useEffect, type ReactNode } from "react";
import type { AppState, AppAction } from "../types";
import { expenseReducer } from "./expenseReducer";
import { loadState, saveState } from "./persistence";

interface ExpenseContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const ExpenseContext = createContext<ExpenseContextValue | null>(null);

export function ExpenseProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(expenseReducer, loadState());

  // Persist to localStorage whenever any slice of state changes.
  useEffect(() => {
    saveState(state);
  }, [state]);

  return <ExpenseContext.Provider value={{ state, dispatch }}>{children}</ExpenseContext.Provider>;
}

export function useExpense(): ExpenseContextValue {
  const ctx = useContext(ExpenseContext);
  if (!ctx) {
    throw new Error("useExpense must be used within an ExpenseProvider");
  }
  return ctx;
}
