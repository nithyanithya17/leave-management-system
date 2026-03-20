import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const getEmployees = () => api.get('/employees');
export const createEmployee = (payload) => api.post('/employees', payload);

export const getLeaves = (status = '') =>
  api.get('/leaves', {
    params: status ? { status } : {}
  });

export const createLeave = (payload) => api.post('/leaves', payload);
export const approveLeave = (id) => api.put(`/leaves/${id}/approve`);
export const rejectLeave = (id) => api.put(`/leaves/${id}/reject`);

export const getDashboardSummary = () => api.get('/dashboard/summary');
