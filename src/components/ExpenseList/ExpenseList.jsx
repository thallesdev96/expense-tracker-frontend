import React, { useState } from 'react';
import ExpenseTable from '../ExpenseTable/ExpenseTable';
import ExpenseForm from '../ExpenseForm/ExpenseForm';
import Filters from '../Filters/Filters';
import Summary from '../Summary/Summary';
import Pagination from '../Pagination/Pagination';
import { useExpenses } from '../../hooks/useExpenses';
import { useSummary } from '../../hooks/useSummary';
import { expenseAPI } from '../../services/api';
import './ExpenseList.css';

const ExpenseList = () => {
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  const { expenses, loading, error, pagination, refetch } = useExpenses(filters, page);
  const { summary, loading: summaryLoading, refetch: refetchSummary } = useSummary(filters);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleClearFilters = () => {
    setFilters({});
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddClick = () => {
    setEditingExpense(null);
    setShowForm(true);
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setShowForm(true);
  };

  const handleDuplicate = async (expense) => {
    try {
      const duplicateData = {
        date: expense.date,
        amount: parseFloat(expense.amount),
        type: expense.type,
        category: expense.category
      };
      
      await expenseAPI.create(duplicateData);
      refetch();
      refetchSummary();
    } catch (err) {
      alert(`Error duplicating expense: ${err.message}`);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await expenseAPI.delete(id);
        refetch();
        refetchSummary();
      } catch (err) {
        alert(`Error deleting expense: ${err.message}`);
      }
    }
  };

  const handleFormSuccess = async () => {
    setShowForm(false);
    setEditingExpense(null);
    setPage(1);
    
    await Promise.all([
      refetch(),
      refetchSummary()
    ]);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingExpense(null);
  };

  return (
    <div className="expense-list-container">
      <div className="expense-list-header">
        <h1>Expense Tracker</h1>
        <button className="btn-add" onClick={handleAddClick}>
          + Add Expense
        </button>
      </div>

      {error && (
        <div className="error-banner">
          Error: {error}
        </div>
      )}

      <Summary
        totalIncome={summary.totalIncome}
        totalExpense={summary.totalExpense}
        loading={summaryLoading}
      />

      <Filters
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
      />

      <ExpenseTable
        expenses={expenses}
        loading={loading}
        onEdit={handleEdit}
        onDuplicate={handleDuplicate}
        onDelete={handleDelete}
      />

      {pagination && pagination.totalPages > 1 && (
        <Pagination
          currentPage={pagination.page}
          totalPages={pagination.totalPages}
          onPageChange={handlePageChange}
        />
      )}

      {showForm && (
        <ExpenseForm
          expense={editingExpense}
          onSuccess={handleFormSuccess}
          onCancel={handleFormCancel}
        />
      )}
    </div>
  );
};

export default ExpenseList;

