"use client";

import React, { useMemo, useState } from "react";
import ExpenseForm from "@/app/components/ExpenseForm";
import { Filters } from "@/app/components/Filters";
import { SummaryCards } from "@/app/components/SummaryCards";
import { CategoryChart } from "@/app/components/CategoryChart";
import { ExpenseList } from "@/app/components/ExpenseList";
import { ExpensesProvider, useExpenses } from "@/app/store/ExpensesProvider";
import type { Category, Expense } from "@/app/lib/types";
import { monthKey } from "@/app/lib/utils";
import { ImportExport } from "@/app/components/ImportExport";

function Dashboard() {
  const { state } = useExpenses();
  const [month, setMonth] = useState<string>("all");
  const [category, setCategory] = useState<Category | "all">("all");
  const [query, setQuery] = useState<string>("");

  const monthOptions = useMemo(() => {
    const set = new Set<string>();
    state.expenses.forEach((e) => {
      const m = monthKey(e.date);
      if (m) set.add(m);
    });
    return Array.from(set).sort().reverse();
  }, [state.expenses]);

  const filtered = useMemo(() => {
    return state.expenses.filter((e) => {
      if (month !== "all" && monthKey(e.date) !== month) return false;
      if (category !== "all" && e.category !== category) return false;
      if (query && !(e.note || "").toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [state.expenses, month, category, query]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Expense Dashboard</h1>

      <ExpenseForm />

      <Filters
        monthOptions={monthOptions}
        selectedMonth={month}
        onMonthChange={setMonth}
        categoryOptions={["all", "Food", "Transport", "Housing", "Utilities", "Entertainment", "Health", "Shopping", "Education", "Travel", "Other"]}
        selectedCategory={category}
        onCategoryChange={setCategory}
        query={query}
        onQueryChange={setQuery}
      />

      <SummaryCards expenses={state.expenses} currentMonth={month} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card p-4">
          <div className="text-sm text-slate-400 mb-2">By Category {month === "all" ? "(all time)" : `(${month})`}</div>
          <CategoryChart
            expenses={state.expenses.filter((e) => (month === "all" ? true : monthKey(e.date) === month))}
          />
        </div>
        <div className="card p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-slate-400">Data</div>
            <ImportExport current={state.expenses} />
          </div>
          <div className="text-xs text-slate-500 mb-2">Your data is stored locally in your browser.</div>
          <ExpenseList expenses={filtered} />
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <ExpensesProvider>
      <Dashboard />
    </ExpensesProvider>
  );
}
