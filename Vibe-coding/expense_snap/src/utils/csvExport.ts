import type { Expense } from '../types';

export const exportToCSV = (expenses: Expense[]) => {
  if (expenses.length === 0) return;

  const headers = ['ID', 'Amount', 'Category', 'Date'];
  
  // Sanitize function for CSV injection protection
  const sanitize = (value: string | number) => {
    const strValue = String(value);
    if (/^[=+\-@]/.test(strValue)) {
      return `"'${strValue}"`;
    }
    // Escape quotes and wrap in quotes if contains comma
    if (strValue.includes(',') || strValue.includes('"')) {
      return `"${strValue.replace(/"/g, '""')}"`;
    }
    return strValue;
  };

  const csvRows = [
    headers.join(','),
    ...expenses.map(exp => [
      sanitize(exp.id),
      sanitize(exp.amount),
      sanitize(exp.category),
      sanitize(exp.date)
    ].join(','))
  ];

  const csvContent = csvRows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'expenses_export.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
};
