export interface Expense {
  id: string;
  amount: number;
  category: string;
  date: string;
}

export type MonthlySummary = Record<string, number>;
