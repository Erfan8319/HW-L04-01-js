import React from "react";
import { ExpenseProvider } from "./context/ExpenseContext";
import Dashboard from "./components/Dashboard";

export default function App() {
  return (
    <ExpenseProvider>
      <Dashboard />
    </ExpenseProvider>
  );
}
