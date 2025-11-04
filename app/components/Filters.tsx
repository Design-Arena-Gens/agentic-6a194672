"use client";

import React from "react";
import type { Category } from "@/app/lib/types";

export function Filters({
  monthOptions,
  selectedMonth,
  onMonthChange,
  categoryOptions,
  selectedCategory,
  onCategoryChange,
  query,
  onQueryChange,
}: {
  monthOptions: string[];
  selectedMonth: string;
  onMonthChange: (m: string) => void;
  categoryOptions: (Category | "all")[];
  selectedCategory: Category | "all";
  onCategoryChange: (c: Category | "all") => void;
  query: string;
  onQueryChange: (q: string) => void;
}) {
  return (
    <div className="card p-4 grid gap-3 md:grid-cols-4">
      <div>
        <label className="block text-sm text-slate-400 mb-1">Month</label>
        <select className="input" value={selectedMonth} onChange={(e) => onMonthChange(e.target.value)}>
          <option value="all">All time</option>
          {monthOptions.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm text-slate-400 mb-1">Category</label>
        <select
          className="input"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value as Category | "all")}
        >
          {categoryOptions.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div className="md:col-span-2">
        <label className="block text-sm text-slate-400 mb-1">Search</label>
        <input className="input" placeholder="Search notes" value={query} onChange={(e) => onQueryChange(e.target.value)} />
      </div>
    </div>
  );
}
