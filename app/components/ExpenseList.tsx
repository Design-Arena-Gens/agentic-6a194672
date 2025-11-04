"use client";

import React from "react";
import type { Expense } from "@/app/lib/types";
import { formatCurrency } from "@/app/lib/utils";
import { useExpenses } from "@/app/store/ExpensesProvider";

export function ExpenseList({ expenses }: { expenses: Expense[] }) {
  const { removeExpense } = useExpenses();
  if (!expenses.length) return <div className="text-sm text-slate-400">No expenses.</div>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left text-slate-400">
            <th className="p-2">Date</th>
            <th className="p-2">Category</th>
            <th className="p-2">Note</th>
            <th className="p-2 text-right">Amount</th>
            <th className="p-2 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((e) => (
            <tr key={e.id} className="border-t border-slate-800">
              <td className="p-2 whitespace-nowrap">{e.date}</td>
              <td className="p-2 whitespace-nowrap">{e.category}</td>
              <td className="p-2">
                <span className="text-slate-300">{e.note || "?"}</span>
              </td>
              <td className="p-2 text-right font-medium">{formatCurrency(e.amount)}</td>
              <td className="p-2 text-right">
                <button className="text-red-400 hover:opacity-80" onClick={() => removeExpense(e.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
