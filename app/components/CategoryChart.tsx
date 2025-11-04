"use client";

import React, { useMemo } from "react";
import type { Expense } from "@/app/lib/types";
import { totalsByCategory, formatCurrency } from "@/app/lib/utils";

export function CategoryChart({ expenses }: { expenses: Expense[] }) {
  const data = useMemo(() => totalsByCategory(expenses), [expenses]);
  const entries = Object.entries(data).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...entries.map(([, v]) => v));

  if (!entries.length) {
    return <div className="text-sm text-slate-400">No data for selection.</div>;
  }

  return (
    <div className="space-y-2">
      {entries.map(([cat, value]) => (
        <div key={cat} className="grid grid-cols-3 items-center gap-2">
          <div className="text-sm text-slate-300">{cat}</div>
          <div className="col-span-2">
            <div className="h-2 rounded bg-slate-800">
              <div
                className="h-2 rounded bg-primary"
                style={{ width: `${(value / max) * 100}%` }}
                aria-label={`${cat}: ${formatCurrency(value)}`}
              />
            </div>
            <div className="text-xs text-slate-400 mt-1">{formatCurrency(value)}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
