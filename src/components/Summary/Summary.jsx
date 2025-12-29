import React from 'react';
import { formatCurrency } from '../../utils/formatters';
import './Summary.css';

const Summary = ({ totalIncome, totalExpense, loading }) => {
  const netAmount = totalIncome - totalExpense;

  return (
    <div className="summary-container">
      <div className="summary-card income">
        <div className="summary-label">Total Income</div>
        <div className="summary-value income-value">
          {loading ? '...' : formatCurrency(totalIncome)}
        </div>
      </div>
      <div className="summary-card expense">
        <div className="summary-label">Total Expense</div>
        <div className="summary-value expense-value">
          {loading ? '...' : formatCurrency(totalExpense)}
        </div>
      </div>
      <div className="summary-card net">
        <div className="summary-label">Net Amount</div>
        <div className={`summary-value ${netAmount >= 0 ? 'net-positive' : 'net-negative'}`}>
          {loading ? '...' : formatCurrency(netAmount)}
        </div>
      </div>
    </div>
  );
};

export default Summary;


