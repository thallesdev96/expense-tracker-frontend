import { useState, useEffect, useCallback } from 'react';
import { expenseAPI } from '../services/api';

export const useExpenses = (filters = {}, page = 1) => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState(null);

  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = {
        page,
        limit: 10,
        ...filters
      };
      
      const response = await expenseAPI.getAll(params);
      setExpenses(response.data.expenses || []);
      setPagination(response.data.pagination || null);
    } catch (err) {
      setError(err.message);
      setExpenses([]);
      setPagination(null);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  const refetch = useCallback(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  return {
    expenses,
    loading,
    error,
    pagination,
    refetch
  };
};


