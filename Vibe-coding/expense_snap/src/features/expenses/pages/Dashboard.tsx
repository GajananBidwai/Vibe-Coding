import React, { useMemo } from 'react';
import { useExpenses } from '../../../hooks/useExpenses';
import { ExpenseForm } from '../../../components/ExpenseForm';
import { ExpenseList } from '../../../components/ExpenseList';
import { MonthlySummaryChart } from '../../../charts/MonthlySummaryChart';
import { exportToCSV } from '../../../utils/csvExport';
import { Download, Wallet } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { expenses, isLoading, addExpense, deleteExpense } = useExpenses();

  const totalExpenses = useMemo(() => {
    return expenses.reduce((sum, exp) => sum + exp.amount, 0);
  }, [expenses]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-600 rounded-xl shadow-lg shadow-blue-200">
              <Wallet className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">ExpenseSnap</h1>
              <p className="text-sm text-gray-500">Track and manage your business expenses</p>
            </div>
          </div>
          
          <button
            onClick={() => exportToCSV(expenses)}
            disabled={expenses.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 hover:text-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            <Download size={18} />
            <span className="font-medium">Export CSV</span>
          </button>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Form & List */}
          <div className="lg:col-span-1 space-y-8">
            <ExpenseForm onAddExpense={addExpense} />
          </div>

          {/* Right Column: Summary & Chart */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Summary Cards */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800 mb-6">Monthly Summary</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <div className="text-sm text-blue-600 font-medium mb-1">Total Expenses</div>
                  <div className="text-3xl font-bold text-blue-900">
                    ${totalExpenses.toFixed(2)}
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <div className="text-sm text-gray-600 font-medium mb-1">Total Transactions</div>
                  <div className="text-3xl font-bold text-gray-900">
                    {expenses.length}
                  </div>
                </div>
              </div>

              {/* Chart */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-4">Expenses by Category</h3>
                <MonthlySummaryChart expenses={expenses} />
              </div>
            </div>

            {/* List */}
            <ExpenseList expenses={expenses} onDeleteExpense={deleteExpense} />
          </div>
        </div>

      </div>
    </div>
  );
};
