import type { Expense } from '../types';

const STORAGE_KEY = 'expense_snap_data';

export const storage = {
  getExpenses: (): Expense[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error parsing expenses from local storage', error);
      return [];
    }
  },
  
  saveExpenses: (expenses: Expense[]): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch (error) {
      console.error('Error saving expenses to local storage', error);
    }
  }
};
