"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from "react";
import type { Expense } from "@/app/lib/types";

const STORAGE_KEY = "expenses.v1";

type State = {
  expenses: Expense[];
  loaded: boolean;
};

type Action =
  | { type: "load"; payload: Expense[] }
  | { type: "add"; payload: Expense }
  | { type: "remove"; payload: string }
  | { type: "import"; payload: Expense[] }
  | { type: "clear" };

const ExpensesContext = createContext<{
  state: State;
  addExpense: (e: Omit<Expense, "id">) => void;
  removeExpense: (id: string) => void;
  importExpenses: (data: Expense[]) => void;
  clearAll: () => void;
} | null>(null);

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "load":
      return { ...state, expenses: action.payload, loaded: true };
    case "add":
      return { ...state, expenses: [action.payload, ...state.expenses] };
    case "remove":
      return { ...state, expenses: state.expenses.filter((e) => e.id !== action.payload) };
    case "import":
      return { ...state, expenses: action.payload };
    case "clear":
      return { ...state, expenses: [] };
    default:
      return state;
  }
}

export function ExpensesProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { expenses: [], loaded: false });

  // Load from localStorage once on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: Expense[] = JSON.parse(raw);
        dispatch({ type: "load", payload: parsed });
      } else {
        dispatch({ type: "load", payload: [] });
      }
    } catch {
      dispatch({ type: "load", payload: [] });
    }
  }, []);

  // Persist whenever expenses change and loaded
  useEffect(() => {
    if (!state.loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.expenses));
    } catch {
      // ignore
    }
  }, [state.expenses, state.loaded]);

  const addExpense = useCallback((e: Omit<Expense, "id">) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    dispatch({ type: "add", payload: { id, ...e } });
  }, []);

  const removeExpense = useCallback((id: string) => {
    dispatch({ type: "remove", payload: id });
  }, []);

  const importExpenses = useCallback((data: Expense[]) => {
    dispatch({ type: "import", payload: data });
  }, []);

  const clearAll = useCallback(() => dispatch({ type: "clear" }), []);

  const value = useMemo(
    () => ({ state, addExpense, removeExpense, importExpenses, clearAll }),
    [state, addExpense, removeExpense, importExpenses, clearAll]
  );

  return <ExpensesContext.Provider value={value}>{children}</ExpensesContext.Provider>;
}

export function useExpenses() {
  const ctx = useContext(ExpensesContext);
  if (!ctx) throw new Error("useExpenses must be used within ExpensesProvider");
  return ctx;
}
