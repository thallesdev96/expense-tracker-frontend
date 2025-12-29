import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const errorMessage = error.response?.data?.error?.message || 'An error occurred';
    return Promise.reject(new Error(errorMessage));
  }
);

export const expenseAPI = {
  getAll: (params = {}) => {
    return api.get('/expenses', { params });
  },
  
  getById: (id) => {
    return api.get(`/expenses/${id}`);
  },
  
  create: (data) => {
    return api.post('/expenses', data);
  },
  
  update: (id, data) => {
    return api.put(`/expenses/${id}`, data);
  },
  
  delete: (id) => {
    return api.delete(`/expenses/${id}`);
  },
  
  getSummary: (params = {}) => {
    return api.get('/expenses/summary', { params });
  },
  
  getCategories: () => {
    return api.get('/expenses/categories');
  }
};

export default api;


