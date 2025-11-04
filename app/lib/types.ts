export type Category =
  | "Food"
  | "Transport"
  | "Housing"
  | "Utilities"
  | "Entertainment"
  | "Health"
  | "Shopping"
  | "Education"
  | "Travel"
  | "Other";

export interface Expense {
  id: string;
  amount: number; // positive numbers only
  category: Category;
  date: string; // ISO date string (YYYY-MM-DD)
  note?: string;
}

export interface Filters {
  month: string | "all"; // YYYY-MM or "all"
  category: Category | "all";
  query: string; // text search in note
}
