import { useState, useEffect, useCallback } from 'react';
import { expenseAPI } from '../services/api';

export const useSummary = (filters = {}) => {
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchSummary = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await expenseAPI.getSummary(filters);
      setSummary(response.data.data || { totalIncome: 0, totalExpense: 0 });
    } catch (err) {
      setError(err.message);
      setSummary({ totalIncome: 0, totalExpense: 0 });
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  const refetch = useCallback(() => {
    fetchSummary();
  }, [fetchSummary]);

  return {
    summary,
    loading,
    error,
    refetch
  };
};

