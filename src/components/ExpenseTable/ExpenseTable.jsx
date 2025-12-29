import React from 'react';
import { formatCurrency, formatDisplayDate } from '../../utils/formatters';
import './ExpenseTable.css';

const ExpenseTable = ({ expenses, loading, onEdit, onDelete, onDuplicate }) => {
  if (loading) {
    return (
      <div className="table-container">
        <div className="loading-message">Loading expenses...</div>
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="table-container">
        <div className="empty-message">No expenses found</div>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="expense-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Type</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map(expense => (
            <tr key={expense.id}>
              <td>{formatDisplayDate(expense.date)}</td>
              <td className={`amount ${expense.type}`}>
                {formatCurrency(expense.amount)}
              </td>
              <td>
                <span className={`type-badge ${expense.type}`}>
                  {expense.type}
                </span>
              </td>
              <td>{expense.category}</td>
              <td>
                <div className="action-buttons">
                  <button
                    className="btn-edit"
                    onClick={() => onEdit(expense)}
                    title="Edit"
                  >
                    Edit
                  </button>
                  <button
                    className="btn-duplicate"
                    onClick={() => onDuplicate(expense)}
                    title="Duplicate"
                  >
                    Duplicate
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => onDelete(expense.id)}
                    title="Delete"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseTable;

