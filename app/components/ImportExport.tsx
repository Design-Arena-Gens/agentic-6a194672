"use client";

import React, { useRef } from "react";
import type { Expense } from "@/app/lib/types";
import { useExpenses } from "@/app/store/ExpensesProvider";

export function ImportExport({ current }: { current: Expense[] }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const { importExpenses, clearAll } = useExpenses();

  function onExport() {
    const blob = new Blob([JSON.stringify(current, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "expenses.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function onImportFile(file: File) {
    const text = await file.text();
    try {
      const data = JSON.parse(text) as Expense[];
      if (!Array.isArray(data)) return;
      importExpenses(data);
    } catch {
      // ignore invalid file
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button className="btn" onClick={onExport}>Export JSON</button>
      <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={(e) => {
        const f = e.target.files?.[0];
        if (f) onImportFile(f);
        if (fileRef.current) fileRef.current.value = "";
      }} />
      <button className="btn" onClick={() => fileRef.current?.click()}>Import JSON</button>
      <div className="flex-1" />
      <button className="btn bg-red-500 text-white" onClick={clearAll}>Clear All</button>
    </div>
  );
}
