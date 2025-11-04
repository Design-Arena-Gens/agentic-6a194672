"use client";

import React, { useMemo, useState } from "react";
import type { Category } from "@/app/lib/types";
import { useExpenses } from "@/app/store/ExpensesProvider";

const CATEGORIES: Category[] = [
  "Food",
  "Transport",
  "Housing",
  "Utilities",
  "Entertainment",
  "Health",
  "Shopping",
  "Education",
  "Travel",
  "Other",
];

export default function ExpenseForm() {
  const { addExpense } = useExpenses();
  const [amount, setAmount] = useState<string>("");
  const [category, setCategory] = useState<Category>("Food");
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const [date, setDate] = useState<string>(today);
  const [note, setNote] = useState<string>("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const amt = Number(amount);
    if (!Number.isFinite(amt) || amt <= 0) return;
    addExpense({ amount: Math.round(amt * 100) / 100, category, date, note: note.trim() || undefined });
    setAmount("");
    setNote("");
    setCategory("Food");
    setDate(today);
  }

  return (
    <form onSubmit={onSubmit} className="card p-4 grid gap-3 md:grid-cols-5">
      <div className="md:col-span-1">
        <label className="block text-sm text-slate-400 mb-1">Amount</label>
        <input
          className="input"
          inputMode="decimal"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>
      <div className="md:col-span-1">
        <label className="block text-sm text-slate-400 mb-1">Category</label>
        <select className="input" value={category} onChange={(e) => setCategory(e.target.value as Category)}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div className="md:col-span-1">
        <label className="block text-sm text-slate-400 mb-1">Date</label>
        <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
      </div>
      <div className="md:col-span-2">
        <label className="block text-sm text-slate-400 mb-1">Note</label>
        <input className="input" placeholder="Optional" value={note} onChange={(e) => setNote(e.target.value)} />
      </div>
      <div className="md:col-span-5 flex justify-end">
        <button className="btn" type="submit">
          Add Expense
        </button>
      </div>
    </form>
  );
}
