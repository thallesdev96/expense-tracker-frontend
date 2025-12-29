import React, { useState, useEffect } from 'react';
import { expenseAPI } from '../../services/api';
import { CATEGORIES, EXPENSE_TYPES } from '../../utils/constants';
import { formatDate, parseCurrencyInput, formatCurrencyInput } from '../../utils/formatters';
import './ExpenseForm.css';

const ExpenseForm = ({ expense, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    date: formatDate(new Date()),
    amount: '',
    type: EXPENSE_TYPES.EXPENSE,
    category: CATEGORIES[0]
  });
  const [displayAmount, setDisplayAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (expense) {
      const amountValue = expense.amount.toString();
      setFormData({
        date: formatDate(expense.date),
        amount: amountValue,
        type: expense.type,
        category: expense.category
      });
      setDisplayAmount(formatCurrencyInput(amountValue));
    } else {
      setFormData({
        date: formatDate(new Date()),
        amount: '',
        type: EXPENSE_TYPES.EXPENSE,
        category: CATEGORIES[0]
      });
      setDisplayAmount('');
    }
  }, [expense]);

  const handleAmountChange = (e) => {
    const rawValue = e.target.value;
    const numericValue = parseCurrencyInput(rawValue);
    const formattedValue = formatCurrencyInput(numericValue);
    
    setDisplayAmount(formattedValue);
    setFormData(prev => ({
      ...prev,
      amount: numericValue
    }));
    setError(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const numericAmount = parseFloat(formData.amount);
      
      if (isNaN(numericAmount) || numericAmount <= 0) {
        setError('Please enter a valid amount greater than 0');
        setLoading(false);
        return;
      }

      const data = {
        ...formData,
        amount: numericAmount
      };

      if (expense && expense.id) {
        await expenseAPI.update(expense.id, data);
      } else {
        await expenseAPI.create(data);
      }

      onSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-overlay">
      <div className="form-container">
        <div className="form-header">
          <h2>{expense ? 'Edit Expense' : 'Add Expense'}</h2>
          {onCancel && (
            <button className="close-btn" onClick={onCancel}>×</button>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          {error && (
            <div className="error-message">{error}</div>
          )}

          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <input
              id="amount"
              type="text"
              name="amount"
              value={displayAmount}
              onChange={handleAmountChange}
              placeholder="$0.00"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="type">Type</label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <option value={EXPENSE_TYPES.INCOME}>Income</option>
              <option value={EXPENSE_TYPES.EXPENSE}>Expense</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {CATEGORIES.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="btn btn-secondary"
                disabled={loading}
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Saving...' : (expense ? 'Update' : 'Add')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExpenseForm;

