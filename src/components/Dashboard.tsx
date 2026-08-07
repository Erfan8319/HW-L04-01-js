import React, { useMemo, useState } from "react";
import { Wallet as WalletIcon, TrendingUp, TrendingDown } from "lucide-react";
import { useExpense } from "../context/ExpenseContext";

import Header from "./Header";
import DueRemindersBanner from "./DueRemindersBanner";
import SummaryCard from "./SummaryCard";
import SavingsGauge from "./SavingsGauge";
import WalletsRow from "./WalletsRow";
import ExpenseByCategoryChart from "./charts/ExpenseByCategoryChart";
import TrendChart from "./charts/TrendChart";
import CategoriesRow from "./CategoriesRow";
import RemindersPanel from "./RemindersPanel";
import DataToolsRow from "./DataToolsRow";
import TransactionsList from "./TransactionsList";

import AddTransactionModal from "./modals/AddTransactionModal";
import AddCategoryModal from "./modals/AddCategoryModal";
import AddWalletModal from "./modals/AddWalletModal";
import TransferModal from "./modals/TransferModal";
import AddReminderModal from "./modals/AddReminderModal";

type OpenModal = "transaction" | "category" | "wallet" | "transfer" | "reminder" | null;

export default function Dashboard() {
  const { state } = useExpense();
  const [openModal, setOpenModal] = useState<OpenModal>(null);

  const { income, expense } = useMemo(() => {
    return state.transactions.reduce(
      (acc, t) => {
        acc[t.type] += t.amount;
        return acc;
      },
      { income: 0, expense: 0 }
    );
  }, [state]);

  const balance = income - expense;
  const savingsRate = income > 0 ? ((income - expense) / income) * 100 : 0;

  return (
    <div dir="rtl" className="min-h-screen bg-app-gradient px-5 pt-7 pb-16">
      <div className="max-w-[1100px] mx-auto">
        <Header onAddTransaction={() => setOpenModal("transaction")} />

        <DueRemindersBanner />

        <div className="flex gap-4 flex-wrap mb-4">
          <SummaryCard label="موجودی کل" value={balance} Icon={WalletIcon} accent="primary" />
          <SummaryCard label="درآمد کل" value={income} Icon={TrendingUp} accent="income" sub="این دوره" />
          <SummaryCard label="هزینه کل" value={expense} Icon={TrendingDown} accent="expense" sub="این دوره" />
          <div className="min-w-[200px]">
            <SavingsGauge rate={savingsRate} />
          </div>
        </div>

        <div className="mb-4">
          <WalletsRow onAddWallet={() => setOpenModal("wallet")} onTransfer={() => setOpenModal("transfer")} />
        </div>

        <div className="flex gap-4 flex-wrap mb-4">
          <ExpenseByCategoryChart />
          <TrendChart />
        </div>

        <div className="mb-4">
          <CategoriesRow onAddCategory={() => setOpenModal("category")} />
        </div>

        <div className="mb-4">
          <RemindersPanel onAddReminder={() => setOpenModal("reminder")} />
        </div>

        <div className="mb-4">
          <DataToolsRow />
        </div>

        <TransactionsList />
      </div>

      {openModal === "transaction" && <AddTransactionModal onClose={() => setOpenModal(null)} />}
      {openModal === "category" && <AddCategoryModal onClose={() => setOpenModal(null)} />}
      {openModal === "wallet" && <AddWalletModal onClose={() => setOpenModal(null)} />}
      {openModal === "transfer" && <TransferModal onClose={() => setOpenModal(null)} />}
      {openModal === "reminder" && <AddReminderModal onClose={() => setOpenModal(null)} />}
    </div>
  );
}
