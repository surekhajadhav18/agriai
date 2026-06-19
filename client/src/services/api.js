import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 30000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('agriai_token') || sessionStorage.getItem('agriai_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authApi = {
  register: (payload) => api.post('/auth/register', payload),
  login: (payload) => api.post('/auth/login', payload),
  refresh: (refreshToken) => api.post('/auth/refresh', { refreshToken }),
  logout: (refreshToken) => api.post('/auth/logout', { refreshToken }),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) => api.post(`/auth/reset-password/${token}`, { password }),
  me: () => api.get('/auth/me'),
  updateProfile: (payload) => api.put('/users/me', payload),
  changePassword: (payload) => api.put('/users/me/password', payload),
};

export const predictionApi = {
  create: (formData) => api.post('/predictions', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  list: (params) => api.get('/predictions', { params }),
  remove: (id) => api.delete(`/predictions/${id}`),
  analytics: () => api.get('/predictions/analytics/me'),
};

export const publicApi = {
  contact: (payload) => api.post('/contacts', payload),
  weather: (location) => api.get('/weather', { params: { location } }),
  stats: () => api.get('/public/stats'),
};

export const adminApi = {
  overview: () => api.get('/admin/overview'),
  users: (params) => api.get('/admin/users', { params }),
  saveUser: (payload) => api.post('/admin/users', payload),
  updateUser: (id, payload) => api.put(`/admin/users/${id}`, payload),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  predictions: (params) => api.get('/admin/predictions', { params }),
  deletePrediction: (id) => api.delete(`/admin/predictions/${id}`),
  contacts: (params) => api.get('/admin/contacts', { params }),
  updateContact: (id, payload) => api.put(`/admin/contacts/${id}`, payload),
  settings: (payload) => api.put('/admin/settings', payload),
};

export default api;
