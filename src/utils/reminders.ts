import type { Reminder, ReminderFrequency } from "../types";

export function addInterval(iso: string, frequency: ReminderFrequency): string {
  const d = new Date(iso);
  if (frequency === "weekly") d.setDate(d.getDate() + 7);
  else d.setMonth(d.getMonth() + 1);
  return d.toISOString().slice(0, 10);
}

export function isDue(reminder: Reminder, todayISO: string): boolean {
  return reminder.active && reminder.nextDueDate <= todayISO;
}

export function dueReminders(reminders: Reminder[], todayISO: string): Reminder[] {
  return reminders.filter((r) => isDue(r, todayISO));
}
