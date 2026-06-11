import React from 'react';
import type { Expense } from '../types';
import { Trash2 } from 'lucide-react';
import { format } from 'date-fns';

interface ExpenseListProps {
  expenses: Expense[];
  onDeleteExpense: (id: string) => void;
}

export const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, onDeleteExpense }) => {
  if (expenses.length === 0) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center text-gray-500">
        <p>No expenses logged yet. Add your first expense!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-100 bg-gray-50/50">
        <h2 className="text-lg font-semibold text-gray-800">Recent Expenses</h2>
      </div>
      <div className="divide-y divide-gray-100 max-h-[400px] overflow-y-auto">
        {expenses.map((expense) => (
          <div key={expense.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div>
              <div className="font-medium text-gray-800">{expense.category}</div>
              <div className="text-sm text-gray-500">
                {format(new Date(expense.date), 'MMM dd, yyyy')}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-semibold text-gray-900">
                ${expense.amount.toFixed(2)}
              </span>
              <button
                onClick={() => onDeleteExpense(expense.id)}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50"
                aria-label="Delete expense"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
