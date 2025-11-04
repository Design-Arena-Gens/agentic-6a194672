import { Expense } from "./types";

export function formatCurrency(value: number, locale = "en-US", currency = "USD") {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(
    value || 0
  );
}

export function monthKey(dateIso: string): string {
  const d = new Date(dateIso);
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export function totalsByCategory(expenses: Expense[]) {
  return expenses.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});
}

export function sum(expenses: Expense[]) {
  return expenses.reduce((acc, e) => acc + e.amount, 0);
}

export function isSameMonth(aIso: string, bIso: string) {
  return monthKey(aIso) === monthKey(bIso);
}
