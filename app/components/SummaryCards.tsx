"use client";

import React, { useMemo } from "react";
import { sum, monthKey, formatCurrency } from "@/app/lib/utils";
import type { Expense } from "@/app/lib/types";

export function SummaryCards({ expenses, currentMonth }: { expenses: Expense[]; currentMonth: string | "all" }) {
  const nowIso = new Date().toISOString().slice(0, 10);
  const month = currentMonth === "all" ? monthKey(nowIso) : currentMonth;

  const { totalAll, totalMonth } = useMemo(() => {
    const totalAll = sum(expenses);
    const totalMonth = sum(expenses.filter((e) => monthKey(e.date) === month));
    return { totalAll, totalMonth };
  }, [expenses, month]);

  const avg = useMemo(() => {
    if (currentMonth === "all") return totalAll;
    // Average per day in selected month
    const [y, m] = month.split("-").map(Number);
    const days = new Date(y, m, 0).getDate();
    return totalMonth / days;
  }, [currentMonth, month, totalAll, totalMonth]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="card p-4">
        <div className="text-sm text-slate-400">This Month</div>
        <div className="text-2xl font-semibold mt-1">{formatCurrency(totalMonth)}</div>
      </div>
      <div className="card p-4">
        <div className="text-sm text-slate-400">All Time</div>
        <div className="text-2xl font-semibold mt-1">{formatCurrency(totalAll)}</div>
      </div>
      <div className="card p-4">
        <div className="text-sm text-slate-400">Average per day {currentMonth === "all" ? "(total)" : `(${month})`}</div>
        <div className="text-2xl font-semibold mt-1">{formatCurrency(avg)}</div>
      </div>
    </div>
  );
}
