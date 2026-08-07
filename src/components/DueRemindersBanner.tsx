import React, { useEffect } from "react";
import { Bell } from "lucide-react";
import { useExpense } from "../context/ExpenseContext";
import { dueReminders } from "../utils/reminders";
import { todayISO, toman } from "../utils/format";

export default function DueRemindersBanner() {
  const { state } = useExpense();
  const today = todayISO();
  const due = dueReminders(state.reminders, today);

  useEffect(() => {
    if (due.length === 0) return;
    if (typeof Notification === "undefined") return;

    const notify = () => {
      due.forEach((r) => {
        new Notification("یادآوری پرداخت", { body: `${r.title} · ${toman(r.amount)}` });
      });
    };

    if (Notification.permission === "granted") {
      notify();
    } else if (Notification.permission !== "denied") {
      Notification.requestPermission().then((perm) => {
        if (perm === "granted") notify();
      });
    }
    // Only fire once per set of due reminders on mount, not on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (due.length === 0) return null;

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-expense/40 bg-expense/10 px-5 py-3.5 mb-4">
      <Bell size={18} className="text-expense shrink-0" />
      <div className="text-sm text-ink">
        <span className="font-bold text-expense">{due.length.toLocaleString("fa-IR")} یادآوری</span> سررسید شده
        دارید: {due.map((r) => r.title).join("، ")}
      </div>
    </div>
  );
}
