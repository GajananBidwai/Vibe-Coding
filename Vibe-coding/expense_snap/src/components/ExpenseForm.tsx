import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { v4 as uuidv4 } from 'uuid';
import type { Expense } from '../types';
import { PlusCircle } from 'lucide-react';

interface ExpenseFormProps {
  onAddExpense: (expense: Expense) => void;
}

const validationSchema = Yup.object({
  amount: Yup.number()
    .required('Amount is required')
    .positive('Must be a positive amount')
    .max(999999.99, 'Amount exceeds limit'),
  category: Yup.string()
    .required('Category is required')
    .max(50, 'Category is too long')
    .matches(/^[^<>&"']*$/, 'Invalid characters in category'),
  date: Yup.date()
    .required('Date is required')
    .max(new Date(), 'Date cannot be in the future')
});

export const ExpenseForm: React.FC<ExpenseFormProps> = ({ onAddExpense }) => {
  const formik = useFormik({
    initialValues: {
      amount: '',
      category: '',
      date: new Date().toISOString().split('T')[0]
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      onAddExpense({
        id: uuidv4(),
        amount: Number(values.amount),
        category: values.category.trim(),
        date: values.date
      });
      resetForm({ values: { ...values, amount: '', category: '' } });
    }
  });

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Add New Expense</h2>
      <form onSubmit={formik.handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">Amount ($)</label>
          <input
            id="amount"
            type="number"
            step="0.01"
            className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-colors ${
              formik.touched.amount && formik.errors.amount ? 'border-red-500' : 'border-gray-300'
            }`}
            {...formik.getFieldProps('amount')}
          />
          {formik.touched.amount && formik.errors.amount && (
            <div className="text-red-500 text-xs mt-1">{formik.errors.amount}</div>
          )}
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <input
            id="category"
            type="text"
            placeholder="e.g. Software, Meals"
            className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-colors ${
              formik.touched.category && formik.errors.category ? 'border-red-500' : 'border-gray-300'
            }`}
            {...formik.getFieldProps('category')}
          />
          {formik.touched.category && formik.errors.category && (
            <div className="text-red-500 text-xs mt-1">{formik.errors.category}</div>
          )}
        </div>

        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            id="date"
            type="date"
            className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-colors ${
              formik.touched.date && formik.errors.date ? 'border-red-500' : 'border-gray-300'
            }`}
            {...formik.getFieldProps('date')}
          />
          {formik.touched.date && formik.errors.date && (
            <div className="text-red-500 text-xs mt-1">{formik.errors.date as string}</div>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200"
        >
          <PlusCircle size={20} />
          <span>Add Expense</span>
        </button>
      </form>
    </div>
  );
};
