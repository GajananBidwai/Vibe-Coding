import { useState, useCallback, useEffect } from 'react';
import type { Expense } from '../types';
import { storage } from '../storage/localStorage';

export const useExpenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for UI requirements
    const timer = setTimeout(() => {
      setExpenses(storage.getExpenses());
      setIsLoading(false);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const addExpense = useCallback((expense: Expense) => {
    setExpenses(prev => {
      const newExpenses = [expense, ...prev];
      storage.saveExpenses(newExpenses);
      return newExpenses;
    });
  }, []);

  const editExpense = useCallback((id: string, updatedExpense: Partial<Expense>) => {
    setExpenses(prev => {
      const newExpenses = prev.map(exp => exp.id === id ? { ...exp, ...updatedExpense } : exp);
      storage.saveExpenses(newExpenses);
      return newExpenses;
    });
  }, []);

  const deleteExpense = useCallback((id: string) => {
    setExpenses(prev => {
      const newExpenses = prev.filter(exp => exp.id !== id);
      storage.saveExpenses(newExpenses);
      return newExpenses;
    });
  }, []);

  return {
    expenses,
    isLoading,
    addExpense,
    editExpense,
    deleteExpense
  };
};
